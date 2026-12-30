# Scheda dei fatti: Italian Game (Bianco, livello 4)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w4-italian-game` (altra), albero `w4-italian-game`
- Metriche: solidità -12 cp, popolarità 17.7%, posizioni da imparare 161, copertura alla mossa 5 60.1%, S 0.16, T 0.05
- Pro: Scelta più comune: i giocatori da 1800 a 2199 fanno queste mosse di partenza con una frequenza del 18%, contro una del 12% per «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"w4-italian-game","type":"metrica","value":0.17718150729023743} [2] {"metric":"popularity","treeId":"w4-queen-s-gambit","type":"metrica","value":0.1161278815335242}
- Pro: Più prevedibile: il 60% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 43% di «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w4-italian-game","type":"metrica","value":0.6011256585904777} [2] {"metric":"coverage5","treeId":"w4-queen-s-gambit","type":"metrica","value":0.42837134056941395}
- Contro: Più da studiare: le posizioni da imparare sono 161, contro 115 di «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"theoryLoad","treeId":"w4-italian-game","type":"metrica","value":161} [2] {"metric":"theoryLoad","treeId":"w4-queen-s-gambit","type":"metrica","value":115}
- Contro: Meno occasioni da sfruttare: lungo le tue linee l'avversario fa una mossa che puoi sfruttare con una probabilità del 5%, contro una del 14% per «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"T","treeId":"w4-italian-game","type":"metrica","value":0.054404877565257775} [2] {"metric":"T","treeId":"w4-queen-s-gambit","type":"metrica","value":0.1354814281344393}

## Obiettivo e piani

- Linea più giocata dai Maestri: Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a5 h3 h6 Nbd2
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): d7d5 7%, e4d5 7%, d2d4 6%, e5d4 6%, c7c6 5%, b7c6 5%
- Arrocco: dato non disponibile
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Nero Nf6 89%, Nero Bc5 67%, Nero Be7 12%, Bianco Ng5 7%, Nero Na5 6%, Bianco Bb5 6%
- Struttura alla fine della linea: {"centralPawns":4,"doubled":[],"halfOpenFiles":[],"isolated":[],"openFiles":[],"passed":[]}
  - Base (piano): Da qui si può continuare con [[l:P:f8c5 c2c3 g8f6 d2d3 d7d6 e1g1 e8g8 f1e1 a7a5 h2h3 h7h6 b1d2]]. Qui la posizione è in equilibrio [[f:1]].
  - Approfondita: Da qui si può continuare con [[l:P:f8c5 c2c3 g8f6 d2d3 d7d6 e1g1 e8g8 f1e1 a7a5 h2h3 h7h6 b1d2]]. Qui la posizione è in equilibrio [[f:1]]. Alla fine di questa linea le due parti sono in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bq1rk1/1pp2pp1/2np1n1p/p1b1p3/2B1P3/2PP1N1P/PP1N1PP1/R1BQR1K1 b - -","scale":"equilibrio","side":"w","type":"valutazione"}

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
- La tua mossa: **e4** (regola: identita)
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
- Fascia: 20090384 partite; vince il Bianco 48.6%, patta 5.6%, vince il Nero 45.7%
- Mosse più giocate: e5 34.8%, c5 24.5%, e6 11.3%, c6 10.8%, d5 7.3%
- Avversario: **e5** (34.8%, 6989596 partite, solida)
  - Base (mossa): Il Nero risponde a tono: il suo pedone in e5 occupa il centro e controlla d4 [[f:1]][[f:2]]. Lasciando e7, apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]].
  - Approfondita: Il pedone in e5 si mette di fronte a quello bianco [[f:1]]. Da lì controlla la casa d4 [[f:2]]. La mossa più frequente del Bianco è [[l:Q:g1f3]] [[f:4]]. Quel cavallo attacca subito il pedone in e5, che nessun pezzo protegge [[f:5]]. Se il Bianco gioca [[l:Q:g1f3]], la tua mossa è [[l:rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:b8c6]], che difende il pedone [[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [4] {"level":2,"percent":65.13952765056794,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [5] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [6] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"}
- Avversario: **c5** (24.5%, 4916856 partite, solida)
  - Base (mossa): Il Nero non copia il Bianco: il pedone in c5 controlla la casa d4 da fuori [[f:1]]. È l'inizio della Difesa Siciliana («Sicilian Defense») [[f:2]].
  - Approfondita: Invece di mettere un pedone davanti a quello avversario, il Nero usa quello di lato per controllare d4 [[f:1]]. Lasciando c7, apre anche una strada alla donna in d8 [[f:3]]. Il Bianco risponde più spesso con [[l:Q:g1f3]] [[f:4]]. Se il Bianco gioca [[l:Q:g1f3]], la tua mossa è [[l:rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:d7d6]], che controlla la casa e5 [[f:5]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"openingId":"a69fe854d7","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"level":2,"percent":40.884358329818305,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [5] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}
- Avversario: **e6** (11.3%, 2265017 partite, solida)
  - Base (mossa): Il pedone in e6 controlla la casa d5 [[f:1]]. È la mossa che porta alla Difesa Francese («French Defense») [[f:2]].
  - Approfondita: Il Nero non mette il pedone in e5: lo ferma un passo prima, da dove guarda d5 [[f:1]]. Lasciando e7, allunga la strada davanti all'alfiere in f8 e alla donna in d8 [[f:3]]. Il Bianco può mettere un secondo pedone al centro con [[l:Q:d2d4]] [[f:4]]. Se il Bianco gioca [[l:Q:d2d4]], la tua mossa è [[l:rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -:d7d5]], che va a sfidare il pedone in e4 [[f:5]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"f5eca3f72a","pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [4] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **c6** (10.8%, 2178162 partite, solida)
  - Base (mossa): Il pedone in c6 controlla la casa d5 [[f:1]]. È la Difesa Caro-Kann (Caro-Kann Defense) [[f:2]].
  - Approfondita: Il pedone in c6 guarda d5 [[f:1]]. La casa c7 si libera e la donna in d8 ha la linea aperta [[f:3]]. Il pedone controlla anche b5, una delle case dell'alfiere in f1 [[f:4]]. L'analisi preferisce [[l:P:e7e5]], con una differenza minima [[f:5]][[f:6]]. Il Bianco ha un leggero vantaggio [[f:7]]. Una possibile continuazione per il Bianco è [[l:Q:d2d4]] [[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"openingId":"f67df0f28b","pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"kind":"controlla-casa","params":{"casa":"b5","chi":"f1","da":"c6","pezzo":"b"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [6] {"a":"e7e5","b":"c7c6","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [8] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"}
- Avversario: **d5** (7.3%, 1458524 partite, solida)
  - Base (mossa): Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:2]]. Il pedone in d5 controlla la casa c4: se l'alfiere in f1 si mette lì, può essere preso [[f:3]]. Questa mossa porta alla posizione chiamata «Difesa Scandinava» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. La prima scelta dell'analisi è [[l:P:e7e5]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:d7d5]] si gioca nel 9,5% dei casi [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:e4d5]], compare nel 52,5% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"b0ce1978c2","pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [7] {"a":"e7e5","b":"d7d5","distacco":"piccolo","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [8] {"level":2,"percent":9.451022748572079,"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d7d5"} [9] {"level":2,"percent":52.528098225803774,"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [10] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4d5"}
- Avversario: **d6** (4.5%, 895710 partite, solida)
  - Base (mossa): Il pedone in d6 controlla la casa e5 [[f:1]]. È la Difesa Pirc (Pirc Defense) [[f:2]].
  - Approfondita: Il pedone in d6 guarda e5 [[f:1]]. Lasciando d7, apre la strada all'alfiere in c8 [[f:3]]. L'analisi preferisce [[l:P:e7e5]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:d2d4]] [[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [2] {"openingId":"df9f911a2d","pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d6"} [4] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [5] {"a":"e7e5","b":"d7d6","distacco":"piccolo","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 2: 1. e4 e5

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5
  - +0.13: Nc3 Nc6 Nf3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6
  - +0.11: Bc4 Nf6 Nc3 Nc6 d3 Bb4 Nf3 d6 O-O Bxc3
  - -0.03: d3 Nc6 Nf3 Nf6 c4 Bc5 Be2 O-O O-O d6
  - -0.04: d4 exd4 Qxd4 Nc6 Qe3 Nf6 Bd2 Be7 Nc3 d5
- Fascia: 6983745 partite; vince il Bianco 50.2%, patta 5.3%, vince il Nero 44.5%
- Mosse più giocate: Nf3 68.5%, Bc4 8.9%, f4 8.5%, Nc3 5.8%, d4 5.2%
- La tua mossa: **Nf3** (regola: identita)
  - Base (mossa): Il cavallo esce in f3 e attacca subito il pedone in e5, che nessun pezzo protegge [[f:1]]. Controlla anche il centro, con le case d4 ed e5 [[f:2]].
  - Approfondita: Sviluppare e attaccare insieme: ecco il bello di questa mossa [[f:3]][[f:1]]. Il cavallo in f3 punta il pedone in e5 senza difensori e guarda anche d4 [[f:1]][[f:2]]. Il Nero di solito protegge il pedone con [[l:Q:b8c6]] [[f:4]][[f:5]]. Si vede anche [[l:Q:g8f6]], che invece di difendere contrattacca [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [6] {"level":2,"percent":9.503014844650522,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 3: 1. e4 c5

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.32: Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 e5
  - +0.27: Nc3 d6 Nf3 e5 Bc4 Be7 d3 Nc6 O-O Nf6
  - +0.07: Be2 Nc6 Nf3 Nf6 Nc3 e5 O-O Be7 Re1 O-O
- Fascia: 4912469 partite; vince il Bianco 47.4%, patta 5.8%, vince il Nero 46.8%
- Mosse più giocate: Nf3 56.5%, c3 8.6%, Nc3 8.1%, d4 7.3%, Bc4 7.0%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo esce in f3 e controlla d4 ed e5 [[f:1]][[f:2]]. La risposta del repertorio è [[l:Q:d7d6]], che controlla la casa e5 [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo verso il centro, sulle case d4 ed e5 [[f:1]][[f:2]]. Molti Neri giocano [[l:Q:b8c6]], che è la scelta più frequente [[f:4]]. Il repertorio usa invece [[l:Q:d7d6]]: protegge il pedone in c5 e sorveglia e5 [[f:5]][[f:3]]. Lasciando d7, apre anche la strada all'alfiere in c8 [[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":2,"percent":47.540742247076764,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [5] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [6] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 4: 1. e4 e6

- FEN: `rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.47: d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6
  - +0.46: Nc3 c5 Nf3 a6 d4 cxd4 Nxd4 b5 Bd3 Bb7
  - +0.22: Nf3 d5 e5 c5 c3 d4 Na3 Nc6 Bd3 f5
  - +0.14: h3 d5 exd5 exd5 Nf3 Bd6 d4 Nf6 Bd3 O-O
  - 0.00: c3 d5 e5 d4 Nf3 Nc6 cxd4 Nge7 d5 Nxd5
- Fascia: 2262878 partite; vince il Bianco 47.7%, patta 6.0%, vince il Nero 46.3%
- Mosse più giocate: d4 59.5%, Nf3 20.8%, f4 4.8%, Nc3 4.1%, c4 2.5%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]].
  - Approfondita: Il Bianco mette un secondo pedone al centro, in d4 [[f:1]]. Da lì controlla e5 [[f:2]]. Controlla anche c5: se l'alfiere in f8 si mette lì, può essere preso [[f:4]]. L'analisi la sceglie per prima, con [[l:P:b1c3]] quasi allo stesso livello [[f:5]][[f:6]]. La posizione è in equilibrio [[f:7]]. Una possibile continuazione per il Nero è [[l:Q:d7d5]] [[f:8]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [8] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 5: 1. e4 c6

- FEN: `rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.31: d4 d5 e5 c5 Nf3 cxd4 Nxd4 Nc6 Nxc6 bxc6
  - +0.22: Nf3 d5 Nc3 dxe4 Nxe4 Nf6 Qe2 Nxe4 Qxe4 Qa5
  - +0.19: Nc3 d5 Nf3 dxe4 Nxe4 Nf6 Qe2 Nxe4 Qxe4 Qa5
  - +0.19: d3 d5 Nf3 dxe4 dxe4 Qxd1+ Kxd1 Nf6 Nbd2 g6
  - +0.17: c3 d5 e5 Bf5 d4 e6 Nf3 c5 Be3 Qb6
- Fascia: 2176120 partite; vince il Bianco 47.4%, patta 6.2%, vince il Nero 46.4%
- Mosse più giocate: d4 57.1%, Nf3 21.7%, Nc3 6.0%, f4 4.5%, Bc4 3.4%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]].
  - Approfondita: Il Bianco mette il pedone in d4 [[f:1]]. Da lì controlla e5 [[f:2]]. L'analisi la sceglie per prima, con [[l:P:g1f3]] quasi allo stesso livello [[f:4]][[f:5]]. La posizione è in equilibrio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:d7d5]] [[f:7]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [5] {"a":"d2d4","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 6: 1. e4 d5

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.59: exd5 Nf6 Nf3 Nxd5 d4 Bf5 Bd3 Bxd3 Qxd3 e6
  - 0.00: e5 c5 c3 Bf5 d4 e6 Bb5+ Nd7 Ne2 a6
  - 0.00: d3 dxe4 dxe4 Qxd1+ Kxd1 Nc6 Nf3 e5 Bd3 Bc5
- Fascia: 1457050 partite; vince il Bianco 48.4%, patta 5.8%, vince il Nero 45.8%
- Mosse più giocate: exd5 81.8%, e5 9.2%, Nf3 3.2%, Nc3 2.6%, d4 2.0%
- La tua mossa: **exd5** (regola: migliore)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e4e5]], la differenza è sensibile [[f:3]][[f:4]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e4d5]] compare nel 52,5% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:d8d5]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 78,9% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g8f6]] [[f:7]], che attacca il pedone in d5 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4d5"} [2] {"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4d5"} [4] {"a":"e4d5","b":"e4e5","distacco":"sensibile","pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":52.528098225803774,"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [6] {"level":2,"percent":78.89401314295837,"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d8d5"} [7] {"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [8] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 7: 1. e4 d6

- FEN: `rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.34: d4 Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7 a4 O-O
  - +0.30: Nc3 c5 Nge2 a6 d4 cxd4 Nxd4 Nf6 h3 e5
  - +0.25: Nf3 c5 d4 cxd4 Nxd4 Nf6 Nc3 a6 h3 e5
  - +0.15: Ne2 Nf6 Nbc3 e6 d4 d5 Ng3 c5 Bg5 cxd4
  - +0.12: c3 Nf6 Qc2 g6 Nf3 Bg7 d4 O-O Be2 c5
- Fascia: 894733 partite; vince il Bianco 48.9%, patta 5.7%, vince il Nero 45.4%
- Mosse più giocate: d4 62.4%, Nf3 20.2%, f4 5.4%, Bc4 4.4%, Nc3 3.9%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]].
  - Approfondita: Il Bianco mette il pedone in d4, al centro [[f:1]]. Da lì controlla e5 [[f:2]]. È la prima scelta dell'analisi, con [[l:P:b1c3]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]]. Una possibile continuazione per il Nero è [[l:Q:g8f6]] [[f:7]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [5] {"a":"d2d4","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 8: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 4785156 partite; vince il Bianco 50.2%, patta 5.5%, vince il Nero 44.2%
- Mosse più giocate: Nc6 70.5%, d6 12.9%, Nf6 9.8%, d5 3.0%, Bc5 1.3%
- Avversario: **Nc6** (70.5%, 3373645 partite, solida)
  - Base (mossa): Il cavallo in c6 difende il pedone in e5, attaccato dal cavallo in f3 [[f:1]]. Intanto il Nero fa uscire un pezzo e controlla la casa d4 [[f:2]][[f:3]].
  - Approfondita: È la mossa che fa due cose: protegge e5 e mette in gioco il cavallo [[f:1]][[f:2]]. Da c6 il cavallo controlla anche la casa d4 [[f:3]]. La risposta più comune del Bianco è [[l:Q:f1c4]] [[f:4]]. Si vedono anche [[l:Q:b1c3]], [[l:Q:d2d4]] e [[l:Q:f1b5]] [[f:5]][[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"level":2,"percent":43.690646542346514,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":9.54201736700008,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [6] {"level":3,"percent":20.4202691770404,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [7] {"level":3,"percent":19.493850892954438,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"}
- Avversario: **d6** (12.9%, 615541 partite, solida)
  - Base (mossa): Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Philidor» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. La prima scelta dell'analisi è [[l:P:b8c6]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:d7d6]] si gioca nell'11,6% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:f1c4]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 41,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d2d4]] [[f:9]], che sfida il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"openingId":"106a46202f","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"d7d6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":11.633507696312321,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d6"} [8] {"level":2,"percent":41.81468336686267,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [10] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"}
- Avversario: **Nf6** (9.8%, 468952 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Difesa Russa» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. L'analisi preferisce [[l:P:b8c6]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:g8f6]] compare nel 17,6% delle partite tra giocatori sotto i 1000 [[f:8]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 34,4% delle partite [[f:9]]. L'analisi risponde con [[l:Q:f3e5]] [[f:10]], che prende il pedone in e5 senza che si possa riprendere [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"fac576489f","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":1,"percent":17.649970179413238,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":1,"percent":34.427682253823995,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [11] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"}

## Posizione 9: 1. e4 c5 2. Nf3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.24: d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3
  - +0.25: Nc6 d4 cxd4 Nxd4 e6 Nc3 a6 Be3 Qc7 Qd2
  - +0.27: e6 d4 cxd4 Nxd4 Nc6 Nc3 a6 Be3 Qc7 Qd2
  - +0.37: g6 d4 cxd4 Nxd4 Nc6 c4 Bg7 Be3 d6 Be2
  - +0.44: a6 c4 Nf6 Nc3 Nc6 d4 cxd4 Nxd4 e5 Nf5
- Fascia: 2789974 partite; vince il Bianco 47.5%, patta 6.0%, vince il Nero 46.5%
- Mosse più giocate: Nc6 43.8%, d6 30.0%, e6 16.7%, g6 5.2%, a6 3.0%
- Avversario: **Nc6** (43.8%, 1221943 partite, solida)
  - Base (mossa): Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Old Sicilian» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Old Sicilian» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:d7d6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 47,5% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:f1c4]], che compare nel 33,6% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1b5]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"openingId":"d7f88454cc","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":47.540742247076764,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":2,"percent":33.60549718442327,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [10] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"}
- Avversario: **d6** (30.0%, 837151 partite, solida)
  - Base (mossa): Il pedone in d6 protegge il pedone in c5 e controlla la casa e5 [[f:1]][[f:2]]. Piccolo passo, doppio servizio [[f:1]][[f:2]].
  - Approfondita: Piccola mossa, molto lavoro: il pedone in d6 guarda la casa e5 e sostiene quello in c5, che prima non aveva difensori [[f:1]][[f:2]]. Lasciando d7, fa anche spazio all'alfiere in c8 [[f:3]]. Il Bianco sceglie spesso tra [[l:Q:f1c4]] e [[l:Q:d2d4]] [[f:4]][[f:5]]. Se il Bianco gioca [[l:Q:f1c4]], la tua mossa è [[l:rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8f6]], che attacca il pedone in e4 [[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":3,"percent":24.68451368698228,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":40.960886499533714,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [6] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **e6** (16.7%, 464876 partite, solida)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: French Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:d7d6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:e7e6]] si vede nel 15,4% delle partite [[f:7]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 42,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"openingId":"de577351f1","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":15.403513081930967,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":3,"percent":42.33819477656524,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"}
- Avversario: **g6** (5.2%, 146241 partite, solida)
  - Base (mossa): La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Hyperaccelerated Dragon» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: La casa g7 si libera e si allunga la linea davanti all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Hyperaccelerated Dragon» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. La prima scelta dell'analisi è [[l:P:d7d6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. La mossa [[l:P:g7g6]] compare nel 5,2% delle partite tra giocatori da 1800 a 2199 [[f:6]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 52,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"060562103b","pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [5] {"a":"d7d6","b":"g7g6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":5.24166175025287,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g7g6"} [7] {"level":4,"percent":52.15419808983349,"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 10: 1. e4 e6 2. d4

- FEN: `rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3
  - +0.46: a6 Bd3 d5 Nc3 c5 dxc5 Bxc5 exd5 exd5 Nxd5
  - +0.53: c5 d5 Nf6 Nc3 d6 dxe6 Bxe6 Nge2 Be7 Nf4
  - +0.53: Be7 e5 d5 Nf3 c5 c3 Bd7 Bd3 Nc6 O-O
  - +0.57: h6 Nc3 d5 Bd3 c5 exd5 exd5 dxc5 Bxc5 Bb5+
- Fascia: 1449104 partite; vince il Bianco 48.4%, patta 6.1%, vince il Nero 45.5%
- Mosse più giocate: d5 80.3%, c5 4.3%, b6 4.0%, d6 3.4%, c6 3.2%
- Avversario: **d5** (80.3%, 1162980 partite, solida)
  - Base (mossa): Il pedone in d5 sfida il pedone in e4 [[f:1]]. Lasciando d7, si apre la linea della donna in d8 [[f:2]].
  - Approfondita: Il pedone nero in d5 sfida quello in e4 [[f:1]]. La casa d7 si libera e la donna ha la linea aperta [[f:2]]. Il pedone controlla anche c4, una delle case dell'alfiere in f1 [[f:3]]. È la prima scelta dell'analisi [[f:4]]. La seconda, [[l:P:a7a6]], resta poco indietro [[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Posizione 11: 1. e4 c6 2. d4

- FEN: `rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: d5 e5 c5 dxc5 e6 a3 Bxc5 Qg4 Ne7 Bd3
  - +0.52: a6 Bd3 d5 e5 c5 dxc5 e6 Nc3 Bd7 Qg4
  - +0.53: d6 Nc3 e5 f4 Be7 Nf3 exd4 Qxd4 Nf6 b3
  - +0.63: e6 Nf3 d5 Nbd2 Nf6 e5 Nfd7 c3 c5 Bd3
  - +0.63: g6 Be2 Bg7 f4 d5 e5 Nh6 c3 O-O Nf3
- Fascia: 1292060 partite; vince il Bianco 48.4%, patta 6.2%, vince il Nero 45.3%
- Mosse più giocate: d5 95.7%, d6 2.1%, e6 1.0%, g6 0.5%, a6 0.2%
- Avversario: **d5** (95.7%, 1235953 partite, solida)
  - Base (mossa): Il pedone in d5 sfida il pedone in e4 [[f:1]]. Si aprono le strade: lasciando d7, il Nero libera l'alfiere in c8 e la donna in d8 [[f:2]].
  - Approfondita: Ora il pedone in d5 sfida quello in e4 [[f:1]]. La casa d7 si libera: alfiere in c8 e donna in d8 hanno la strada aperta [[f:2]]. Controlla anche c4, una delle case dell'alfiere in f1 [[f:3]]. È la prima scelta dell'analisi [[f:4]]. La seconda, [[l:P:a7a6]], resta poco indietro [[f:5]]. La posizione è in equilibrio [[f:6]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Posizione 12: 1. e4 d5 2. exd5

- FEN: `rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.51: Nf6 Nf3 Nxd5 d4 e6 Be2 c5 O-O cxd4 Nxd4
  - +0.62: Qxd5 Nc3 Qd6 Nf3 Nc6 d4 Nf6 Nb5 Qd8 c4
  - +0.66: c6 dxc6 Nxc6 Bc4 Nf6 Nf3 Bg4 O-O e5 h3
  - +0.89: g6 Bb5+ Bd7 Bc4 Bg7 Nc3 Nf6 Nf3 Bc8 Ne5
  - +1.11: e5 dxe6 Bxe6 Nf3 Nf6 d4 c5 Bb5+ Nc6 O-O
- Fascia: 1191038 partite; vince il Bianco 48.6%, patta 6.0%, vince il Nero 45.4%
- Mosse più giocate: Qxd5 56.5%, Nf6 36.6%, c6 4.0%, e6 2.0%, e5 0.3%
- Avversario: **Qxd5** (56.5%, 673311 partite, solida)
  - Base (mossa): Il Nero prende in d5 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d4, e4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Mieses-Kotrč Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d4, e4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Mieses-Kotrč Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:d8d5]] compare nel 78,9% delle partite [[f:7]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nell'82,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d8d5"} [2] {"kind":"controlla-centro","params":{"case":"d4 e4 e5","da":"d5","pezzo":"q"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d8d5"} [3] {"openingId":"044813f576","pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d8d5","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":78.89401314295837,"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d8d5"} [8] {"level":2,"percent":82.8563727712698,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}
- Avversario: **Nf6** (36.6%, 436122 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in d5, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in d5, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Scandinava Moderna» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:d8d5]], che però è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:g8f6]] compare nel 24,3% delle partite tra giocatori da 1400 a 1799 [[f:8]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 38,9% delle partite [[f:9]]. L'analisi risponde con [[l:Q:d2d4]] [[f:10]], che occupa la casa d4 al centro [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"1b6586bbb4","pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"d8d5","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":24.304682697523052,"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":3,"percent":38.937253307962486,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [11] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 13: 1. e4 d6 2. d4

- FEN: `rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.43: Nf6 Nc3 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O Re1
  - +0.45: g6 Nc3
  - +0.49: e5 Nf3 exd4 Nxd4 Be7 Bf4 Nc6 Nc3 Nf6 Qd2
  - +0.52: a6 Nc3 e5 Nf3 exd4 Nxd4 Nf6 Bf4 Be7 Qd2
  - +0.61: c6 c4 d5 exd5 cxd5 Nf3 Nf6 Nc3 Nc6 Bg5
- Fascia: 610120 partite; vince il Bianco 49.4%, patta 5.8%, vince il Nero 44.9%
- Mosse più giocate: Nf6 57.6%, g6 11.2%, c6 7.9%, e5 6.2%, e6 6.0%
- Avversario: **Nf6** (57.6%, 351549 partite, solida)
  - Base (mossa): Il cavallo esce in f6 e attacca il pedone in e4 [[f:1]]. Controlla anche la casa d5 [[f:2]].
  - Approfondita: Il Nero sviluppa il cavallo in f6 [[f:3]]. Il pedone in e4 è sotto attacco [[f:1]]. Il cavallo controlla pure le case d5 ed e4 [[f:2]]. L'analisi la mette al primo posto, con [[l:P:g7g6]] quasi allo stesso livello [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]]. Una possibile continuazione per il Bianco è [[l:Q:f1d3]], con l'alfiere che difende il pedone [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"g7g6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1d3"} [8] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1d3"}

## Posizione 14: 1. e4 e5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.22: Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7
  - +0.19: Bc4 Nf6 d3 Bc5 c3 O-O O-O d6 Re1 a5
  - +0.08: Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5
  - +0.07: d4 exd4 Nxd4 Nf6 Nxc6 bxc6 Nc3 Bb4 Bd3 O-O
  - 0.00: h3 Nf6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 3422841 partite; vince il Bianco 50.2%, patta 5.5%, vince il Nero 44.2%
- Mosse più giocate: Bc4 42.5%, Bb5 24.9%, d4 20.8%, Nc3 6.0%, c3 4.0%
- La tua mossa: **Bc4** (regola: identita)
  - Base (mossa): L'alfiere bianco esce in c4, controlla la casa d5 e spiana la strada all'arrocco [[f:1]][[f:2]][[f:3]]. La tua risposta è [[l:Q:g8f6]], che attacca il pedone in e4 [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in c4, da dove guarda la casa d5 [[f:1]][[f:2]]. Tra il re e la torre non restano pezzi e l'arrocco corto è più vicino [[f:3]]. Il repertorio risponde con [[l:Q:g8f6]]: il cavallo attacca il pedone in e4, che non ha difensori [[f:4]]. È anche la scelta più frequente in questa posizione [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [5] {"level":2,"percent":36.779757082116674,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"}

## Posizione 15: 1. e4 e5 2. Nf3 d6

- FEN: `rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.55: d4 exd4 Nxd4 Nf6 Nc3 Be7 Bf4 Nc6 Qd2 Nxd4
  - +0.29: Nc3 c5 Bc4 Be7 d3 Nc6 a4 Nf6 Bg5 O-O
  - +0.23: Bc4 Nf6 Nc3 Be7 d4 exd4 Nxd4 O-O O-O Nxe4
  - +0.20: h3 Nf6 Nc3 c5 Bc4 Be7 d3 O-O Bg5 Nfd7
  - +0.13: a4 f5 exf5 Bxf5 Nc3 Be7 a5 Nf6 d4 Nc6
- Fascia: 638485 partite; vince il Bianco 51.5%, patta 5.7%, vince il Nero 42.7%
- Mosse più giocate: Bc4 40.0%, d4 39.9%, Nc3 6.3%, h3 5.9%, c3 4.7%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Philidor» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:b1c3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:d2d4]] si vede nel 24% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:e5d4]], compare nel 32% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"openingId":"91fd43d834","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"b1c3","distacco":"piccolo","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":23.953771953170243,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [8] {"level":2,"percent":31.95296391752577,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [9] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 16: 1. e4 e5 2. Nf3 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.31: Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O
  - +0.22: d4 Nxe4 Nxe5 d5 Bd3 Nd7 Nxd7 Bxd7 O-O Bd6
  - +0.17: Nc3 Nc6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O
  - -0.01: d3 Nc6 g3 d5 exd5 Nxd5 Bg2 Bc5 O-O O-O
  - -0.10: Be2 Nc6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 469011 partite; vince il Bianco 48.6%, patta 5.8%, vince il Nero 45.6%
- Mosse più giocate: Nxe5 35.2%, Nc3 34.2%, Bc4 14.0%, d4 8.9%, d3 6.1%
- La tua mossa: **Nxe5** (regola: migliore)
  - Base (mossa): Il Bianco prende il pedone in e5 senza che l'avversario possa riprendere subito [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende il pedone in e5 senza che l'avversario possa riprendere subito [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Russa» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori sotto i 1000 [[l:P:f3e5]] si vede nel 29,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f6e4]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 62,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d6]] [[f:9]], che attacca il cavallo in e5 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"openingId":"ec1ccfe453","pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [6] {"a":"f3e5","b":"d2d4","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":29.302777801110448,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [8] {"level":1,"percent":62.47345843734756,"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [9] {"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [10] {"kind":"attacca","params":{"casa":"e5","con":"p","da":"d6","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 17: 1. e4 c5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.27: Bb5 d6 O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4
  - +0.19: d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5
  - +0.16: Nc3 e5 Bc4 Be7 d3 d6 Nd2 Nf6 Nf1 Bg4
- Fascia: 1221489 partite; vince il Bianco 48.2%, patta 5.9%, vince il Nero 45.9%
- Mosse più giocate: d4 46.3%, Bc4 14.4%, Bb5 13.9%, c3 13.5%, Nc3 5.5%
- La tua mossa: **Bb5** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in b5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in b5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Nyezhmetdinov-Rossolimo Attack» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:f1b5]] compare nell'11,4% delle partite tra giocatori da 1000 a 1399 [[f:7]]. Aspettati soprattutto [[l:Q:a7a6]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 20,4% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"openingId":"744c0b8024","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [6] {"a":"f1b5","b":"d2d4","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":11.362184072076023,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"} [8] {"level":2,"percent":20.399252336448598,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"}

## Posizione 18: 1. e4 c5 2. Nf3 d6

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Nc3 e5 Bc4 Be7 a4 Nf6 O-O O-O d3 Nc6
  - +0.24: d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6
  - +0.19: Bb5+ Nd7 c4 e5 a3 Ne7 d3 a6 Ba4 Nc6
- Fascia: 841233 partite; vince il Bianco 47.4%, patta 6.1%, vince il Nero 46.5%
- Mosse più giocate: d4 54.3%, Bc4 13.9%, c3 11.8%, Bb5+ 7.1%, Nc3 5.5%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:b1c3]] si gioca nel 23,1% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 35,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:a7a6]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":23.076144700227673,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":1,"percent":35.44834490958013,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 19: 1. e4 c5 2. Nf3 e6

- FEN: `rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.38: d4 cxd4 Nxd4 Nc6 Nc3 a6 Be3 Qc7 Qf3 b5
  - +0.37: Nc3 Nc6 d4 cxd4 Nxd4 Qc7 Be3 a6 Qf3 b5
  - +0.19: a3 Nc6 d4 cxd4 Nxd4 Bc5 Nxc6 bxc6 Nd2 d5
- Fascia: 501175 partite; vince il Bianco 46.3%, patta 5.9%, vince il Nero 47.8%
- Mosse più giocate: d4 54.1%, c3 15.9%, Nc3 8.8%, Bc4 7.5%, c4 3.5%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d2d4]] compare nel 42,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:c5d4]], compare nel 70,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":42.33819477656524,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"level":3,"percent":70.83174744633513,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 20: 1. e4 c5 2. Nf3 g6

- FEN: `rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.34: d4 cxd4 Nxd4 Bg7 c4 Nc6 Be3 Qb6 Nb3 Qd8
  - +0.34: c4 Bg7 d4 cxd4 Nxd4 Nc6 Be3 Qb6 Nb3 Qd8
  - +0.26: c3 d5 exd5 Qxd5 d4 Bg7 Nbd2 cxd4 Bc4 Qd8
- Fascia: 147317 partite; vince il Bianco 46.0%, patta 6.2%, vince il Nero 47.8%
- Mosse più giocate: d4 52.2%, c3 18.5%, Bc4 15.3%, Nc3 6.1%, c4 2.1%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d4 mette sotto tiro il pedone in c5, che nessun pezzo protegge [[f:1]]. Con il pedone in d4 arriva un presidio al centro, che controlla anche la casa e5 [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:6]].
  - Approfondita: Con questa mossa il pedone in d4 mette sotto tiro il pedone in c5, che nessun pezzo protegge [[f:1]]. Con il pedone in d4 arriva un presidio al centro, che controlla anche la casa e5 [[f:2]][[f:3]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:4]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Hyperaccelerated Dragon» [[f:5]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:6]]. L'analisi la mette davanti alla mossa [[l:P:c2c4]], che però è quasi allo stesso livello [[f:7]][[f:8]]. [[l:P:d2d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 52,2% delle partite [[f:9]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c5d4]], compare nel 90,2% delle partite ed è anche quella dell'analisi [[f:10]][[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"openingId":"ddb1f479d4","pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [6] {"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [8] {"a":"d2d4","b":"c2c4","distacco":"minimo","pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [9] {"level":4,"percent":52.15419808983349,"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [10] {"level":4,"percent":90.17593424939001,"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [11] {"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 21: 1. e4 e6 2. d4 d5

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.31: Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 a6
  - +0.23: e5 c5 c3 Nc6 Nf3 Bd7 Be2 Nge7 O-O Ng6
  - +0.21: Nd2 c5 Ngf3 cxd4 exd5 Qxd5 Bc4 Qd8 O-O Nc6
  - +0.18: exd5 exd5 Nf3 Nf6 Bd3 c5 c3 Be7 dxc5 Bxc5
  - -0.03: Bd3 dxe4 Bxe4 Nf6 Bf3 Be7 Ne2 O-O c4 c5
- Fascia: 1179608 partite; vince il Bianco 47.6%, patta 6.3%, vince il Nero 46.1%
- Mosse più giocate: e5 32.6%, exd5 29.1%, Nc3 22.6%, Nd2 10.7%, Bd3 3.0%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il pedone in d5 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il pedone in d5 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Paulsen Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e4e5]], è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1000 a 1399 [[l:P:b1c3]] si vede nel 18% delle partite [[f:8]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:c7c5]]: la trovi nel 30,6% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:10]], che difende il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d5","casa":"e4","chi":"p","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"6115424723","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"e4e5","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":17.95140768320599,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":30.576745398118977,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [10] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [11] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 22: 1. e4 c6 2. d4 d5

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.27: Nd2 dxe4 Nxe4 Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O
  - +0.25: e5 Bf5 Be2 e6 Nf3 c5 Be3 cxd4 Nxd4 Ne7
  - +0.25: Nc3 dxe4 Nxe4 Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O
  - +0.20: f3 e6 Nc3 Nd7 a3 b5 Bd3 a6 Be3 dxe4
  - +0.15: exd5 cxd5 Bd3 Nc6 c3 e5 dxe5 Nxe5 Qe2 Qe7
- Fascia: 1250932 partite; vince il Bianco 48.3%, patta 6.3%, vince il Nero 45.4%
- Mosse più giocate: e5 33.7%, exd5 30.2%, Nc3 24.3%, Nd2 5.0%, f3 4.6%
- La tua mossa: **Nd2** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa il cavallo in d2: da lì difende il pedone in e4, che il pedone in d5 attacca [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Caro-Kann Defense: Modern Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in d2: da lì difende il pedone in e4, che il pedone in d5 attacca [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Caro-Kann Defense: Modern Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e4e5]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:b1d2]] compare nel 2,4% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Aspettati [[l:Q:d5e4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 72,2% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"difende","params":{"attaccante":"d5","casa":"e4","chi":"p","con":"n","da":"d2","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1d2"} [3] {"openingId":"e4518623da","pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1d2"} [6] {"a":"b1d2","b":"e4e5","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":2.4053941939529095,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1d2"} [8] {"level":3,"percent":72.22975336715061,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5e4"} [9] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5e4"}

## Posizione 23: 1. e4 d5 2. exd5 Qxd5

- FEN: `rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.52: Nc3 Qd6 Nf3 Nf6 d4 c6 Bd3 Bg4 Be3 Nbd7
  - +0.30: Nf3 Bg4 Nc3 Qe6+ Qe2 Qxe2+ Bxe2 Nc6 h3 Bh5
  - +0.16: d4 e5 Nc3 Qxd4 Qxd4 exd4 Nb5 Bb4+ Bd2 Bxd2+
  - 0.00: h3 c5 Nf3 Nc6 Nc3 Qd8 Bb5 Bd7 O-O e6
  - 0.00: d3 Bf5 Nf3 Nc6 Nc3 Qd7 d4 Nb4 Bb5 Nxc2+
- Fascia: 673120 partite; vince il Bianco 49.3%, patta 6.2%, vince il Nero 44.5%
- Mosse più giocate: Nc3 72.4%, Nf3 12.9%, d4 10.3%, c4 2.7%, Qf3 0.8%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo in c3 attacca la donna in d5, che vale più del cavallo [[f:1]]. Il pedone in a2, sotto il tiro della donna in d5, riceve la difesa del cavallo in c3 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il cavallo in c3 attacca la donna in d5, che vale più del cavallo [[f:1]]. Il pedone in a2, sotto il tiro della donna in d5, riceve la difesa del cavallo in c3 [[f:2]]. Il cavallo esce in c3 e tiene d'occhio la casa e4 al centro [[f:3]][[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:g1f3]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nell'82,9% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:d5a5]], compare nel 27,6% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"c3","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"d5","casa":"a2","chi":"q","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"g1f3","distacco":"piccolo","pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":82.8563727712698,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":27.625969547152284,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5a5"} [10] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5a5"}

## Posizione 24: 1. e4 d5 2. exd5 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.53: d4 Qxd5 Nc3 Qa5 Nf3 Bf5 Ne5 c6 Bc4 e6
  - +0.52: Nf3 Nxd5 d4 Bf5 Bd3 Bxd3 Qxd3 e6 c4 Nf6
  - +0.37: Bb5+ Bd7 Bc4 Bg4 f3 Bc8 Nc3 Nbd7 d4 Nb6
  - +0.34: Be2 c6 dxc6 Nxc6 Nf3 e5 O-O Be7 d3 O-O
  - +0.25: Bc4 Nxd5 Nf3 Bf5 Nh4 Bg6 Nc3 Nb6 Bb5+ c6
- Fascia: 435938 partite; vince il Bianco 47.3%, patta 5.8%, vince il Nero 46.9%
- Mosse più giocate: Nc3 26.4%, d4 26.1%, c4 22.5%, Nf3 14.0%, Bb5+ 5.2%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Scandinava Moderna» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:d2d4]] compare nel 13,6% delle partite tra giocatori da 1400 a 1799 [[f:8]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:f6d5]]: la trovi nel 62,2% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:d8d5]] [[f:10]], che prende il pedone in d5 senza che si possa riprendere [[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"openingId":"1487c55acb","pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [7] {"a":"d2d4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":13.569681241503966,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"d2d4"} [9] {"level":3,"percent":62.1567730125523,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d8d5"} [11] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d8d5"}

## Posizione 25: 1. e4 d6 2. d4 Nf6

- FEN: `rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.39: Bd3 e5 Nf3 exd4 Nxd4 g6 O-O Bg7 Bg5 O-O
  - +0.37: Nc3 e5 Nf3 Nbd7 Bc4 Be7 O-O O-O a4 exd4
  - +0.30: Nd2 e5 c3 exd4 cxd4 Qe7 Bd3 Nxe4 Nxe4 d5
  - +0.29: f3 e6 Be3 Be7 c4 O-O Nc3 a6 Bd3 c5
  - +0.16: Qe2 e5 Nf3 c6 c3 Qc7 Qc2 Be7 Bd3 Bg4
- Fascia: 352612 partite; vince il Bianco 48.6%, patta 5.9%, vince il Nero 45.5%
- Mosse più giocate: Nc3 68.3%, Bd3 24.4%, f3 2.7%, Nd2 1.8%, e5 1.0%
- La tua mossa: **Bd3** (regola: migliore)
  - Base (mossa): L'alfiere esce in d3 e da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere esce in d3 e da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:f1d3]] si vede nel 13,5% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:g7g6]], che compare nel 57,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e7e5]] [[f:8]], che attacca il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f1d3"} [3] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f1d3"} [5] {"a":"f1d3","b":"b1c3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":13.516119017663112,"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"f1d3"} [7] {"level":3,"percent":57.63575268817205,"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [8] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e7e5"} [9] {"kind":"attacca","params":{"casa":"d4","con":"p","da":"e5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e5"}

## Posizione 26: 1. e4 e5 2. Nf3 Nc6 3. Bc4

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.07: Nf6 d3 Bc5 O-O d6 c3 a5 Re1 O-O h3
  - +0.10: Bc5 d3 Nf6 O-O d6 Re1 O-O c3 a5 Bb3
  - +0.35: Be7 d4 exd4 Nxd4 Nf6 Nc3 d6 O-O O-O Re1
  - +0.39: d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 O-O O-O Re1
- Fascia: 1532938 partite; vince il Bianco 49.2%, patta 5.2%, vince il Nero 45.6%
- Mosse più giocate: Bc5 37.4%, Nf6 32.8%, h6 9.0%, Be7 6.4%, f5 4.9%
- Avversario: **Bc5** (37.4%, 573656 partite, solida)
  - Base (mossa): L'alfiere esce in c5 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Italian Game: Giuoco Piano» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in c5 e tiene d'occhio la casa d4 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Italian Game: Giuoco Piano» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:f8c5]] si gioca nel 26,4% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 27% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c2c3]] [[f:9]], che controlla la casa d4 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"openingId":"f48666bf57","pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"f8c5","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":26.431629827723896,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f8c5"} [8] {"level":1,"percent":26.978756836425205,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [10] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"}
- Avversario: **Nf6** (32.8%, 503192 partite, solida)
  - Base (mossa): Contrattacco: il cavallo in f6 punta subito il pedone in e4, che nessun pezzo protegge [[f:1]]. E mentre lo fa, si sviluppa e guarda d5 [[f:2]][[f:3]].
  - Approfondita: Invece di aspettare, il Nero risponde colpo su colpo: il cavallo attacca e4, rimasto senza difensori [[f:1]]. Da f6 controlla anche la casa d5 [[f:2]][[f:3]]. Il Bianco ha tre strade frequenti: [[l:Q:f3g5]], che punta f7 [[f:4]]. Poi [[l:Q:d2d3]], che protegge e4 con un pedone [[f:5]][[f:6]]. Infine [[l:Q:b1c3]], che fa uscire l'altro cavallo [[f:7]][[f:8]]. Se il Bianco gioca [[l:Q:f3g5]], la tua mossa è [[l:r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -:d7d5]] [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"attacca","params":{"casa":"f7","con":"n","da":"g5","difensori":"non-ripresa","motivo":"solo-re","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3g5"} [5] {"level":2,"percent":26.94721024775068,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [6] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [7] {"level":2,"percent":21.72317619485094,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [9] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **h6** (9.0%, 138572 partite, solida)
  - Base (mossa): Con questa mossa si arriva alla posizione chiamata «Italian Game: Anti-Fried Liver Defense» [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con questa mossa si arriva alla posizione chiamata «Italian Game: Anti-Fried Liver Defense» [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. La prima scelta dell'analisi è [[l:P:g8f6]], con una differenza piccola rispetto a questa [[f:3]][[f:4]]. Tra giocatori da 1000 a 1399 [[l:P:h7h6]] si vede nel 16,3% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 22,7% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:d2d4]] [[f:7]], che sfida il pedone in e5 [[f:8]].
  - Fatti: [1] {"openingId":"63923fd754","pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [2] {"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [4] {"a":"g8f6","b":"h7h6","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":2,"percent":16.347376665311756,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"h7h6"} [6] {"level":2,"percent":22.674874951904577,"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [8] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"}
- Avversario: **Be7** (6.4%, 98488 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in e7 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Hungarian Defense» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in e7 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Hungarian Defense» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:g8f6]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:f8e7]] si vede nel 6,4% delle partite [[f:6]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 27,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"openingId":"779bb128a5","pos":"r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [3] {"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"f8e7","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":6.424786912451776,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f8e7"} [7] {"level":4,"percent":27.474997983708366,"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"}
- Avversario: **f5** (4.9%, 75115 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:f7f5]] è un errore [[f:1]]. Il pedone in f5 è indifeso [[f:2]]. Dopo [[l:P:f7f5]] il Bianco ha un vantaggio chiaro [[f:6]].
  - Approfondita: Giocare [[l:P:f7f5]] è un errore [[f:1]]. Il pedone in f5 è indifeso [[f:2]]. La risposta migliore è [[l:Q:d2d4]] [[f:3]], che sfida il pedone in e5 [[f:4]] e occupa la casa d4 al centro [[f:5]]. Dopo [[l:P:f7f5]] il Bianco ha un vantaggio chiaro [[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:f7f5]] si vede nel 4,9% delle partite [[f:7]].
  - Fatti: [1] {"minCp":113,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"perdita","uci":"f7f5"} [2] {"kind":"indifeso","params":{"casa":"f5"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"statico"} [3] {"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [4] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [6] {"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [7] {"level":4,"percent":4.9000677131103805,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f7f5"}
- Avversario: **d6** (4.8%, 73285 partite, solida)
  - Base (mossa): Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. La prima scelta dell'analisi è [[l:P:g8f6]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d7d6]] si vede nel 5,2% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:d2d3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 21% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d2d4]] [[f:8]], che sfida il pedone in e5 [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"d7d6","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":5.160785537031315,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d7d6"} [7] {"level":3,"percent":20.96962216279229,"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d3"} [8] {"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [9] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 27: 1. e4 e5 2. Nf3 d6 3. d4

- FEN: `rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.47: exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2 Re8 O-O
  - +0.62: Nd7 c4 Ne7 Be3 exd4 Nxd4 Nc6 f4 Be7 Nc3
  - +0.70: Nf6 dxe5 Nxe4 Qd5 Nc5 Bg5 Qd7 exd6 Qxd6 Nc3
- Fascia: 263312 partite; vince il Bianco 53.3%, patta 5.7%, vince il Nero 41.0%
- Mosse più giocate: exd4 66.9%, Bg4 11.0%, Nd7 7.2%, Nc6 4.5%, Qe7 3.4%
- Avversario: **exd4** (66.9%, 176044 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8d7]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e5d4]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 32% delle partite [[f:6]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 65,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"openingId":"86e73a7d84","pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"} [5] {"a":"e5d4","b":"b8d7","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":31.95296391752577,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [7] {"level":2,"percent":65.66757673752849,"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 28: 1. e4 e5 2. Nf3 Nf6 3. Nxe5

- FEN: `rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 59, fonte `lichess-eval-archive`:
  - +0.24: d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O c4
  - +0.44: Nxe4 Qe2 Qe7 Qxe4 d6 d4 dxe5 dxe5 Nc6 Nc3
  - +0.57: Qe7 d4 d6 Nf3 Qxe4+ Be2 Bf5 Na3 Qe7 O-O
- Fascia: 165006 partite; vince il Bianco 49.8%, patta 6.1%, vince il Nero 44.1%
- Mosse più giocate: d6 44.4%, Nc6 34.3%, Nxe4 8.5%, Qe7 8.4%, Bc5 1.6%
- Avversario: **d6** (44.4%, 73244 partite, solida)
  - Base (mossa): Il pedone in d6 attacca il cavallo in e5, che vale più del pedone [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d6 attacca il cavallo in e5, che vale più del pedone [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Russa» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f6e4]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:d7d6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 44,4% delle partite [[f:7]]. Aspettati [[l:Q:e5f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'88,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"p","da":"d6","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"openingId":"3ce8fcd515","pos":"rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"f6e4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":44.38868889616135,"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"level":4,"percent":88.3892113349266,"pos":"rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e5f3"} [9] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e5f3"}
- Avversario: **Nc6** (34.3%, 56664 partite, errore-utile: vantaggio)
  - Base (errore-avversario): La mossa [[l:P:b8c6]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:e5c6]] [[f:2]], che prende il cavallo in c6 [[f:3]]. Dopo [[l:P:b8c6]] il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: La mossa [[l:P:b8c6]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:e5c6]] [[f:2]], che prende il cavallo in c6 [[f:3]]. Dopo [[l:P:b8c6]] il vantaggio del Bianco è chiaro [[f:4]]. La mossa [[l:P:b8c6]] compare nel 39,4% delle partite tra giocatori da 1400 a 1799 [[f:5]].
  - Fatti: [1] {"minCp":123,"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"perdita","uci":"b8c6"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e5c6"} [3] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e5c6"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"level":3,"percent":39.443336101682675,"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"b8c6"}

## Posizione 29: 1. e4 c5 2. Nf3 Nc6 3. Bb5

- FEN: `r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.28: g6 Bxc6 dxc6 d3 Qc7 a4 a5 O-O Nf6 Na3
  - +0.33: e6 O-O Nd4 Nxd4 cxd4 c3 a6 Be2 Bc5 Na3
  - +0.38: d6 O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4 Nxd4
- Fascia: 169329 partite; vince il Bianco 50.8%, patta 6.1%, vince il Nero 43.1%
- Mosse più giocate: g6 24.3%, e6 17.9%, d6 17.6%, a6 12.4%, Nd4 10.3%
- Avversario: **g6** (24.3%, 41149 partite, solida)
  - Base (mossa): Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Fianchetto Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Fianchetto Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g7g6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 19,3% delle partite [[f:6]]. Aspettati [[l:Q:b5c6]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 44,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"2cb78fbfd0","pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [3] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [5] {"a":"g7g6","b":"e7e6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":19.29089071486519,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"level":3,"percent":44.60433343505716,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [8] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"}
- Avversario: **e6** (17.9%, 30360 partite, solida)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. La prima scelta dell'analisi è [[l:P:g7g6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:e7e6]] si vede nel 16,7% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b5c6]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 46,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e1g1]] [[f:8]], che arrocca [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [5] {"a":"g7g6","b":"e7e6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":16.743789741800104,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":46.05883732443912,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [8] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [9] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"}
- Avversario: **d6** (17.6%, 29846 partite, solida)
  - Base (mossa): Con questa mossa il pedone in d6 controlla la casa e5 al centro e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con questa mossa il pedone in d6 controlla la casa e5 al centro e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:g7g6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:d7d6]] compare nel 15,1% delle partite tra giocatori da 1400 a 1799 [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:b5c6]], che compare nel 39% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e1g1]] [[f:9]], che arrocca [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [6] {"a":"g7g6","b":"d7d6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":15.109022266738577,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d7d6"} [8] {"level":3,"percent":38.95941278065631,"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [9] {"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [10] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"}
- Avversario: **a6** (12.4%, 20938 partite, solida)
  - Base (mossa): Con questa mossa il pedone in a6 mette sotto tiro l'alfiere in b5, che vale più del pedone [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con questa mossa il pedone in a6 mette sotto tiro l'alfiere in b5, che vale più del pedone [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. L'analisi preferisce [[l:P:g7g6]], e questa mossa resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:a7a6]] si gioca nel 18,9% dei casi [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b5c6]], compare nell'87% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"a6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"a7a6","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":3,"percent":18.942817129933875,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":3,"percent":86.97349201408012,"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [7] {"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"}
- Avversario: **Nd4** (10.3%, 17414 partite, solida)
  - Base (mossa): Il cavallo in d4 attacca l'alfiere in b5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il cavallo in d4 attacca l'alfiere in b5, che nessun pezzo protegge, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:g7g6]], e questa mossa resta poco indietro [[f:4]][[f:5]]. La mossa [[l:P:c6d4]] compare nel 10,3% delle partite tra giocatori da 1800 a 2199 [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f3d4]], compare nell'89% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b5","con":"n","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6d4"} [2] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c6d4"} [3] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [5] {"a":"g7g6","b":"c6d4","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":10.284121444052701,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"c6d4"} [7] {"level":4,"percent":89.00821225521163,"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3d4"}
- Avversario: **Nf6** (5.1%, 8694 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. La prima scelta dell'analisi è [[l:P:g7g6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:g8f6]] si vede nel 5,1% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:b5c6]], compare nel 34,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"r1bqkb1r/pp1ppppp/2n2n2/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [6] {"a":"g7g6","b":"g8f6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":5.1343833602041,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":4,"percent":34.52202921891177,"pos":"r1bqkb1r/pp1ppppp/2n2n2/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [9] {"pos":"r1bqkb1r/pp1ppppp/2n2n2/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"}
- Avversario: **Qc7** (4.9%, 8223 partite, solida)
  - Base (mossa): La donna in c7 tiene d'occhio la casa e5 al centro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: La donna in c7 tiene d'occhio la casa e5 al centro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi preferisce [[l:P:g7g6]], e questa mossa resta poco indietro [[f:3]][[f:4]]. La mossa [[l:P:d8c7]] compare nel 4,9% delle partite tra giocatori da 1800 a 2199 [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e1g1]], compare nel 47,7% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"c7","pezzo":"q"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d8c7"} [2] {"pos":"r1b1kbnr/ppqppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"d8c7","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":4.856226635720993,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d8c7"} [6] {"level":4,"percent":47.67003285071176,"pos":"r1b1kbnr/ppqppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1b1kbnr/ppqppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 30: 1. e4 c5 2. Nf3 d6 3. Nc3

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: a6 d4 cxd4 Nxd4 Nf6 Be2 e5 Nb3 Be7 O-O
  - +0.18: Nf6 d4 cxd4 Nxd4 a6 Be2 e5 Nb3 Be7 O-O
  - +0.22: e5 Bc4 Nc6 d3 h6 O-O Be7 Nd5 Nf6 c3
- Fascia: 60660 partite; vince il Bianco 45.5%, patta 6.2%, vince il Nero 48.4%
- Mosse più giocate: Nf6 45.2%, Nc6 24.5%, a6 11.3%, e6 7.2%, g6 6.3%
- Avversario: **Nf6** (45.2%, 27418 partite, solida)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:a7a6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 37,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d2d4]], compare nel 31,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":37.93417971157402,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"level":3,"percent":31.93430307211714,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"}
- Avversario: **Nc6** (24.5%, 14857 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:a7a6]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:b8c6]] si gioca nel 27,6% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:f1b5]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 30,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d2d4]] [[f:8]], che occupa la casa d4 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"b8c6","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":27.56892230576441,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"b8c6"} [7] {"level":3,"percent":30.355333666979966,"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1b5"} [8] {"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [9] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"}
- Avversario: **a6** (11.3%, 6870 partite, solida)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:a7a6]] compare nel 5% delle partite tra giocatori sotto i 1000 [[f:5]]. Aspettati soprattutto [[l:Q:f1c4]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 43,9% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d2d4]] [[f:7]], che occupa la casa d4 al centro [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":1,"percent":4.974657405669232,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":1,"percent":43.86281588447653,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [7] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [8] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"}
- Avversario: **e6** (7.2%, 4385 partite, solida)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Ora il cavallo in c3 non ha più libera la casa d5, controllata dal pedone in e6 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. La prima scelta dell'analisi è [[l:P:a7a6]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:e7e6]] si gioca nel 7,2% dei casi [[f:7]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 54,7% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"controlla-casa","params":{"casa":"d5","chi":"c3","da":"e6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"rnbqkbnr/pp3ppp/3pp3/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [6] {"a":"a7a6","b":"e7e6","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":7.228816353445433,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":4,"percent":54.70036101083032,"pos":"rnbqkbnr/pp3ppp/3pp3/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [9] {"pos":"rnbqkbnr/pp3ppp/3pp3/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 31: 1. e4 c5 2. Nf3 e6 3. d4

- FEN: `rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.40: cxd4 Nxd4 Nc6 Nc3 a6 Be3 Nf6 a3 Qc7 f4
  - +0.64: a6 d5 Nf6 Nc3 d6 dxe6 Bxe6 Ng5 Nc6 Nxe6
  - +0.68: d5 exd5 exd5 Bb5+ Nc6 O-O Nf6 Re1+ Be6 Bg5
  - +0.88: Be7 Nc3 a6 Be3 b5 dxc5 Bb7 b4 Nc6 Rb1
  - +0.89: h6 d5 d6 Bb5+ Bd7 Bd3 Nf6 O-O Be7 c4
- Fascia: 292711 partite; vince il Bianco 46.5%, patta 5.8%, vince il Nero 47.7%
- Mosse più giocate: cxd4 87.5%, d5 6.4%, a6 2.0%, Nc6 1.2%, Nf6 0.8%
- Avversario: **cxd4** (87.5%, 256224 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando c5, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando c5, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: French Variation, Open» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:a7a6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:c5d4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 70,8% delle partite [[f:7]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nell'86% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [3] {"openingId":"f748073b22","pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [6] {"a":"c5d4","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":70.83174744633513,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [8] {"level":3,"percent":86.04682303140252,"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 32: 1. e4 c5 2. Nf3 g6 3. d4

- FEN: `rnbqkbnr/pp1ppp1p/6p1/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.43: cxd4 Nxd4 Nc6 c4 Nf6 Nc3 d6 Be2 Nxd4 Qxd4
  - +0.67: Bg7 dxc5 Qa5+ c3 Nf6 b4 Qc7 Bd3 d5 cxd6
  - +1.47: b6 dxc5 Bg7 Nc3 Bb7 cxb6 Qxb6 Bc4 Nf6 Qe2
- Fascia: 77870 partite; vince il Bianco 46.0%, patta 6.2%, vince il Nero 47.8%
- Mosse più giocate: cxd4 90.2%, Bg7 8.6%, b6 0.5%, e6 0.3%, Nc6 0.1%
- Avversario: **cxd4** (90.2%, 70220 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:f8g7]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. [[l:P:c5d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 90,2% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f3d4]], compare nel 77,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"f8g7","distacco":"piccolo","pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":90.17593424939001,"pos":"rnbqkbnr/pp1ppp1p/6p1/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":4,"percent":77.23753226209308,"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 33: 1. e4 e6 2. d4 d5 3. Nc3

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.29: Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 Be7 Qd2
  - +0.33: Bb4 e5 c5 a3 Ba5 b4 cxd4 Nb5 Bc7 Nxc7+
  - +0.35: Be7 e5 c5 Qg4 Kf8 Nf3 h5 Qf4 b6 h3
  - +0.38: dxe4 Nxe4 Nd7 Be3 Ndf6 Nxf6+ Nxf6 Nf3 Bd6 Bd3
  - +0.45: a6 Bd3 c5 dxc5 Bxc5 exd5 exd5 Nxd5 Bxf2+ Kxf2
- Fascia: 296555 partite; vince il Bianco 50.3%, patta 6.0%, vince il Nero 43.8%
- Mosse più giocate: Nf6 37.8%, dxe4 23.8%, Bb4 22.7%, c5 8.0%, c6 3.6%
- Avversario: **Nf6** (37.8%, 112155 partite, solida)
  - Base (mossa): Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Francese Classica» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8b4]], è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1000 a 1399 [[l:P:g8f6]] si vede nel 16,3% delle partite [[f:8]]. Aspettati [[l:Q:e4e5]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 54,9% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"a1e7395ef2","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":16.280708819975835,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":54.90922844175492,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [10] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"}
- Avversario: **dxe4** (23.8%, 70554 partite, solida)
  - Base (mossa): Il Nero prende in e4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero prende in e4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Francese Rubinstein» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:d5e4]] si gioca nel 21,8% dei casi [[f:7]]. Aspettati [[l:Q:c3e4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 79,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5e4"} [3] {"openingId":"a6caea72eb","pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d5e4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":21.778289172958402,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d5e4"} [8] {"level":3,"percent":79.7525741509144,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [9] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3e4"}
- Avversario: **Bb4** (22.7%, 67280 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Francese Winawer» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Francese Winawer» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:f8b4]] si gioca nel 20,4% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e4e5]], compare nel 30,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8b4"} [3] {"openingId":"86230a09b8","pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":20.43692763583059,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":3,"percent":30.77819162796401,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [9] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"}
- Avversario: **c5** (8.0%, 23683 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:c7c5]] è un errore [[f:1]]. Rispondendo con la linea [[l:Q:e4d5 e6d5 f1b5 b8c6 d4c5]], il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. Dopo [[l:P:c7c5]] il vantaggio del Bianco è chiaro [[f:5]].
  - Approfondita: Giocare [[l:P:c7c5]] è un errore [[f:1]]. Rispondendo con la linea [[l:Q:e4d5 e6d5 f1b5 b8c6 d4c5]], il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. La risposta migliore è [[l:Q:e4d5]] [[f:3]], che prende il pedone in d5 [[f:4]]. Dopo [[l:P:c7c5]] il vantaggio del Bianco è chiaro [[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c7c5]] si gioca nel 24,5% dei casi [[f:6]].
  - Fatti: [1] {"minCp":92,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"perdita","uci":"c7c5"} [2] {"base":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","line":["e4d5","e6d5","f1b5","b8c6","d4c5"],"points":1,"side":"w","type":"materiale"} [3] {"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4d5"} [4] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4d5"} [5] {"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"level":3,"percent":24.454076887915136,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"c7c5"}

## Posizione 34: 1. e4 c6 2. d4 d5 3. Nd2

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.09: dxe4 Nxe4 Bf5 Ng3 Bg6 Nf3 Nd7 h4 h6 Bf4
  - +0.41: Qc7 Ngf3 dxe4 Nxe4 Nf6 Bd3 Nxe4 Bxe4 Bg4 Qe2
  - +0.50: a5 Ngf3 dxe4 Nxe4 Nf6 Bd3 Nxe4 Bxe4 g6 h3
- Fascia: 62231 partite; vince il Bianco 51.0%, patta 6.5%, vince il Nero 42.5%
- Mosse più giocate: dxe4 85.3%, Nf6 4.2%, e6 3.5%, a6 2.1%, g6 1.7%
- Avversario: **dxe4** (85.3%, 53070 partite, solida)
  - Base (mossa): Il Nero prende in e4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero prende in e4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:d8c7]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d5e4]] compare nel 72,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d2e4]], compare nel 99,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5e4"} [3] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5e4"} [5] {"a":"d5e4","b":"d8c7","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":72.22975336715061,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5e4"} [7] {"level":3,"percent":99.70931992975231,"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d2e4"} [8] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d2e4"}

## Posizione 35: 1. e4 d5 2. exd5 Qxd5 3. Nc3

- FEN: `rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.62: Qa5 d4 Nf6 Nf3 Bf5 Ne5 c6 Bc4 e6 g4
  - +0.64: Qd6 Nf3 Nf6 d4 g6 Be2 a6 Be3 Bg7 Qd2
  - +0.67: Qd8 d4 Nf6 Nf3 e6 Bg5 Be7 Qd3 Nbd7 O-O-O
  - +0.93: Qe5+ Be2 Bg4 d4 Bxe2 Ngxe2 Qa5 b4 Qh5 Qd3
  - +1.01: Qd7 Nf3 e6 d4 Nc6 Bd3 Nb4 Bc4 Nf6 O-O
- Fascia: 487529 partite; vince il Bianco 49.2%, patta 6.3%, vince il Nero 44.5%
- Mosse più giocate: Qa5 48.9%, Qd8 34.9%, Qd6 6.4%, Qe5+ 6.3%, Qe6+ 2.7%
- Avversario: **Qa5** (48.9%, 238644 partite, solida)
  - Base (mossa): La donna si toglie dall'attacco del cavallo in c3: in a5 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinava, linea principale» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: La donna si toglie dall'attacco del cavallo in c3: in a5 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinava, linea principale» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d5d6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:d5a5]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 27,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:g1f3]], compare nel 41,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"c3","con":"n","da":"d5","pezzo":"q"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5a5"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"a5","pezzo":"q"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5a5"} [3] {"openingId":"33cef29365","pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5a5"} [6] {"a":"d5a5","b":"d5d6","distacco":"minimo","pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":27.625969547152284,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5a5"} [8] {"level":2,"percent":41.181709443587785,"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}
- Avversario: **Qd8** (34.9%, 170360 partite, solida)
  - Base (mossa): La donna si toglie dall'attacco del cavallo in c3: in d8 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Valencian Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: La donna si toglie dall'attacco del cavallo in c3: in d8 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Valencian Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:d5a5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:d5d8]] si gioca nel 33,1% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:g1f3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 41,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d2d4]] [[f:9]], che occupa la casa d4 al centro [[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d8","attaccante":"c3","con":"n","da":"d5","pezzo":"q"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5d8"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"d8","pezzo":"q"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5d8"} [3] {"openingId":"7f269803a3","pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5a5"} [6] {"a":"d5a5","b":"d5d8","distacco":"minimo","pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":33.14877830611885,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d5d8"} [8] {"level":3,"percent":41.84331308200462,"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [10] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 36: 1. e4 d5 2. exd5 Nf6 3. d4

- FEN: `rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.66: Qxd5 Nc3 Qa5 Nf3 Bf5 Ne5 c6 Bc4 e6 g4
  - +0.69: Bg4 f3 Bd7 c4 c6 Nc3 cxd5 cxd5 e6 dxe6
  - +0.77: Nxd5 Nf3 e6 c4 Nf6 Be2 c5 O-O cxd4 Nxd4
  - +0.90: c6 dxc6 Nxc6 Nf3 Bg4 Be2 Bxf3 Bxf3 Nxd4 Bxb7
  - +1.07: c5 dxc5 Qxd5 Qxd5 Nxd5 Bc4 e6 Bxd5 exd5 Be3
- Fascia: 113932 partite; vince il Bianco 49.8%, patta 5.8%, vince il Nero 44.4%
- Mosse più giocate: Nxd5 51.3%, Bg4 23.2%, Qxd5 14.0%, c6 4.9%, e6 4.0%
- Avversario: **Nxd5** (51.3%, 58404 partite, solida)
  - Base (mossa): Con la presa del pedone in d5 il materiale dei due colori torna uguale [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Marshall Variation» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Con la presa del pedone in d5 il materiale dei due colori torna uguale [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Marshall Variation» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi preferisce [[l:P:d8d5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f6d5]] compare nel 62,2% delle partite [[f:6]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 47,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [2] {"openingId":"d1846d1f25","pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d8d5"} [5] {"a":"d8d5","b":"f6d5","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":62.1567730125523,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"level":3,"percent":47.3015873015873,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}
- Avversario: **Bg4** (23.2%, 26461 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in g4: da lì attacca la donna in d1, che vale più dell'alfiere [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Scandinavian Defense: Portuguese Gambit» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in g4: da lì attacca la donna in d1, che vale più dell'alfiere [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Scandinavian Defense: Portuguese Gambit» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi preferisce [[l:P:d8d5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c8g4]] compare nel 23,2% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f1e2]]: la trovi nel 40,5% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f2f3]] [[f:9]], che attacca l'alfiere in g4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c8g4"} [2] {"kind":"attacca","params":{"casa":"d1","con":"b","da":"g4","perche":"vale-di-piu","pezzo":"q"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c8g4"} [3] {"openingId":"b65cce2935","pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP2PPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d8d5"} [6] {"a":"d8d5","b":"c8g4","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":23.225257170944072,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"c8g4"} [8] {"level":4,"percent":40.533797066384395,"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1e2"} [9] {"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f2f3"} [10] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"f3","perche":"vale-di-piu","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f2f3"}

## Posizione 37: 1. e4 d6 2. d4 Nf6 3. Bd3

- FEN: `rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.33: e5 Nf3 exd4 Nxd4 g6 Nc3 Bg7 O-O O-O Bg5
  - +0.56: Nbd7 c4 g6 Nc3 Bg7 Nf3 O-O O-O e5 d5
  - +0.59: g6 Nf3 Bg7 O-O O-O Re1 c5 c3 cxd4 cxd4
  - +0.63: c6 Nf3 e5 O-O Bg4 dxe5 dxe5 h3 Bxf3 Qxf3
  - +0.68: Nc6 c3 g6 f3 Bg7 Ne2 O-O Be3 e5 d5
- Fascia: 86080 partite; vince il Bianco 47.8%, patta 5.6%, vince il Nero 46.6%
- Mosse più giocate: g6 47.8%, e5 29.1%, c6 9.7%, Nbd7 7.5%, Nc6 2.7%
- Avversario: **g6** (47.8%, 41151 partite, solida)
  - Base (mossa): Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. La prima scelta dell'analisi è [[l:P:e7e5]], con una differenza piccola rispetto a questa [[f:3]][[f:4]]. [[l:P:g7g6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 47,8% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:g1f3]], compare nel 20,4% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"g7g6"} [2] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e7e5"} [4] {"a":"e7e5","b":"g7g6","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":47.80552973977695,"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [6] {"level":4,"percent":20.37750385208012,"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"}
- Avversario: **e5** (29.1%, 25072 partite, solida)
  - Base (mossa): Nel centro il pedone in e5 contesta quello avversario in d4 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Nel centro il pedone in e5 contesta quello avversario in d4 [[f:1]]. Il pedone in e5 controlla la casa f4: se l'alfiere in c1 si mette lì, può essere preso [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:b8d7]], resta poco indietro [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:e7e5]] si vede nel 14,3% delle partite [[f:6]]. Aspettati [[l:Q:d4d5]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 45% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"e5"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"controlla-casa","params":{"casa":"f4","chi":"c1","da":"e5","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"e7e5"} [3] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"e7e5"} [5] {"a":"e7e5","b":"b8d7","distacco":"piccolo","pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":14.27016129032258,"pos":"rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B4/PPP2PPP/RNBQK1NR b KQkq -","type":"frequenza","uci":"e7e5"} [7] {"level":3,"percent":45.03767689762911,"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"d4d5"} [8] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"d4d5"}

## Posizione 38: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5

- FEN: `r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.27: c3 Nf6 d4 exd4 e5 d5 Bb5 Ne4 cxd4 Bb6
  - +0.20: O-O Nf6 d3 O-O c3 d6 h3 a5 Re1 h6
  - +0.20: h3 Nf6 d3 h6 Nc3 a6 a4 d6 Be3 O-O
  - +0.20: d3 Nf6 c3 d6 O-O O-O h3 h6 Re1 a5
  - +0.18: Nc3 Nf6 d3 h6 O-O O-O h3 a6 a4 d6
- Fascia: 586666 partite; vince il Bianco 49.0%, patta 5.3%, vince il Nero 45.7%
- Mosse più giocate: c3 38.9%, O-O 23.4%, d3 14.1%, b4 8.8%, Nc3 8.3%
- La tua mossa: **c3** (regola: identita)
  - Base (mossa): Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in c3 tiene d'occhio la casa d4 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Il pedone in c3 controlla la casa b4: se l'alfiere in c5 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Italiana Classica» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:e1g1]], che però è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:c2c3]] compare nel 13,1% delle partite tra giocatori sotto i 1000 [[f:8]]. La risposta più giocata del Nero tra giocatori sotto i 1000, [[l:Q:g8f6]], compare nel 64,7% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c5","da":"c3","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"openingId":"cc80bf0807","pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [7] {"a":"c2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":1,"percent":13.114364714910412,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"c2c3"} [9] {"level":1,"percent":64.73596442468038,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [10] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 39: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.10: d3 Bc5 O-O O-O Nc3 h6 h3 d6 Na4 Bb6
  - 0.00: d4 exd4 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6
  - 0.00: Qe2 Bc5 d3 O-O O-O Na5 Nxe5 d5 exd5 Re8
  - 0.00: Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5
  - 0.00: Nc3 Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4 Bd6 O-O O-O
- Fascia: 539667 partite; vince il Bianco 48.2%, patta 5.0%, vince il Nero 46.7%
- Mosse più giocate: d3 38.4%, Ng5 26.3%, Nc3 11.7%, O-O 11.1%, d4 9.9%
- La tua mossa: **d3** (regola: identita)
  - Base (mossa): Il Bianco, con il pedone in d3, difende il pedone in e4 attaccato dal cavallo in f6 [[f:1]]. Lasciando d2, apre la strada all'alfiere in c1 [[f:2]].
  - Approfondita: Una mossa tranquilla e utile: il pedone in e4 era attaccato dal cavallo in f6, e ora è difeso [[f:1]]. La casa d2 si libera, con più spazio per l'alfiere in c1 [[f:2]]. La tua risposta è [[l:Q:f8c5]], che porta fuori l'alfiere [[f:4]]. La posizione ha un nome lungo, «Italian Game: Two Knights Defense, Modern Bishop's Opening» [[f:3]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"openingId":"ce9e077303","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"}

## Posizione 40: 1. e4 e5 2. Nf3 Nc6 3. Bc4 h6

- FEN: `r1bqkbnr/pppp1pp1/2n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.56: d4 exd4 Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 O-O Bxc3
  - +0.39: O-O Nf6 d4 exd4 e5 d5 Bb5 Nd7 Re1 Be7
  - +0.22: c3 Nf6 d3 Bc5 b4 Bb6 a4 a6 O-O d6
  - +0.21: d3 Nf6 c3 Bc5 b4 Bb6 a4 a6 O-O O-O
  - +0.14: a4 Nf6 d3 a5 Nc3 Bb4 O-O Bxc3 bxc3 O-O
- Fascia: 139469 partite; vince il Bianco 53.6%, patta 5.2%, vince il Nero 41.1%
- Mosse più giocate: d4 27.7%, O-O 23.1%, c3 22.2%, Nc3 11.7%, d3 11.1%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Il pedone in d4 controlla la casa c5: se l'alfiere in f8 si mette lì, può essere preso [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:e1g1]], resta poco indietro [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:d2d4]] si vede nel 21,1% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:e5d4]], compare nel 57,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"e1g1","distacco":"piccolo","pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":21.113120430934977,"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d4"} [8] {"level":2,"percent":57.26284764757966,"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [9] {"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 41: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Be7

- FEN: `r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.39: d4 exd4 O-O Nf6 Nxd4 d6 Nc3 O-O h3 Nxd4
  - +0.36: O-O Nf6 d4 exd4 Nxd4 d6 Nc3 O-O h3 Nxd4
  - +0.24: d3 Nf6 O-O O-O Re1 d6 a4 Na5 Ba2 c5
- Fascia: 99192 partite; vince il Bianco 48.4%, patta 6.4%, vince il Nero 45.2%
- Mosse più giocate: d4 27.5%, O-O 24.8%, c3 21.2%, d3 12.0%, Nc3 11.5%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d4 sfida il pedone avversario in e5, al centro [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Il pedone in d4 controlla la casa c5: se l'alfiere in e7 si mette lì, può essere preso [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e1g1]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d2d4]] compare nel 27,5% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e5d4]], compare nel 65,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"e7","da":"d4","pezzo":"b"},"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"e1g1","distacco":"minimo","pos":"r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":27.474997983708366,"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"level":4,"percent":65.18217139505902,"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [9] {"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 42: 1. e4 e5 2. Nf3 Nc6 3. Bc4 f5

- FEN: `r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +1.20: d4 exd4 e5 d5 exd6 Qxd6 O-O Be7 c3 Be6
  - +0.89: d3 Nf6 O-O Bc5 Nc3 d6 Ng5 Qe7 Nd5 Nxd5
  - 0.00: exf5 e4 Nd4 Nf6 Nxc6 bxc6 d3 d5 Bb3 Bxf5
  - 0.00: Bxg8 Rxg8 d4 exd4 Nxd4 d5 exd5 Qxd5 Qh5+ g6
  - -1.54: b4 fxe4 b5 exf3 Qxf3 Nf6 bxc6 bxc6 Qg3 d5
- Fascia: 75420 partite; vince il Bianco 47.0%, patta 4.0%, vince il Nero 49.0%
- Mosse più giocate: d3 40.9%, exf5 24.2%, d4 22.2%, Nc3 5.4%, Bxg8 4.4%
- La tua mossa: **d4** (regola: punizione)
  - Base (mossa): Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Il pedone in d4 controlla la casa c5: se l'alfiere in f8 si mette lì, può essere preso [[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d2d3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:d2d4]] si vede nel 22,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:f5e4]], che compare nel 59,6% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e5d4]] [[f:9]], che prende il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"d2d3","distacco":"piccolo","pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":22.24476266242376,"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d4"} [8] {"level":4,"percent":59.63951228132179,"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f5e4"} [9] {"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"} [10] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5d4"}

## Posizione 43: 1. e4 e5 2. Nf3 Nc6 3. Bc4 d6

- FEN: `r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.36: d4 exd4 Nxd4 Be7 O-O Nf6 Nc3 O-O a4 Re8
  - +0.33: O-O Be7 d4 exd4 Nxd4 Nf6 Nc3 O-O a4 Re8
  - +0.30: Nc3 Na5 Bb5+ c6 Bd3 Be6 O-O Be7 Ne2 Nf6
  - +0.30: a4 Nf6 d3 Be6 Nc3 Nb4 O-O Bxc4 dxc4 a5
  - +0.28: c3 f5 d3 f4 h4 Qf6 b4 Be7 a4 Nh6
- Fascia: 85969 partite; vince il Bianco 51.2%, patta 5.6%, vince il Nero 43.1%
- Mosse più giocate: d4 24.4%, c3 18.7%, O-O 15.5%, h3 15.2%, d3 12.9%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:e1g1]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d2d4]] si vede nel 20,1% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e5d4]], compare nel 33,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [5] {"a":"d2d4","b":"e1g1","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":20.101238677663282,"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d4"} [7] {"level":3,"percent":33.74926400652203,"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [8] {"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 44: 1. e4 e5 2. Nf3 d6 3. d4 exd4

- FEN: `rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.45: Nxd4 Nf6 Nc3 Be7 g3 O-O Bg2 a5 O-O a4
  - +0.35: Qxd4 Nf6 Nc3 Nc6 Bb5 Be7 Bf4 O-O Qd2 Nh5
  - +0.28: Bc4 Nf6 Nxd4 Be7 Nc3 O-O O-O c6 a4 d5
- Fascia: 181012 partite; vince il Bianco 53.1%, patta 5.8%, vince il Nero 41.0%
- Mosse più giocate: Nxd4 75.7%, Qxd4 10.6%, Bc4 8.3%, c3 4.5%, Ng5 0.6%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d1d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:f3d4]] compare nel 65,7% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:g8f6]], compare nel 32,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"openingId":"a6cb63d468","pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [6] {"a":"f3d4","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":65.66757673752849,"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"level":2,"percent":32.16692900674012,"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 45: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6

- FEN: `rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.30: Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2 Nd7
  - +0.13: Nd3 Nxe4 Qe2 Qe7 Nf4 Nc6 Nd5 Nd4 Nxe7 Nxe2
  - +0.06: Nc4 Nxe4 Qe2 Qe7 Ne3 Be6 d4 g6 Nd2 Nf6
- Fascia: 73225 partite; vince il Bianco 48.5%, patta 7.7%, vince il Nero 43.8%
- Mosse più giocate: Nf3 88.4%, Nxf7 5.2%, Nc4 4.6%, Nd3 1.5%, Bb5+ 0.1%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in d6: in f3 è al sicuro, e da lì controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Difesa Russa» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in d6: in f3 è al sicuro, e da lì controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Difesa Russa» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:e5d3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e5f3]] compare nell'88,4% delle partite [[f:7]]. Aspettati [[l:Q:f6e4]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 98,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f3","attaccante":"d6","con":"p","da":"e5","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e5f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e5f3"} [3] {"openingId":"da59e4bcfa","pos":"rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e5f3"} [6] {"a":"e5f3","b":"e5d3","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":88.3892113349266,"pos":"rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e5f3"} [8] {"level":4,"percent":98.32006800092728,"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [9] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f6e4"}

## Posizione 46: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.47: Nxc6 bxc6 Nc3 Rb8 Be2 Bb4 a3 Bxc3 dxc3 Qe7
  - +0.70: d4 Qe7 Nc3 Nxe5 dxe5 Qxe5 f4 Qe6 Qd4 b6
  - +0.06: Nf3 Nxe4 Nc3 Nxc3 dxc3 Bc5 b4 Be7 Bd3 O-O
  - 0.00: Ng4 Nxg4 Qxg4 d5 Qf3 Bd6 Nc3 Nb4 Bb5+ Bd7
  - -0.11: f4 Nxe5 fxe5 Nxe4 Qf3 Ng5 Qg3 Ne6 d4 Nxd4
- Fascia: 56654 partite; vince il Bianco 49.4%, patta 4.2%, vince il Nero 46.4%
- Mosse più giocate: Nxc6 84.9%, Nf3 7.4%, d4 5.3%, Nxf7 1.6%, Nc4 0.4%
- La tua mossa: **Nxc6** (regola: punizione)
  - Base (mossa): Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:2]].
  - Approfondita: Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d2d4]], che resta più indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e5c6]] compare nell'82,9% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:d7c6]], compare nel 98,9% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e5c6"} [2] {"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e5c6"} [4] {"a":"e5c6","b":"d2d4","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":82.91657129777981,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e5c6"} [6] {"level":3,"percent":98.93269635694611,"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7c6"} [7] {"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7c6"}

## Posizione 47: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6

- FEN: `r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.39: Bxc6 dxc6 O-O Bg7 d3 Nf6 h3 O-O Nc3 Ne8
  - +0.32: O-O Bg7 Bxc6 dxc6 d3 Nf6 h3 O-O Nc3 b6
  - +0.20: d3 Bg7 O-O Nf6 Bxc6 bxc6 Re1 O-O e5 Nd5
- Fascia: 41159 partite; vince il Bianco 49.5%, patta 6.6%, vince il Nero 43.8%
- Mosse più giocate: Bxc6 38.8%, O-O 37.2%, c3 12.0%, d4 4.6%, Nc3 3.8%
- La tua mossa: **Bxc6** (regola: migliore)
  - Base (mossa): Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e1g1]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b5c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 44,6% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b7c6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 78,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d7c6]] [[f:8]], che prende l'alfiere in c6 senza che si possa riprendere [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"b","da":"c6","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [3] {"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"} [5] {"a":"b5c6","b":"e1g1","distacco":"minimo","pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":44.60433343505716,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [7] {"level":3,"percent":78.10822191809665,"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"} [9] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"}

## Posizione 48: 1. e4 c5 2. Nf3 Nc6 3. Bb5 e6

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.31: O-O Nge7 Re1 Ng6 c3 Be7 d4 cxd4 cxd4 d5
  - +0.28: Bxc6 bxc6 b3 f6 O-O d6 c3 Ne7 Qc2 d5
  - +0.13: c3 d5 exd5 Qxd5 O-O Bd7 d3 Nf6 Re1 a6
- Fascia: 30756 partite; vince il Bianco 50.3%, patta 5.9%, vince il Nero 43.7%
- Mosse più giocate: Bxc6 41.1%, O-O 37.3%, c3 8.0%, d4 4.9%, Nc3 4.0%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b5c6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:e1g1]] compare nel 25% delle partite tra giocatori da 1400 a 1799 [[f:5]]. Aspettati [[l:Q:g8e7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 31,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"b5c6","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":24.9915313859864,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"e1g1"} [6] {"level":3,"percent":31.61135462325193,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8e7"} [7] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8e7"}

## Posizione 49: 1. e4 c5 2. Nf3 Nc6 3. Bb5 d6

- FEN: `r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.37: O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4 Nxd4 Rc8
  - +0.23: d4 cxd4 Nxd4 Bd7 Nc3 Rc8 Be3 Nf6 Be2 g6
  - +0.17: Bxc6+ bxc6 O-O e5 c3 Nf6 Re1 Be7 d4 cxd4
  - +0.16: Qe2 e5 c3 Ne7 d4 exd4 cxd4 a6 Bxc6+ Nxc6
  - +0.13: c3 Nf6 Qe2 Bg4 d4 cxd4 cxd4 d5 exd5 Nxd5
- Fascia: 40295 partite; vince il Bianco 51.3%, patta 6.5%, vince il Nero 42.2%
- Mosse più giocate: O-O 35.9%, Bxc6+ 31.4%, d4 16.1%, c3 6.1%, Nc3 3.3%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1400 a 1799 [[l:P:e1g1]] si vede nel 21,9% delle partite [[f:5]]. Aspettati [[l:Q:c8d7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 37,4% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d2d4","distacco":"minimo","pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":21.884715025906736,"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"e1g1"} [6] {"level":3,"percent":37.390188530253674,"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c8d7"} [7] {"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c8d7"}

## Posizione 50: 1. e4 c5 2. Nf3 Nc6 3. Bb5 a6

- FEN: `r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.62: Bxc6 bxc6 O-O e6 e5 Ne7 d3 Nf5 Nc3 Be7
  - 0.00: Be2 Nf6 Nc3 e5 d3 Be7 O-O d6 Nd5 O-O
  - -0.28: Bd3 g6 c3 e5 Bc2 Bg7 d3 Nge7 a3 d5
- Fascia: 20929 partite; vince il Bianco 53.3%, patta 5.9%, vince il Nero 40.8%
- Mosse più giocate: Bxc6 93.9%, Ba4 2.0%, Be2 1.8%, Bc4 1.8%, Bd3 0.3%
- La tua mossa: **Bxc6** (regola: migliore)
  - Base (mossa): Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b5e2]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:b5c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'87% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:b7c6]], che compare nel 76% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d7c6]] [[f:8]], che prende l'alfiere in c6 senza che si possa riprendere [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"b","da":"c6","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [3] {"pos":"r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"} [5] {"a":"b5c6","b":"b5e2","distacco":"sensibile","pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":86.97349201408012,"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [7] {"level":3,"percent":76.01894690460453,"pos":"r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"pos":"r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"} [9] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"}

## Posizione 51: 1. e4 c5 2. Nf3 Nc6 3. Bb5 Nd4

- FEN: `r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.56: Nxd4 cxd4 c3 Nf6 e5 Nd5 O-O Nc7 a4 a6
  - +0.22: Be2 e6 O-O Bd6 Nxd4 cxd4 d3 Ne7 c3 Nc6
  - +0.19: Bd3 g6 c3 Nxf3+ Qxf3 Bg7 Bc4 e6 d4 cxd4
- Fascia: 17413 partite; vince il Bianco 49.8%, patta 5.3%, vince il Nero 44.9%
- Mosse più giocate: Nxd4 89.0%, Bc4 5.3%, Nc3 2.4%, Ba4 0.7%, a4 0.6%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Il Bianco prende in d4 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo difende l'alfiere in b5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo difende l'alfiere in b5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:b5e2]], resta poco indietro [[f:5]][[f:6]]. [[l:P:f3d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'89% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c5d4]], compare nel 99,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"difende","params":{"attaccante":"","casa":"b5","chi":"","con":"n","da":"d4","pezzo":"b","stato":"scoperto"},"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3d4"} [4] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3NP3/8/PPPP1PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3d4"} [6] {"a":"f3d4","b":"b5e2","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":89.00821225521163,"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"level":4,"percent":99.90321331784746,"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3NP3/8/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3NP3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 52: 1. e4 c5 2. Nf3 Nc6 3. Bb5 Nf6

- FEN: `r1bqkb1r/pp1ppppp/2n2n2/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.39: Bxc6 dxc6 d3 Qc7 e5 Nd5 c4 Nb4 a3 Na6
  - +0.35: Nc3 Qc7 O-O Nd4 Re1 a6 Bf1 e5 Nd5 Nxd5
  - +0.28: e5 Nd5 Nc3 Nc7 Bxc6 dxc6 Ne4 Ne6 d3 g6
  - 0.00: Qe2 e5 O-O Bd6 d3 O-O Bc4 h6 Nc3 Bc7
  - -0.05: d3 Qa5+ Nc3 Nd4 Ba4 b5 Bb3 Nxb3 cxb3 e6
- Fascia: 8693 partite; vince il Bianco 49.1%, patta 6.2%, vince il Nero 44.6%
- Mosse più giocate: Bxc6 34.5%, Nc3 21.1%, e5 21.1%, d3 17.8%, O-O 2.9%
- La tua mossa: **Bxc6** (regola: migliore)
  - Base (mossa): Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b1c3]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b5c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 34,5% delle partite [[f:6]]. Aspettati [[l:Q:d7c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 56,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r1bqkb1r/pp1ppppp/2n2n2/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pp1ppppp/2n2n2/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [3] {"pos":"r1bqkb1r/pp1ppppp/2B2n2/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp1ppppp/2n2n2/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"} [5] {"a":"b5c6","b":"b1c3","distacco":"minimo","pos":"r1bqkb1r/pp1ppppp/2n2n2/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":34.52202921891177,"pos":"r1bqkb1r/pp1ppppp/2n2n2/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [7] {"level":4,"percent":56.233333333333334,"pos":"r1bqkb1r/pp1ppppp/2B2n2/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7c6"} [8] {"pos":"r1bqkb1r/pp1ppppp/2B2n2/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"}

## Posizione 53: 1. e4 c5 2. Nf3 Nc6 3. Bb5 Qc7

- FEN: `r1b1kbnr/ppqppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.67: O-O e5 Re1 a6 Bf1 d6 Nc3 Nce7 a3 g6
  - +0.42: d3 e6 O-O d6 Bxc6+ Qxc6 c4 Nf6 Nc3 Be7
  - +0.32: Qe2 e5 Nc3 Nf6 Bc4 d6 d3 a6 Nd5 Nxd5
  - +0.31: Nc3 e6 O-O Nge7 Re1 a6 Bf1 Ng6 Nd5 exd5
  - +0.28: Ba4 Nf6 d3 g6 O-O Bg7 c4 d6 h3 Nd7
- Fascia: 8219 partite; vince il Bianco 51.5%, patta 5.7%, vince il Nero 42.9%
- Mosse più giocate: O-O 47.7%, Nc3 18.1%, Bxc6 16.9%, c3 7.9%, d4 3.4%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi la preferisce alla mossa [[l:P:d2d3]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nel 47,7% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:a7a6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 33,4% delle partite [[f:6]]. L'analisi risponde con [[l:Q:e7e5]] [[f:7]], che occupa la casa e5 al centro [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1b1kbnr/ppqppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1b1kbnr/ppqppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1b1kbnr/ppqppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d2d3","distacco":"piccolo","pos":"r1b1kbnr/ppqppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":47.67003285071176,"pos":"r1b1kbnr/ppqppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":33.42696629213483,"pos":"r1b1kbnr/ppqppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"pos":"r1b1kbnr/ppqppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e7e5"} [8] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"r1b1kbnr/ppqppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e7e5"}

## Posizione 54: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.14: d4 cxd4 Nxd4 a6 Be3 e5 Nb3 Be7 f3 Be6
  - +0.02: Be2 e5 Bc4 Be7 d3 O-O Bg5 Ne8 Bxe7 Qxe7
  - 0.00: a3 a6 d4 cxd4 Nxd4 e5 Nb3 Be6 Be3 Be7
  - 0.00: Bc4 a6 d4 cxd4 Nxd4 e6 a4 Be7 Be3 O-O
  - 0.00: Bb5+ Bd7 a4 a6 Be2 Nc6 d4 cxd4 Nxd4 g6
- Fascia: 31704 partite; vince il Bianco 43.7%, patta 6.0%, vince il Nero 50.2%
- Mosse più giocate: d4 42.7%, Bc4 22.8%, Bb5+ 10.5%, d3 7.9%, e5 4.4%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:d2d4]] si vede nel 24% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:c5d4]], compare nel 73,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"f1e2","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":23.977866584691053,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [8] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 55: 1. e4 c5 2. Nf3 d6 3. Nc3 Nc6

- FEN: `r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.41: d4 cxd4 Nxd4 Nf6 Bg5 Bd7 Nxc6 bxc6 Bc4 h6
  - +0.19: Bc4 e5 d3 Be7 Nd2 Nf6 Nf1 Bg4 Qd2 Nd7
  - +0.15: h3 Nf6 d4 cxd4 Nxd4 e5 Nxc6 bxc6 Bd3 Be7
- Fascia: 36903 partite; vince il Bianco 47.3%, patta 6.2%, vince il Nero 46.5%
- Mosse più giocate: d4 39.1%, Bb5 23.6%, Bc4 18.0%, h3 5.0%, d3 4.9%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f1c4]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:d2d4]] si vede nel 27,8% delle partite [[f:7]]. Aspettati [[l:Q:c5d4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'89,7% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bqkbnr/pp2pppp/2np4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"f1c4","distacco":"piccolo","pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":27.840777315283866,"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [8] {"level":3,"percent":89.73223787833639,"pos":"r1bqkbnr/pp2pppp/2np4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"r1bqkbnr/pp2pppp/2np4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 56: 1. e4 c5 2. Nf3 d6 3. Nc3 a6

- FEN: `rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.31: d4 cxd4 Nxd4 Nf6 Be3 e5 Nb3 Be6 h3 Nbd7
  - +0.12: h3 e5 Bc4 b5 Bd5 Ra7 a3 Nf6 d3 Be7
  - +0.12: g3 e5 d3 Nc6 Nd5 g6 h4 h6 Nd2 Nce7
  - +0.10: a4 Bg4 Be2 Nc6 h3 Bxf3 Bxf3 g6 O-O Bg7
- Fascia: 8239 partite; vince il Bianco 45.2%, patta 6.4%, vince il Nero 48.3%
- Mosse più giocate: d4 51.0%, a4 12.6%, Bc4 10.3%, a3 7.3%, Be2 5.4%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:h2h3]], resta poco indietro [[f:5]][[f:6]]. [[l:P:d2d4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 40,5% delle partite [[f:7]]. Aspettati [[l:Q:c5d4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 92,2% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"h2h3","distacco":"piccolo","pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":40.53495580300769,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"level":3,"percent":92.15495695640101,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 57: 1. e4 c5 2. Nf3 d6 3. Nc3 e6

- FEN: `rnbqkbnr/pp3ppp/3pp3/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.63: d4 cxd4 Nxd4 a6 g4 Ne7 h4 b5 a3 Nec6
  - +0.49: h4 Nf6 d4 cxd4 Nxd4 Be7 Qe2 Nc6 Be3 Nxd4
  - +0.38: h3 a6 d4 cxd4 Nxd4 Nf6 g4 d5 exd5 Nxd5
- Fascia: 6925 partite; vince il Bianco 47.0%, patta 5.8%, vince il Nero 47.3%
- Mosse più giocate: d4 54.7%, Bb5+ 15.7%, Bc4 11.3%, d3 5.0%, Be2 4.0%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:h2h4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:d2d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 54,7% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c5d4]], compare nel 93,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp3ppp/3pp3/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp3ppp/3pp3/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp3ppp/3pp3/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkbnr/pp3ppp/3pp3/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp3ppp/3pp3/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"h2h4","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/3pp3/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":54.70036101083032,"pos":"rnbqkbnr/pp3ppp/3pp3/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"level":4,"percent":93.32484076433121,"pos":"rnbqkbnr/pp3ppp/3pp3/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkbnr/pp3ppp/3pp3/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 58: 1. e4 c5 2. Nf3 e6 3. d4 cxd4

- FEN: `rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.29: Nxd4 Nc6 Nc3 a6 Nxc6 bxc6 Bd3 d5 O-O Nf6
  - +0.07: Be2 Bb4+ Bd2 Bc5 c3 dxc3 Nxc3 Nc6 O-O d5
  - 0.00: Qxd4 Nc6 Qd1 Bc5 Bd3 Nf6 O-O d6 h3 O-O
- Fascia: 258599 partite; vince il Bianco 45.8%, patta 5.9%, vince il Nero 48.3%
- Mosse più giocate: Nxd4 92.7%, c3 3.9%, Qxd4 2.6%, Bc4 0.5%, Bd3 0.1%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:f1e2]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f3d4]] compare nell'86% delle partite [[f:6]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 35,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"f1e2","distacco":"piccolo","pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":86.04682303140252,"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":3,"percent":35.29817925278816,"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 59: 1. e4 c5 2. Nf3 g6 3. d4 cxd4

- FEN: `rnbqkbnr/pp1ppp1p/6p1/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.47: Nxd4 Nc6 c4 d6 Be2 Nxd4 Qxd4 Nf6 Nc3 Bg7
  - +0.32: Qxd4 Nf6 Nc3 Nc6 Qa4 d6 e5 dxe5 Nxe5 Qd4
  - +0.03: Be2 Bg7 Nxd4 Nf6 Nc3 Nc6 Nb3 d6 Be3 O-O
  - 0.00: Bc4 Nc6 c3 dxc3 Nxc3 Bg7 e5 Nh6 O-O O-O
  - 0.00: c3 dxc3 Nxc3 Nc6 Bc4 Bg7 e5 Nh6 O-O O-O
- Fascia: 72066 partite; vince il Bianco 45.5%, patta 6.2%, vince il Nero 48.2%
- Mosse più giocate: Nxd4 77.2%, Qxd4 18.5%, c3 2.9%, Bc4 1.2%, e5 0.0%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d1d4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f3d4]] compare nel 77,2% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f8g7]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 66,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b8c6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/pp1ppp1p/6p1/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":77.23753226209308,"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":4,"percent":66.79287742672929,"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [8] {"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [9] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"}

## Posizione 60: 1. e4 e6 2. d4 d5 3. Nc3 Nf6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.32: e5 Nfd7 f4 c5 Nf3 Nc6 Be3 a6 Ne2 Be7
  - +0.19: Bg5 dxe4 Nxe4 Nbd7 Nf3 h6 Bxf6 Nxf6 Bd3 Nxe4
  - 0.00: Qd3 c5 exd5 exd5 Bg5 cxd4 Qxd4 Be7 Bb5+ Nc6
  - 0.00: exd5 exd5 h3 Bd6 Bd3 O-O Nf3 Re8+ Ne2 c5
  - 0.00: Bd3 c5 Nf3 c4 e5 cxd3 exf6 dxc2 Qxc2 gxf6
- Fascia: 127649 partite; vince il Bianco 47.7%, patta 5.8%, vince il Nero 46.5%
- Mosse più giocate: e5 54.7%, Bg5 29.8%, exd5 5.9%, Bd3 5.2%, f3 1.9%
- La tua mossa: **e5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in e5 mette sotto tiro il cavallo in f6, che vale più del pedone [[f:1]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Classical Variation, Steinitz Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con questa mossa il pedone in e5 mette sotto tiro il cavallo in f6, che vale più del pedone [[f:1]]. Ora l'alfiere in f8 non ha più libera la casa d6, controllata dal pedone in e5 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Classical Variation, Steinitz Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1g5]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e4e5]] compare nel 54,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:f6d7]], compare nel 51,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"controlla-casa","params":{"casa":"d6","chi":"f8","da":"e5","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"openingId":"22f762ec32","pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"} [6] {"a":"e4e5","b":"c1g5","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":54.90922844175492,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"level":2,"percent":51.24592721765867,"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d7"} [9] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d7"}

## Posizione 61: 1. e4 e6 2. d4 d5 3. Nc3 dxe4

- FEN: `rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.36: Nxe4 Nd7 c3 Ngf6 Bd3 Nxe4 Bxe4 Nf6 Bc2 Bd7
  - -0.47: a3 Nf6 Bg5 Be7 Nge2 Nbd7 Ng3 Nb6 Qd2 h6
  - -0.67: h4 Nc6 Nge2 f5 Bg5 Nf6 f3 exf3 gxf3 Bd6
- Fascia: 74314 partite; vince il Bianco 51.0%, patta 6.9%, vince il Nero 42.1%
- Mosse più giocate: Nxe4 87.0%, f3 11.7%, Bc4 0.3%, Be3 0.3%, Bf4 0.3%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:a2a3]], che resta più indietro [[f:3]][[f:4]]. [[l:P:c3e4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 79,8% delle partite [[f:5]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:g8f6]]: la trovi nel 38,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b8d7]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3e4"} [2] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3e4"} [4] {"a":"c3e4","b":"a2a3","distacco":"sensibile","pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":79.7525741509144,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [6] {"level":3,"percent":38.9200466011,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8d7"} [8] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 62: 1. e4 e6 2. d4 d5 3. Nc3 Bb4

- FEN: `rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.40: e5 c5 a3 Ba5 Qg4 Ne7 dxc5 Bxc3+ bxc3 O-O
  - +0.15: exd5 exd5 Bd3 Nf6 a3 Bxc3+ bxc3 O-O Ne2 Re8
  - +0.08: Ne2 dxe4 a3 Bxc3+ Nxc3 Nc6 d5 exd5 Qxd5 Be6
  - 0.00: a3 Bxc3+ bxc3 dxe4 Qg4 Nf6 Qxg7 Rg8 Qh6 Bd7
  - 0.00: Qd3 dxe4 Qxe4 Nf6 Qh4 b6 Nf3 Bb7 Bd2 Nbd7
- Fascia: 67585 partite; vince il Bianco 50.5%, patta 5.7%, vince il Nero 43.8%
- Mosse più giocate: e5 48.3%, exd5 18.0%, Bd3 12.8%, a3 5.5%, Bd2 4.8%
- La tua mossa: **e5** (regola: migliore)
  - Base (mossa): Il pedone era sotto il tiro del pedone in d5: in e5 si mette al sicuro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone era sotto il tiro del pedone in d5: in e5 si mette al sicuro [[f:1]]. Il pedone in e5 controlla la casa d6: se l'alfiere in b4 si mette lì, può essere preso [[f:2]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:e4d5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:e4e5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 30,8% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c7c5]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 49,6% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g8e7]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"d5","con":"p","da":"e4","pezzo":"p"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"controlla-casa","params":{"casa":"d6","chi":"b4","da":"e5","pezzo":"b"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"openingId":"1a4a943f78","pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"} [6] {"a":"e4e5","b":"e4d5","distacco":"piccolo","pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":30.77819162796401,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"level":3,"percent":49.60411910428911,"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8e7"} [10] {"kind":"sviluppa","params":{"a":"e7","da":"g8","pezzo":"n"},"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8e7"}

## Posizione 63: 1. e4 e6 2. d4 d5 3. Nc3 c5

- FEN: `rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.21: exd5 exd5 Bb5+ Nc6 dxc5 Nf6 Be3 Be7 h3 O-O
  - +1.20: Bb5+ Nc6 exd5 exd5 dxc5 Nf6 Be3 Be7 h3 O-O
  - +0.63: Nf3 cxd4 Bg5 Be7 Bxe7 Qxe7 Nxd4 Nc6 exd5 exd5+
  - +0.42: Nge2 Nf6 exd5 exd5 Bg5 Nc6 Bxf6 gxf6 g3 Bg4
- Fascia: 24310 partite; vince il Bianco 56.6%, patta 5.2%, vince il Nero 38.2%
- Mosse più giocate: exd5 47.5%, Nf3 18.3%, dxc5 14.0%, Bb5+ 7.0%, Be3 6.7%
- La tua mossa: **exd5** (regola: punizione)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1b5]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e4d5]] compare nel 29,2% delle partite [[f:5]]. Aspettati [[l:Q:e6d5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'87,2% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4d5"} [2] {"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4d5"} [4] {"a":"e4d5","b":"f1b5","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":29.22295594313943,"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [6] {"level":3,"percent":87.15971743625086,"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [7] {"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e6d5"}

## Posizione 64: 1. e4 c6 2. d4 d5 3. Nd2 dxe4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.31: Nxe4 Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O Ne2 Re8
  - -0.20: c3 Nf6 Ne2 Bf5 Ng3 e6 Qe2 Qd5 Qe3 c5
  - -0.26: Ne2 Nf6 c3 Bf5 Ng3 e6 Qe2 Qd5 Qe3 c5
- Fascia: 53059 partite; vince il Bianco 50.4%, patta 6.7%, vince il Nero 42.9%
- Mosse più giocate: Nxe4 99.8%, f3 0.1%, Bc4 0.0%, Ne2 0.0%, c3 0.0%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Caro-Kann Defense: Main Line» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c2c3]], la differenza è sensibile [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d2e4]] compare nel 99,7% delle partite [[f:7]]. Aspettati [[l:Q:c8f5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 50% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d2e4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d2e4"} [3] {"openingId":"375645c3b2","pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d2e4"} [6] {"a":"d2e4","b":"c2c3","distacco":"sensibile","pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":99.70931992975231,"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d2e4"} [8] {"level":3,"percent":49.97327412524156,"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [9] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c8f5"}

## Posizione 65: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5

- FEN: `rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.57: Nf3 c6 d4 Bf5 Ne5 Nf6 Bc4 e6 g4 Bg6
  - +0.54: d4 Nf6 Nf3 Bf5 Ne5 c6 Bc4 e6 g4 Bg6
  - +0.40: Bc4 Nf6 Nf3 Bf5 d4 e6 Bd2 Bb4 a3 Bxc3
  - +0.34: a3 c6 d4 Nf6 Bd3 Bg4 Nf3 Bh5 O-O e6
  - +0.26: g3 Nf6 Nf3 e5 Bg2 Bb4 O-O O-O d3 Bxc3
- Fascia: 238569 partite; vince il Bianco 47.9%, patta 5.8%, vince il Nero 46.3%
- Mosse più giocate: d4 42.3%, Nf3 29.3%, Bc4 12.3%, b4 6.1%, d3 3.9%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:g1f3]] compare nel 41,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:g8f6]], compare nel 37,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"d2d4","distacco":"minimo","pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":41.181709443587785,"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":2,"percent":37.18608899458864,"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 66: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qd8

- FEN: `rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.58: d4 e6 Nf3 Be7 Bd3 Nf6 Bg5 Nc6 a3 Nd5
  - +0.57: Nf3 e6 d4 Be7 Bd3 Nf6 Bg5 Nc6 a3 Nd5
  - +0.26: a4 a6 d4 Nf6 Nf3 Nc6 h3 Nb4 Bc4 Bf5
- Fascia: 170299 partite; vince il Bianco 50.3%, patta 6.9%, vince il Nero 42.9%
- Mosse più giocate: d4 43.6%, Nf3 34.1%, Bc4 15.3%, h3 1.6%, d3 1.3%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:d2d4]] compare nel 32,2% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 34% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e7e6]] [[f:9]], che controlla la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":32.21451034572834,"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"d2d4"} [8] {"level":3,"percent":34.02647206657111,"pos":"rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 67: 1. e4 d5 2. exd5 Nf6 3. d4 Nxd5

- FEN: `rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.53: Nf3 Bf5 Bd3 Bxd3 Qxd3 c6 c4 Nf6 O-O e6
  - +0.49: c4 Nf6 Nf3 c5 Nc3 cxd4 Qxd4 Qxd4 Nxd4 a6
  - +0.47: Be2 Bf5 Nf3 e6 O-O Be7 c4 Nb4 Nc3 Nc2
  - +0.25: Bc4 e6 Nf3 Be7 O-O O-O Be2 c5 c4 Nf6
  - +0.21: Bd3 Nc6 Bb5 e5 Nf3 exd4 O-O Be7 Nxd4 Bd7
- Fascia: 58384 partite; vince il Bianco 51.1%, patta 6.0%, vince il Nero 42.9%
- Mosse più giocate: c4 48.3%, Nf3 36.2%, Bc4 5.8%, Nc3 3.0%, c3 2.1%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c2c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 47,3% delle partite [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:c8g4]]: la trovi nel 39,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c8f5]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":47.3015873015873,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":3,"percent":39.379096083633804,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8f5"} [9] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"}

## Posizione 68: 1. e4 d5 2. exd5 Nf6 3. d4 Bg4

- FEN: `rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.59: f3 Bd7 c4 c6 Nc3 cxd5 cxd5 e6 dxe6 Bxe6
  - +0.47: Bb5+ Nbd7 Be2 Bxe2 Qxe2 Nxd5 c4 N5f6 Nf3 e6
  - +0.36: Ne2 Qxd5 h3 Bxe2 Bxe2 Nc6 Bf3 Qd7 O-O O-O-O
- Fascia: 26452 partite; vince il Bianco 45.1%, patta 5.6%, vince il Nero 49.3%
- Mosse più giocate: Be2 40.5%, f3 31.1%, Nf3 22.0%, Bb5+ 3.2%, Qd3 1.3%
- La tua mossa: **f3** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in f3 attacca l'alfiere in g4, che vale più del pedone, e controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa il pedone in f3 attacca l'alfiere in g4, che vale più del pedone, e controlla la casa e4 al centro [[f:1]][[f:2]]. Il pedone in f3 controlla la casa e4: se il cavallo in f6 si mette lì, può essere preso [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1b5]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:f2f3]] compare nel 31,1% delle partite tra giocatori da 1800 a 2199 [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:g4f5]], che compare nel 95,6% delle partite [[f:8]]. L'analisi risponde con [[l:Q:g4d7]] [[f:9]], che mette al sicuro l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"f3","perche":"vale-di-piu","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f2f3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f3","pezzo":"p"},"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f2f3"} [3] {"kind":"controlla-casa","params":{"casa":"e4","chi":"f6","da":"f3","pezzo":"n"},"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"f2f3"} [4] {"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/5P2/PPP3PP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"f2f3"} [6] {"a":"f2f3","b":"f1b5","distacco":"minimo","pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":31.1280810524724,"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"f2f3"} [8] {"level":4,"percent":95.625227852716,"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/5P2/PPP3PP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g4f5"} [9] {"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/5P2/PPP3PP/RNBQKBNR b KQkq -","type":"migliore","uci":"g4d7"} [10] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"f3","con":"p","da":"g4","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/5P2/PPP3PP/RNBQKBNR b KQkq -","type":"effetto","uci":"g4d7"}

## Posizione 69: 1. e4 d6 2. d4 Nf6 3. Bd3 g6

- FEN: `rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.44: Nf3 Bg7 O-O Nc6 h3 O-O c3 e5 Re1 a5
  - +0.42: c3 Bg7 Nf3 Nbd7 O-O e5 h3 O-O Re1 a6
  - +0.40: h3 Bg7 Nf3 e5 c3 O-O O-O Nbd7 Re1 a6
  - +0.36: Nc3 Nc6 Be2 Bg7 f4 O-O Nf3 Bg4 d5 Nb8
  - +0.29: a4 Bg7 Nf3 e5 dxe5 dxe5 O-O Nc6 a5 O-O
- Fascia: 41536 partite; vince il Bianco 47.8%, patta 5.5%, vince il Nero 46.7%
- Mosse più giocate: Nf3 20.4%, f4 16.5%, c4 14.7%, Ne2 12.0%, c3 10.5%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Il cavallo in f3 difende il pedone in d4, che prima nessun pezzo proteggeva [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:c2c3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 20,4% delle partite [[f:8]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 92% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"kind":"difende","params":{"attaccante":"","casa":"d4","chi":"","con":"n","da":"f3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"c2c3","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":20.37750385208012,"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"level":4,"percent":92.00699516510647,"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [10] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8g7"}

## Posizione 70: 1. e4 d6 2. d4 Nf6 3. Bd3 e5

- FEN: `rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.33: d5 Nbd7 c4 Nc5 Nc3 Nxd3+ Qxd3 Be7 h3 O-O
  - +0.31: c3 Nbd7 Ne2 g6 Bg5 Bg7 a4 O-O O-O h6
  - +0.31: Nf3 exd4 Nxd4 g6 O-O Bg7 Bg5 O-O Nc3 h6
  - +0.30: Ne2 Nc6 d5 Nb4 h3 Nxd3+ Qxd3 Be7 Be3 O-O
  - +0.11: dxe5 dxe5 Nf3 Bc5 O-O Nc6 Nbd2 Qe7 Nc4 a5
- Fascia: 25125 partite; vince il Bianco 46.2%, patta 6.0%, vince il Nero 47.8%
- Mosse più giocate: d5 34.5%, c3 30.5%, dxe5 19.2%, Nf3 9.2%, Ne2 3.9%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Il pedone era sotto il tiro del pedone in e5: in d5 si mette al sicuro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone era sotto il tiro del pedone in e5: in d5 si mette al sicuro [[f:1]]. Ora il cavallo in b8 non ha più libera la casa c6, controllata dal pedone in d5 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c2c3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:d4d5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 45% delle partite [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:f8e7]]: la trovi nel 32,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b8d7]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d5","attaccante":"e5","con":"p","da":"d4","pezzo":"p"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4d5"} [2] {"kind":"controlla-casa","params":{"casa":"c6","chi":"b8","da":"d5","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","type":"effetto","uci":"d4d5"} [3] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/3Pp3/4P3/3B4/PPP2PPP/RNBQK1NR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","type":"migliore","uci":"d4d5"} [5] {"a":"d4d5","b":"c2c3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":45.03767689762911,"pos":"rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/3B4/PPP2PPP/RNBQK1NR w KQkq -","top":true,"type":"frequenza","uci":"d4d5"} [7] {"level":3,"percent":32.85152636447734,"pos":"rnbqkb1r/ppp2ppp/3p1n2/3Pp3/4P3/3B4/PPP2PPP/RNBQK1NR b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [8] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/3Pp3/4P3/3B4/PPP2PPP/RNBQK1NR b KQkq -","type":"migliore","uci":"b8d7"} [9] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/3Pp3/4P3/3B4/PPP2PPP/RNBQK1NR b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 71: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3

- FEN: `r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.09: Nf6 d3 O-O O-O d6 Re1 a5 h3 h6 Bb3
  - +0.35: d6 d4 exd4 cxd4 Bb6 O-O Nf6 d5 Ne5 Nxe5
  - +0.35: Bb6 d4 exd4 cxd4 d6 O-O Nf6 h3 Nxe4 Re1
  - +0.67: Qe7 b4 Bb6 a4 a6 O-O Nf6 d4 O-O d5
  - +0.68: Qf6 d4 exd4 e5 Qg6 cxd4 d5 Bd3 Qxg2 Rg1
- Fascia: 233767 partite; vince il Bianco 50.3%, patta 5.4%, vince il Nero 44.4%
- Mosse più giocate: Nf6 58.2%, d6 26.6%, h6 3.7%, Qf6 3.1%, Bb6 2.2%
- Avversario: **Nf6** (58.2%, 136021 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:4]]. Con questa mossa si arriva alla posizione chiamata «Italiana Classica» [[f:5]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]]. L'analisi la preferisce alla mossa [[l:P:d7d6]], anche se la differenza tra le due è piccola [[f:7]][[f:8]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 64,7% delle partite [[f:9]]. Aspettati soprattutto [[l:Q:d2d4]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 67,8% delle partite [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"} [5] {"openingId":"4514cc3a7d","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"nome"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [8] {"a":"g8f6","b":"d7d6","distacco":"piccolo","pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [9] {"level":1,"percent":64.73596442468038,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [10] {"level":1,"percent":67.79892030573521,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"}
- Avversario: **d6** (26.6%, 62132 partite, solida)
  - Base (mossa): Il pedone in e5, sotto il tiro del cavallo in f3, riceve la difesa del pedone in d6 [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in e5, sotto il tiro del cavallo in f3, riceve la difesa del pedone in d6 [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. La prima scelta dell'analisi è [[l:P:g8f6]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:d7d6]] si gioca nel 22,4% dei casi [[f:6]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 68,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"d7d6","distacco":"piccolo","pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":22.358085235656628,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d7d6"} [7] {"level":2,"percent":68.46924865688398,"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 72: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.09: Bc5 c3 d6 h3 O-O O-O a5 Re1 h6 Bb5
  - +0.17: a6 O-O Bc5 a4 O-O c3 d6 h3 Ba7 Re1
  - +0.24: h6 c3 Be7 O-O d6 a4 O-O Re1 Be6 Bxe6
  - +0.27: Be7 O-O d6 c3 h6 a4 O-O Re1 Be6 Bxe6
  - +0.36: d5 exd5 Nxd5 O-O Be7 Re1 f6 c3 Bg4 h3
- Fascia: 213162 partite; vince il Bianco 48.6%, patta 5.5%, vince il Nero 45.9%
- Mosse più giocate: Bc5 53.3%, Be7 17.0%, h6 15.6%, d5 7.5%, d6 4.0%
- Avversario: **Bc5** (53.3%, 113554 partite, solida)
  - Base (mossa): Il tuo alfiere esce in c5 e da lì controlla la casa d4 [[f:1]][[f:2]]. La strada tra il tuo re e la torre è libera: l'arrocco corto è più vicino [[f:3]].
  - Approfondita: Alfiere in c5, a guardare dritto verso il centro [[f:1]][[f:2]]. Con la stessa mossa ti avvicini all'arrocco corto [[f:3]]. Il nome della posizione è «Italian Game: Giuoco Pianissimo, Normal» [[f:4]]. L'analisi la mette appena davanti a [[l:P:a7a6]] [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8c5"} [4] {"openingId":"75fe97079a","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"} [6] {"a":"f8c5","b":"a7a6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"}
- Avversario: **Be7** (17.0%, 36147 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Questa mossa porta alla posizione chiamata «Italian Game: Two Knights Defense, Modern Bishop's Opening» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:f8c5]], e questa mossa resta poco indietro [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:f8e7]] si vede nel 17% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e1g1]], compare nel 30,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"openingId":"94f80de71e","pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"nome"} [4] {"pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"} [6] {"a":"f8c5","b":"f8e7","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":16.957525262476423,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"f8e7"} [8] {"level":4,"percent":30.904440928498666,"pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}
- Avversario: **h6** (15.6%, 33297 partite, solida)
  - Base (mossa): Il pedone in h6 controlla la casa g5: se l'alfiere in c1 si mette lì, può essere preso [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il pedone in h6 controlla la casa g5: se l'alfiere in c1 si mette lì, può essere preso [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. La prima scelta dell'analisi è [[l:P:f8c5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Tra giocatori da 1400 a 1799 [[l:P:h7h6]] si vede nel 18,7% delle partite [[f:5]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:b1c3]]: la trovi nel 27% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:c2c3]] [[f:7]], che controlla la casa d4 al centro [[f:8]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g5","chi":"c1","da":"h6","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"} [4] {"a":"f8c5","b":"h7h6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":3,"percent":18.701410835966982,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"h7h6"} [6] {"level":3,"percent":26.995558517649048,"pos":"r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [8] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"}
- Avversario: **d5** (7.5%, 15941 partite, solida)
  - Base (mossa): Il pedone in d5 attacca l'alfiere in c4, che vale più del pedone, e sfida il pedone avversario in e4, al centro [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d5 attacca l'alfiere in c4, che vale più del pedone, e sfida il pedone avversario in e4, al centro [[f:1]][[f:2]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. La prima scelta dell'analisi è [[l:P:f8c5]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. La mossa [[l:P:d7d5]] compare nel 18% delle partite tra giocatori da 1000 a 1399 [[f:7]]. Aspettati [[l:Q:e4d5]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nell'85,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c4","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"} [6] {"a":"f8c5","b":"d7d5","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":17.988764353858702,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d7d5"} [8] {"level":2,"percent":85.51935677818426,"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [9] {"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e4d5"}

## Posizione 73: 1. e4 e5 2. Nf3 Nc6 3. Bc4 h6 4. d4

- FEN: `r1bqkbnr/pppp1pp1/2n4p/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.64: exd4 Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 O-O O-O e5
  - +0.78: d6 dxe5 Bg4 exd6 Bxd6 h3 Bh5 Bb5 Ne7 Nc3
  - +1.29: Bd6 Nxe5 Bxe5 dxe5 Nxe5 Be2 Nf6 Nc3 O-O f4
  - +1.52: Qe7 Nc3 d6 h3 Bd7 Be3 Nf6 d5 Nb8 Nd2
  - +1.55: Qf6 Nc3 d6 O-O Bg4 Nd5 Qd8 c3 g6 Be3
- Fascia: 38745 partite; vince il Bianco 56.6%, patta 5.1%, vince il Nero 38.2%
- Mosse più giocate: exd4 82.9%, d6 6.5%, Bd6 3.9%, Qe7 1.4%, Qf6 1.4%
- Avversario: **exd4** (82.9%, 32102 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e5d4]] compare nel 57,3% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:f3d4]], compare nel 70,6% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"} [4] {"a":"e5d4","b":"d7d6","distacco":"minimo","pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":57.26284764757966,"pos":"r1bqkbnr/pppp1pp1/2n4p/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [6] {"level":2,"percent":70.58402115676276,"pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 74: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Be7 4. d4

- FEN: `r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.44: exd4 Nxd4 Nf6 Nxc6 dxc6 Qxd8+ Bxd8 Nc3 Be7 a4
  - +0.56: d6 d5 Nb4 Qe2 Nf6 Nc3 O-O a3 Na6 Be3
  - +1.33: Nxd4 Bxf7+ Kxf7 Nxe5+ Kf8 Qxd4 Bf6 f4 d6 Qf2
  - +1.40: Na5 Be2 d5 exd5 e4 Ne5 Nf6 Bb5+ c6 dxc6
  - +1.53: b5 Bxb5 Nxd4 Nxd4 exd4 Qxd4 c6 Be2 Bf6 Qd6
- Fascia: 27282 partite; vince il Bianco 51.2%, patta 6.3%, vince il Nero 42.6%
- Mosse più giocate: exd4 65.2%, d6 32.0%, Nf6 1.4%, Nxd4 0.7%, Bf6 0.4%
- Avversario: **exd4** (65.2%, 17783 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Benima Defense» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Benima Defense» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d7d6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e5d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 65,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f3d4]], compare nel 47,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"openingId":"419ae4a1f6","pos":"r1bqk1nr/ppppbppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"nome"} [3] {"pos":"r1bqk1nr/ppppbppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"} [5] {"a":"e5d4","b":"d7d6","distacco":"minimo","pos":"r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":65.18217139505902,"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [7] {"level":4,"percent":47.177437771180635,"pos":"r1bqk1nr/ppppbppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"pos":"r1bqk1nr/ppppbppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3d4"}
- Avversario: **d6** (32.0%, 8740 partite, solida)
  - Base (mossa): Il pedone in e5, sotto il tiro del pedone in d4, riceve la difesa del pedone in d6 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in e5, sotto il tiro del pedone in d4, riceve la difesa del pedone in d6 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:e5d4]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:d7d6]] si vede nel 32% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:d4e5]], che compare nel 45,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d4d5]] [[f:8]], che attacca il cavallo in c6 [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d4","casa":"e5","chi":"p","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bqk1nr/ppp1bppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"} [5] {"a":"e5d4","b":"d7d6","distacco":"minimo","pos":"r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":32.03577450333553,"pos":"r1bqk1nr/ppppbppp/2n5/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d7d6"} [7] {"level":4,"percent":45.340339929386644,"pos":"r1bqk1nr/ppp1bppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [8] {"pos":"r1bqk1nr/ppp1bppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d4d5"} [9] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqk1nr/ppp1bppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d4d5"}

## Posizione 75: 1. e4 e5 2. Nf3 Nc6 3. Bc4 f5 4. d4

- FEN: `r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +1.12: exd4 e5 d5 exd6 cxd6 O-O d5 Bb3 Nf6 Nxd4
  - +1.29: fxe4 Nxe5 d5 Bb5 Qd6 c4 a6 Bxc6+ bxc6 O-O
  - +1.93: d6 Ng5 Nh6 d5 Ne7 Nc3 a6 Ne6 Bxe6 dxe6
- Fascia: 16977 partite; vince il Bianco 54.3%, patta 3.7%, vince il Nero 42.0%
- Mosse più giocate: fxe4 59.6%, exd4 33.5%, Nf6 2.4%, d6 1.5%, f4 0.8%
- Avversario: **fxe4** (59.6%, 10125 partite, solida)
  - Base (mossa): Il Nero prende in e4 un pedone con un suo pedone senza che l'avversario possa riprendere subito: da lì il pedone attacca il cavallo in f3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il Nero prende in e4 un pedone con un suo pedone senza che l'avversario possa riprendere subito: da lì il pedone attacca il cavallo in f3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. La prima scelta dell'analisi è [[l:P:e5d4]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. [[l:P:f5e4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 59,6% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f3e5]], compare nell'89,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"p","preso":"p","riprende":"no"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f5e4"} [2] {"kind":"attacca","params":{"casa":"f3","con":"p","da":"e4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f5e4"} [3] {"pos":"r1bqkbnr/pppp2pp/2n5/4p3/2BPp3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"} [5] {"a":"e5d4","b":"f5e4","distacco":"piccolo","pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":59.63951228132179,"pos":"r1bqkbnr/pppp2pp/2n5/4pp2/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f5e4"} [7] {"level":4,"percent":89.92592592592594,"pos":"r1bqkbnr/pppp2pp/2n5/4p3/2BPp3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [8] {"pos":"r1bqkbnr/pppp2pp/2n5/4p3/2BPp3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3e5"}

## Posizione 76: 1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 4. d4

- FEN: `r1bqkbnr/ppp2ppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.35: exd4 Nxd4 Nf6 Nc3 Be7 O-O O-O a4 Nxd4 Qxd4
  - +0.37: Nf6 d5 Nb8 Nc3 Be7 a4 O-O O-O c6 b3
  - +0.48: Be7 d5 Nb4 Nc3 Nf6 a3 Na6 Bxa6 bxa6 Qd3
  - +0.56: a6 Ng5 Nh6 d5 Ne7 a4 Nhg8 a5 h6 Nf3
  - +0.58: Nxd4 Nxd4 exd4 Qxd4 Ne7 Be3 Nc6 Qc3 Qf6 Qxf6
- Fascia: 26600 partite; vince il Bianco 52.5%, patta 5.5%, vince il Nero 42.0%
- Mosse più giocate: exd4 46.2%, Bg4 27.2%, Be7 9.3%, h6 5.2%, Nf6 4.2%
- Avversario: **exd4** (46.2%, 12285 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e5d4]] compare nel 46,2% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f3d4]], compare nel 58,4% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"pos":"r1bqkbnr/ppp2ppp/2np4/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"} [4] {"a":"e5d4","b":"g8f6","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":46.18421052631579,"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [6] {"level":4,"percent":58.363319791062096,"pos":"r1bqkbnr/ppp2ppp/2np4/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"r1bqkbnr/ppp2ppp/2np4/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 77: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4

- FEN: `rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.50: Nf6 Nc3 Be7 Bf4 Nc6 Qd2 Nxd4 Qxd4 a6 O-O-O
  - +0.51: Be7 Nc3 Nf6 Bf4 Nc6 Qd2 O-O O-O-O Nxd4 Qxd4
  - +0.74: c5 Ne2 Be7 Nf4 a6 Nc3 Nf6 Be2 Nc6 Be3
  - +0.74: Nc6 Nc3 Nf6 Bb5 Bd7 Bxc6 bxc6 Qf3 Bg4 Qd3
  - +0.79: g6 Be3 Nf6 Nc3 Ng4 Bf4 Bg7 Qd2 Nc6 Nxc6
- Fascia: 137067 partite; vince il Bianco 53.1%, patta 5.9%, vince il Nero 41.0%
- Mosse più giocate: Nf6 40.4%, Be7 22.9%, c5 9.8%, Bd7 6.2%, Nc6 5.8%
- Avversario: **Nf6** (40.4%, 55393 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e7]], è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 30% delle partite [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 73,6% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"66944f3d8b","pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"f8e7","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":29.972436397583667,"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"level":3,"percent":73.59539162195067,"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}
- Avversario: **Be7** (22.9%, 31436 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in e7 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:f8e7]] si vede nel 22,9% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:b1c3]], compare nel 53,6% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [4] {"a":"g8f6","b":"f8e7","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":22.934769127506986,"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"f8e7"} [6] {"level":4,"percent":53.64675984752224,"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 78: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nf3

- FEN: `rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.37: Nxe4 d4 Be7 Bd3 d5 O-O Nc6 c4 Nb4 Be2
  - +1.72: c6 d3 g6 Be2 Bg7 h3 O-O O-O Re8 c3
  - +1.75: g6 Nc3 Bg7 d4 O-O Bd3 c5 dxc5 dxc5 h3
  - +1.78: Be7 Nc3 c5 Be2 O-O O-O a6 d4 cxd4 Nxd4
  - +1.82: c5 Bb5+ Nc6 O-O Be7 d4 cxd4 Nxd4 Bd7 Nc3
- Fascia: 64705 partite; vince il Bianco 48.7%, patta 8.1%, vince il Nero 43.3%
- Mosse più giocate: Nxe4 98.3%, Bg4 0.6%, Be7 0.4%, Nc6 0.3%, Qe7 0.2%
- Avversario: **Nxe4** (98.3%, 63618 partite, solida)
  - Base (mossa): Il cavallo prende il pedone in e4 e il conto del materiale torna uguale [[f:1]]. La casa f6 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo prende il pedone in e4 e il conto del materiale torna uguale [[f:1]]. La casa f6 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Difesa Russa» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:c7c6]], che resta più indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f6e4]] compare nel 98,3% delle partite [[f:7]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 34% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"openingId":"3be27cb8c2","pos":"rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f6e4"} [6] {"a":"f6e4","b":"c7c6","distacco":"sensibile","pos":"rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":98.32006800092728,"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [8] {"level":4,"percent":34.003081470301545,"pos":"rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [9] {"pos":"rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 79: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6

- FEN: `r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.87: dxc6 d3 Qe7 Nc3 Be6 Be2 O-O-O Be3 g6 O-O
  - +2.06: bxc6 Nc3 Rb8 Be2 g6 d4 d6 Rb1 Bg7 f3
  - +8.30: d5 Nxd8 Bd6 Nc3 O-O d4 dxe4 Bg5 Rxd8 Bxf6
- Fascia: 48065 partite; vince il Bianco 49.0%, patta 4.1%, vince il Nero 46.9%
- Mosse più giocate: dxc6 99.5%, bxc6 0.3%, d6 0.1%, Bc5 0.0%, Nxe4 0.0%
- Avversario: **dxc6** (99.5%, 47841 partite, solida)
  - Base (mossa): Il Nero prende in c6 un cavallo con il pedone senza che l'avversario possa riprendere subito: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:5]].
  - Approfondita: Il Nero prende in c6 un cavallo con il pedone senza che l'avversario possa riprendere subito: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Petrov's Defense: Stafford Gambit Accepted» [[f:4]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:5]]. L'analisi la preferisce alla mossa [[l:P:b7c6]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. [[l:P:d7c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 98,9% delle partite [[f:8]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 36,4% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7c6"} [4] {"openingId":"878e6d86ce","pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7c6"} [7] {"a":"d7c6","b":"b7c6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":98.93269635694611,"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7c6"} [9] {"level":3,"percent":36.40350877192983,"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 80: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6 4. Bxc6

- FEN: `r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.53: dxc6 d3 Bg7 a4 a5 h3 b6 Na3 Nf6 Qe2
  - +0.54: bxc6 O-O Bg7 Re1 d6 e5 dxe5 Nxe5 Qc7 d4
  - +3.36: Nf6 Ba4 Nxe4 O-O Bg7 Re1 Nf6 d4 cxd4 Qxd4
  - +3.69: a6 Bd5 e6 Bc4 f5 exf5 gxf5 Be2 Nf6 d4
  - +3.86: f5 Ba4 a6 c4 fxe4 Ng5 Nf6 Nc3 b5 Bc2
- Fascia: 15946 partite; vince il Bianco 49.2%, patta 6.8%, vince il Nero 44.1%
- Mosse più giocate: bxc6 60.6%, dxc6 39.2%, Bg7 0.2%
- Avversario: **bxc6** (60.6%, 9662 partite, solida)
  - Base (mossa): Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:d7c6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:b7c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 78,1% delle partite [[f:7]]. Aspettati [[l:Q:e1g1]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 32,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"} [6] {"a":"d7c6","b":"b7c6","distacco":"minimo","pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":78.10822191809665,"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"level":3,"percent":32.40902376796026,"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}
- Avversario: **dxc6** (39.2%, 6249 partite, solida)
  - Base (mossa): Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:b7c6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d7c6]] si gioca nel 39,2% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e1g1]], compare nel 35,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"} [4] {"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"} [6] {"a":"d7c6","b":"b7c6","distacco":"minimo","pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":39.188511225385675,"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d7c6"} [8] {"level":4,"percent":35.3750199904046,"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 81: 1. e4 c5 2. Nf3 Nc6 3. Bb5 e6 4. O-O

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.24: Nge7 d4 cxd4 Nxd4 Ng6 Be2 Be7 Be3 O-O c4
  - +0.36: Nd4 Nxd4 cxd4 c3 a6 Bd3 Bc5 b4 Ba7 Na3
  - +0.43: h6 Bxc6 bxc6 b3 Ne7 e5 Ng6 Na3 Be7 Nc4
  - +0.47: d6 Re1 Ne7 c3 a6 Bf1 d5 exd5 Nxd5 d4
  - +0.49: Qc7 Re1 Nge7 c3 a6 Bxc6 Nxc6 d4 Be7 d5
- Fascia: 11472 partite; vince il Bianco 53.0%, patta 5.8%, vince il Nero 41.2%
- Mosse più giocate: Nge7 45.2%, Nf6 15.2%, a6 13.6%, d5 7.0%, Be7 4.6%
- Avversario: **Nge7** (45.2%, 5185 partite, solida)
  - Base (mossa): Il cavallo esce in e7 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il cavallo esce in e7 e tiene d'occhio la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c6d4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g8e7]] compare nel 45,2% delle partite [[f:6]]. Aspettati [[l:Q:f1e1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 35% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e7","pezzo":"n"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8e7"} [3] {"pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8e7"} [5] {"a":"g8e7","b":"c6d4","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":45.19700139470014,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8e7"} [7] {"level":4,"percent":35.02988239830345,"pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [8] {"pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"}

## Posizione 82: 1. e4 c5 2. Nf3 Nc6 3. Bb5 d6 4. O-O

- FEN: `r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.39: Bd7 Re1 Nf6 c3 a6 Bf1 Bg4 h3 Bxf3 Qxf3
  - +0.48: e6 Re1 Ne7 d4 cxd4 Nxd4 Bd7 Bf1 Nxd4 Qxd4
  - +0.53: a6 Bxc6+ bxc6 e5 Bg4 exd6 e6 h3 Bh5 d7+
  - +0.55: Bg4 c3 a6 Bxc6+ bxc6 d4 cxd4 cxd4 e6 Nc3
  - +0.57: Qa5 c4 e5 a3 Nf6 b4 cxb4 d4 a6 Ba4
- Fascia: 14474 partite; vince il Bianco 54.8%, patta 6.3%, vince il Nero 38.9%
- Mosse più giocate: Bd7 41.0%, Nf6 15.8%, a6 12.7%, e5 11.9%, g6 8.6%
- Avversario: **Bd7** (41.0%, 5931 partite, solida)
  - Base (mossa): L'alfiere esce in d7 e da lì difende il cavallo in c6, che l'alfiere in b5 attacca [[f:1]][[f:2]]. Lasciando c8, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: L'alfiere esce in d7 e da lì difende il cavallo in c6, che l'alfiere in b5 attacca [[f:1]][[f:2]]. Lasciando c8, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e7e6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c8d7]] compare nel 41% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f1e1]], compare nel 39,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8d7"} [2] {"kind":"difende","params":{"attaccante":"b5","casa":"c6","chi":"b","con":"b","da":"d7","pezzo":"n","stato":"attaccato"},"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8d7"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8d7"} [4] {"pos":"r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c8d7"} [6] {"a":"c8d7","b":"e7e6","distacco":"minimo","pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":40.97692413983695,"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c8d7"} [8] {"level":4,"percent":39.164138860802154,"pos":"r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [9] {"pos":"r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"}

## Posizione 83: 1. e4 c5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6

- FEN: `r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.61: dxc6 O-O Qc7 a4 Nf6 d3 Bg4 a5 Nd7 Be3
  - +0.65: bxc6 O-O e6 d3 Ne7 e5 Nf5 Nc3 Be7 Ne4
  - +1.27: e6 Ba4 b5 Bb3 c4 Bxc4 bxc4 Qe2 Qc7 O-O
  - +2.86: f5 Bd5 e6 O-O exd5 exd5 Be7 Re1 d6 d4
  - +3.18: Nf6 Bd5 e6 Bb3 Nxe4 d3 Nf6 c4 b6 Nc3
- Fascia: 19648 partite; vince il Bianco 54.1%, patta 6.0%, vince il Nero 39.9%
- Mosse più giocate: bxc6 71.8%, dxc6 28.1%, b6 0.0%, b5 0.0%, e6 0.0%
- Avversario: **bxc6** (71.8%, 14115 partite, solida)
  - Base (mossa): Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. La prima scelta dell'analisi è [[l:P:d7c6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:b7c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 71,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:e1g1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 54,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d1e2]] [[f:8]], che difende il pedone in e4 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [3] {"pos":"r1bqkbnr/3ppppp/p1p5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"} [5] {"a":"d7c6","b":"b7c6","distacco":"minimo","pos":"r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":71.83937296416939,"pos":"r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [7] {"level":4,"percent":54.563492063492056,"pos":"r1bqkbnr/3ppppp/p1p5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"r1bqkbnr/3ppppp/p1p5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1e2"} [9] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"q","da":"e2","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/3ppppp/p1p5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1e2"}

## Posizione 84: 1. e4 c5 2. Nf3 Nc6 3. Bb5 Nd4 4. Nxd4

- FEN: `r1bqkbnr/pp1ppppp/8/1Bp5/3NP3/8/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.55: cxd4 c3 a6 Ba4 b5 Bc2 g6 cxd4 Bg7 d5
  - +0.83: a6 Bxd7+ Bxd7 Ne2 e6 d3 Bd6 Bf4 e5 Be3
  - +1.06: Qb6 Bxd7+ Bxd7 Nf3 f6 Nc3 e5 d3 Bd6 Nd2
  - +3.04: Qa5 Qh5 Qb6 Bc4 g6 Qf3 d5 Bxd5 e6 Nxe6
  - +3.60: Nf6 Nb3 Nxe4 d4 b6 dxc5 bxc5 O-O e6 Re1
- Fascia: 15498 partite; vince il Bianco 50.2%, patta 5.2%, vince il Nero 44.5%
- Mosse più giocate: cxd4 99.9%, c4 0.1%, a6 0.0%, Rb8 0.0%, e6 0.0%
- Avversario: **cxd4** (99.9%, 15483 partite, solida)
  - Base (mossa): Il pedone prende il cavallo in d4 e il conto del materiale torna uguale [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il pedone prende il cavallo in d4 e il conto del materiale torna uguale [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:a7a6]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c5d4]] compare nel 99,9% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:e1g1]]: la trovi nel 49,2% delle partite [[f:6]]. L'analisi risponde con [[l:Q:c2c3]] [[f:7]], che attacca il pedone in d4 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3NP3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"r1bqkbnr/pp1ppppp/8/1B6/3pP3/8/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3NP3/8/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"a7a6","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3NP3/8/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":99.90321331784746,"pos":"r1bqkbnr/pp1ppppp/8/1Bp5/3NP3/8/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":4,"percent":49.199069887611415,"pos":"r1bqkbnr/pp1ppppp/8/1B6/3pP3/8/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1bqkbnr/pp1ppppp/8/1B6/3pP3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [8] {"kind":"attacca","params":{"casa":"d4","con":"p","da":"c3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/8/1B6/3pP3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"}

## Posizione 85: 1. e4 c5 2. Nf3 Nc6 3. Bb5 Nf6 4. Bxc6

- FEN: `r1bqkb1r/pp1ppppp/2B2n2/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.36: dxc6 d3 g6 O-O Bg7 h3 Nd7 Nc3 e5 Be3
  - +0.51: bxc6 e5 Nd5 O-O g6 c4 Nc7 d4 cxd4 Qxd4
  - +3.06: a6 e5 dxc6 exf6 exf6 O-O g5 d4 g4 Nh4
  - +3.14: Qa5 Bd5 e6 Bb3 b5 c4 Nxe4 O-O bxc4 Bxc4
  - +3.14: e6 Ba4 Nxe4 Qe2 Nd6 O-O b5 Bxb5 Nxb5 Qxb5
- Fascia: 3000 partite; vince il Bianco 49.2%, patta 6.3%, vince il Nero 44.5%
- Mosse più giocate: dxc6 56.2%, bxc6 43.7%, b6 0.0%
- Fine della linea: copertura

## Posizione 86: 1. e4 c5 2. Nf3 Nc6 3. Bb5 Qc7 4. O-O

- FEN: `r1b1kbnr/ppqppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.49: e5 Re1 a6 Bf1 d6 Nc3 Nce7 a3 Nf6 b4
  - +0.63: a6 Bxc6 bxc6 c3 a5 Re1 e5 d4 d6 dxe5
  - +0.68: e6 Re1 Nge7 c3 a6 Bc4 b5 Bf1 d5 d4
  - +0.76: Nf6 Re1 e5 c3 a6 Bf1 d5 exd5 Nxd5 d4
  - +0.79: h6 c3 a6 Bxc6 bxc6 Re1 d5 d3 e6 Nbd2
- Fascia: 3916 partite; vince il Bianco 55.1%, patta 5.3%, vince il Nero 39.5%
- Mosse più giocate: a6 33.4%, e6 29.1%, d6 14.6%, g6 7.7%, Nf6 7.6%
- Fine della linea: copertura

## Posizione 87: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: cxd4 Nxd4 a6 Bd3 e5 Nde2 Be7 O-O O-O Ng3
  - +1.15: Qa5 Bd2 cxd4 Nd5 Qd8 Nxf6+ gxf6 Nxd4 h5 Bb5+
  - +1.33: Nc6 d5 Nb8 a4 g6 h3 Bg7 Be2 O-O Bf4
  - +1.34: Nfd7 Be3 cxd4 Nxd4 Nc6 Qd2 a6 O-O-O e6 f4
  - +1.37: Qb6 Be3 Qa5 Qd2 cxd4 Nxd4 Nc6 Nb3 Qc7 O-O-O
- Fascia: 15403 partite; vince il Bianco 46.0%, patta 5.8%, vince il Nero 48.2%
- Mosse più giocate: cxd4 97.1%, g6 0.6%, Nc6 0.6%, Bg4 0.4%, a6 0.2%
- Avversario: **cxd4** (97.1%, 14953 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], che resta più indietro [[f:3]][[f:4]]. [[l:P:c5d4]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 73,7% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 78,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"d8a5","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 88: 1. e4 c5 2. Nf3 d6 3. Nc3 Nc6 4. d4

- FEN: `r1bqkbnr/pp2pppp/2np4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.41: cxd4 Nxd4 Nf6 Bg5 e6 Qd2 a6 O-O-O Be7 h4
  - +0.87: Nxd4 Nxd4 cxd4 Qxd4 Bd7 f4 Bc6 Be3 Nf6 O-O-O
  - +1.03: Nf6 d5 Nb8 Be2 g6 h3 Bg7 Bg5 O-O Qd2
  - +1.39: a6 dxc5 Nf6 cxd6 e5 Bg5 Bxd6 Qd3 Bb4 Qxd8+
  - +1.43: Bg4 d5 Nd4 Nxd4 Bxd1 Bb5+ Qd7 Bxd7+ Kxd7 Kxd1
- Fascia: 14708 partite; vince il Bianco 48.9%, patta 5.9%, vince il Nero 45.1%
- Mosse più giocate: cxd4 96.2%, Bg4 1.6%, Nf6 0.5%, g6 0.4%, e6 0.3%
- Avversario: **cxd4** (96.2%, 14143 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c6d4]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c5d4]] compare nel 96,2% delle partite [[f:6]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 99,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pp2pppp/2np4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkbnr/pp2pppp/2np4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [3] {"pos":"r1bqkbnr/pp2pppp/2np4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp2pppp/2np4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [5] {"a":"c5d4","b":"c6d4","distacco":"piccolo","pos":"r1bqkbnr/pp2pppp/2np4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":96.15855316834376,"pos":"r1bqkbnr/pp2pppp/2np4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [7] {"level":4,"percent":99.80909283744609,"pos":"r1bqkbnr/pp2pppp/2np4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"pos":"r1bqkbnr/pp2pppp/2np4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 89: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4

- FEN: `rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.32: cxd4 Nxd4 Nf6 f3 e5 Nb3 Be7 Be3 Be6 Qd2
  - +0.50: Nd7 Be3 cxd4 Nxd4 Ngf6 Be2 e6 g4 h6 f4
  - +1.15: b6 dxc5 bxc5 e5 e6 exd6 Qxd6 Qxd6 Bxd6 Ne4
- Fascia: 4243 partite; vince il Bianco 48.0%, patta 5.8%, vince il Nero 46.2%
- Mosse più giocate: cxd4 97.4%, b6 0.7%, Nd7 0.5%, Nc6 0.3%, Nf6 0.3%
- Avversario: **cxd4** (97.4%, 4132 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:b8d7]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c5d4]] compare nel 92,2% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nell'80,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"b8d7","distacco":"piccolo","pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":92.15495695640101,"pos":"rnbqkbnr/1p2pppp/p2p4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":3,"percent":80.59364170558987,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 90: 1. e4 c5 2. Nf3 d6 3. Nc3 e6 4. d4

- FEN: `rnbqkbnr/pp3ppp/3pp3/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.44: cxd4 Nxd4 a6 g4 Ne7 a3 Nbc6 Be3 b5 h4
  - +1.05: Nd7 Bg5 Be7 Bxe7 Nxe7 dxc5 dxc5 Qd6 a6 O-O-O
  - +1.14: Bd7 dxc5 dxc5 Bf4 a6 Qd2 Nc6 O-O-O b5 Kb1
  - +1.39: Qb6 d5 a6 Bc4 Qb4 Be2 Nf6 O-O Qb6 Bc4
  - +1.41: a6 dxc5 Qc7 cxd6 Bxd6 Qd4 e5 Qc4 Nf6 Bg5
- Fascia: 3925 partite; vince il Bianco 48.4%, patta 5.7%, vince il Nero 45.9%
- Mosse più giocate: cxd4 93.3%, b6 2.4%, Nf6 1.2%, a6 0.8%, Nc6 0.6%
- Fine della linea: copertura

## Posizione 91: 1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4

- FEN: `rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.40: Nc6 Nc3 Nf6 Nxc6 bxc6 e5 Nd5 Ne4 Qc7 f4
  - +0.41: Nf6 Nc3 Nc6 Nxc6 bxc6 e5 Nd5 Ne4 Qc7 f4
  - +0.43: a6 Bd3 Nc6 Nxc6 dxc6 f4 e5 f5 Nf6 Qe2
  - +0.53: d6 c4 Nf6 Nc3 Be7 Be3 O-O Be2 Nc6 O-O
  - +0.54: Qb6 Be3 a6 a3 Nf6 Nc3 Ng4 Bc1 Nc6 Qxg4
- Fascia: 240164 partite; vince il Bianco 45.8%, patta 5.9%, vince il Nero 48.3%
- Mosse più giocate: a6 36.5%, Nc6 30.3%, Nf6 22.2%, Bc5 4.7%, Qb6 1.3%
- Avversario: **a6** (36.5%, 87603 partite, solida)
  - Base (mossa): Il pedone in a6 controlla la casa b5: se il cavallo in d4 si mette lì, può essere preso [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Kan» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in a6 controlla la casa b5: se il cavallo in d4 si mette lì, può essere preso [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Kan» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. La prima scelta dell'analisi è [[l:P:b8c6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:a7a6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 36,5% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b1c3]]: la trovi nel 51,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f1d3]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"d4","da":"a6","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"openingId":"c92e13b56b","pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"a7a6","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":36.476324511583755,"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"level":4,"percent":51.382145825132305,"pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1d3"} [9] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"}
- Avversario: **Nc6** (30.3%, 72688 partite, solida)
  - Base (mossa): Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Siciliana Taimanov» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero porta in gioco il cavallo: da c6 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Siciliana Taimanov» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:b8c6]] si vede nel 30,3% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:b1c3]], compare nel 48,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"openingId":"15a3d3a6f2","pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":30.26598491031129,"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"b8c6"} [8] {"level":4,"percent":48.27032128733337,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}
- Avversario: **Nf6** (22.2%, 53412 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: French Variation, Normal» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi preferisce [[l:P:b8c6]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:g8f6]] si gioca nel 22,2% dei casi [[f:8]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 75,5% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"f94ab13156","pos":"rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":22.23980280141903,"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":4,"percent":75.54581882185522,"pos":"rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 92: 1. e4 c5 2. Nf3 g6 3. d4 cxd4 4. Nxd4

- FEN: `rnbqkbnr/pp1ppp1p/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.38: Nc6 c4 d6 Nc3 Nf6 Be2 Nxd4 Qxd4 Bg7 Be3
  - +0.43: Bg7 c4 d6 Nc3 Nc6 Be3 Nxd4 Bxd4 Bxd4 Qxd4
  - +0.57: Nf6 Nc3 d6 Be3 Bg7 f3 Nc6 Qd2 O-O O-O-O
- Fascia: 55991 partite; vince il Bianco 45.4%, patta 6.5%, vince il Nero 48.1%
- Mosse più giocate: Bg7 66.8%, Nc6 25.2%, Nf6 7.0%, d6 0.4%, a6 0.3%
- Avversario: **Bg7** (66.8%, 37398 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:b8c6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8g7]] compare nel 66,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 43,6% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c2c4]] [[f:8]], che controlla la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk1nr/pp1pppbp/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"f8g7","distacco":"minimo","pos":"rnbqkbnr/pp1ppp1p/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":66.79287742672929,"pos":"rnbqkbnr/pp1ppp1p/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":43.645019792446774,"pos":"rnbqk1nr/pp1pppbp/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"rnbqk1nr/pp1pppbp/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [9] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqk1nr/pp1pppbp/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 93: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.39: Nfd7 f4 c5 Nf3 Nc6 Be3 a6 Ne2 Be7 c3
  - +0.66: Ng8 a3 b6 Nf3 c5 Bg5 Be7 h4 h6 Bf4
  - +0.68: Ne4 Nxe4 dxe4 Bc4 Qd7 c3 c5 Ne2 Nc6 O-O
  - +3.04: Be7 exf6 Bxf6 Nf3 c5 dxc5 O-O Be2 Nc6 O-O
  - +3.08: c5 exf6 gxf6 dxc5 Nc6 Nf3 Bxc5 Be2 h5 O-O
- Fascia: 69763 partite; vince il Bianco 47.3%, patta 5.2%, vince il Nero 47.5%
- Mosse più giocate: Nfd7 92.6%, Ng8 4.8%, Ne4 2.5%, c5 0.0%, Bb4 0.0%
- Avversario: **Nfd7** (92.6%, 64593 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in d7 è al sicuro, e da lì controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in d7 è al sicuro, e da lì controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f6g8]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:f6d7]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 51,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:g1f3]], che compare nel 61,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f2f4]] [[f:9]], che difende il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d7"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d7"} [4] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d7"} [6] {"a":"f6d7","b":"f6g8","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":51.24592721765867,"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d7"} [8] {"level":2,"percent":61.84830137907837,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f2f4"} [10] {"kind":"difende","params":{"attaccante":"d7","casa":"e5","chi":"n","con":"p","da":"f4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"}

## Posizione 94: 1. e4 e6 2. d4 d5 3. Nc3 dxe4 4. Nxe4

- FEN: `rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.32: Nd7 Nf3 Ngf6 Nxf6+ Nxf6 Be3 Ng4 Bd2 c5 Bc3
  - +0.40: Bd7 Bd3 Bc6 Nf3 Nd7 c3 Be7 Bf4 Ngf6 Nxf6+
  - +0.41: Be7 Nf3 Nf6 Bd3 Nxe4 Bxe4 c5 c3 O-O O-O
  - +0.51: a6 Bd3 Nd7 Qe2 Ndf6 Nf3 Nxe4 Bxe4 Nf6 Bg5
  - +0.58: Nf6 Nxf6+ gxf6 Nf3 Nc6 Bc4 Ne7 O-O Bd7 Re1
- Fascia: 95229 partite; vince il Bianco 50.4%, patta 7.5%, vince il Nero 42.2%
- Mosse più giocate: Nf6 35.4%, Nd7 32.4%, Bd7 12.4%, Be7 6.8%, Nc6 5.0%
- Avversario: **Nf6** (35.4%, 33714 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il cavallo in e4, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il cavallo in e4, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:b8d7]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 35,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e4f6]], compare nel 37,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8d7"} [6] {"a":"b8d7","b":"g8f6","distacco":"piccolo","pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":35.40308099423495,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":4,"percent":37.15769173713099,"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4f6"} [9] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4f6"}
- Avversario: **Nd7** (32.4%, 30899 partite, solida)
  - Base (mossa): Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Rubinstein Variation, Blackburne Defense» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Rubinstein Variation, Blackburne Defense» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c8d7]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:b8d7]] si gioca nel 32,4% dei casi [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nel 69,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1d3]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8d7"} [3] {"openingId":"af4f14bb41","pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8d7"} [6] {"a":"b8d7","b":"c8d7","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":32.447048693150194,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"b8d7"} [8] {"level":4,"percent":69.45667659629582,"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1d3"} [10] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1d3"}

## Posizione 95: 1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5

- FEN: `rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.42: Ne7 a3 Bxc3+ bxc3 c5 Qg4 cxd4 Qxg7 Rg8 Qxh7
  - +0.42: c5 a3 Bxc3+ bxc3 Ne7 Qg4 cxd4 Qxg7 Rg8 Qxh7
  - +0.74: Bd7 a3 Bxc3+ bxc3 c5 Qg4 Qa5 Bd2 g6 dxc5
  - +0.75: Bf8 a3 b6 Nf3 h6 Ne2 c5 Nf4 Qd7 c3
- Fascia: 32673 partite; vince il Bianco 51.4%, patta 5.4%, vince il Nero 43.2%
- Mosse più giocate: c5 72.1%, Ne7 14.3%, Bxc3+ 4.9%, Nc6 1.9%, Qd7 1.5%
- Avversario: **c5** (72.1%, 23562 partite, solida)
  - Base (mossa): Il pedone in c5 sfida il pedone avversario in d4, al centro, e difende l'alfiere in b4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il pedone in c5 sfida il pedone avversario in d4, al centro, e difende l'alfiere in b4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. La prima scelta dell'analisi è [[l:P:g8e7]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. [[l:P:c7c5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 72,1% delle partite [[f:8]]. Aspettati [[l:Q:a2a3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 69,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"difende","params":{"attaccante":"","casa":"b4","chi":"","con":"p","da":"c5","pezzo":"b","stato":"scoperto"},"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"openingId":"21e743ad99","pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8e7"} [7] {"a":"g8e7","b":"c7c5","distacco":"minimo","pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":72.11459002846387,"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"level":4,"percent":69.82934284258788,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"a2a3"} [10] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a3"}

## Posizione 96: 1. e4 e6 2. d4 d5 3. Nc3 c5 4. exd5

- FEN: `rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.95: exd5 dxc5 Bxc5 Bb5+ Nd7 Qxd5 Qe7+ Ne4 Bb4+ Kf1
  - +1.56: Nf6 Bb5+ Bd7 dxe6 Bxb5 Nxb5 fxe6 dxc5 Qa5+ Nc3
  - +1.66: cxd4 Bb5+ Bd7 Qxd4 exd5 Bxd7+ Qxd7 Qxd5 Nf6 Qxd7+
- Fascia: 11550 partite; vince il Bianco 61.0%, patta 5.4%, vince il Nero 33.6%
- Mosse più giocate: exd5 80.6%, cxd4 18.1%, Nf6 0.8%, Qxd5 0.2%, c4 0.1%
- Avversario: **exd5** (80.6%, 9305 partite, solida)
  - Base (mossa): Il Nero prende in d5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando e6, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando e6, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:g8f6]], che resta più indietro [[f:5]][[f:6]]. [[l:P:e6d5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'87,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d4c5]], compare nel 43,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [4] {"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e6d5"} [6] {"a":"e6d5","b":"g8f6","distacco":"sensibile","pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":87.15971743625086,"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"level":3,"percent":43.30708661417323,"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4c5"} [9] {"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d4c5"}

## Posizione 97: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.16: Bf5 Ng3 Bg6 h4 h6 Bf4 e6 Nf3 Nd7 Bd3
  - +0.29: Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O Qc2 Re8+ Ne2
  - +0.35: Nd7 Nf3 Ngf6 Nxf6+ Nxf6 c3 Bg4 h3 Bxf3 Qxf3
  - +0.43: h6 Bd3 Bf5 Ne2 e6 O-O Bxe4 Bxe4 Nf6 Bf3
  - +0.46: a5 Nf3 Nf6 Bd3 Bg4 Nxf6+ exf6 O-O Be7 Re1
- Fascia: 296558 partite; vince il Bianco 49.1%, patta 6.7%, vince il Nero 44.1%
- Mosse più giocate: Nf6 52.4%, Bf5 36.8%, Nd7 8.5%, e6 0.5%, h6 0.5%
- Avversario: **Nf6** (52.4%, 155519 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il cavallo in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il cavallo in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi preferisce [[l:P:c8f5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:g8f6]] compare nel 41,7% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Aspettati [[l:Q:e4f6]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 55,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c8f5"} [6] {"a":"c8f5","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":41.72114633444349,"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":3,"percent":55.46311534465368,"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4f6"} [9] {"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4f6"}
- Avversario: **Bf5** (36.8%, 109256 partite, solida)
  - Base (mossa): L'alfiere esce in f5 e da lì attacca il cavallo in e4, che nessun pezzo protegge [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Caro-Kann Classica» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in f5 e da lì attacca il cavallo in e4, che nessun pezzo protegge [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Caro-Kann Classica» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:c8f5]] compare nel 44,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori sotto i 1000 è [[l:Q:f1d3]], che compare nel 32,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e4g3]] [[f:9]], che mette al sicuro il cavallo [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"attacca","params":{"casa":"e4","con":"b","da":"f5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"openingId":"049a1762ed","pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c8f5"} [6] {"a":"c8f5","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":44.578705209834084,"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [8] {"level":1,"percent":32.72062663185379,"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4g3"} [10] {"kind":"mette-in-salvo","params":{"a":"g3","attaccante":"f5","con":"b","da":"e4","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4g3"}
- Avversario: **Nd7** (8.5%, 25203 partite, solida)
  - Base (mossa): Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Caro-Kann Defense: Karpov Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Caro-Kann Defense: Karpov Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c8f5]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:b8d7]] si vede nell'8,5% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nel 52,9% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c2c3]] [[f:9]], che lasciando c2 apre la strada alla donna in d1 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8d7"} [3] {"openingId":"d88147f976","pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c8f5"} [6] {"a":"c8f5","b":"b8d7","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":8.498506194403793,"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"b8d7"} [8] {"level":4,"percent":52.90896102865307,"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c2c3"} [10] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c2c3"}

## Posizione 98: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. Nf3

- FEN: `rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.39: Nf6 d4 Bf5 Ne5 c6 Bc4 e6 g4 Bg6 h4
  - +0.44: c6 d4 Bf5 Bd2 Nf6 Bc4 Nbd7 Qe2 Qc7 O-O-O
  - +0.62: a6 d4 Nf6 Be2 g6 O-O Bg7 Re1 O-O Ne5
  - +0.66: g6 Bc4 Nf6 d4 Bg7 O-O O-O Bd2 Qb6 h3
  - +0.80: Bf5 b4 Qb6 Nd5 Qd6 Ne3 Bg6 Nc4 Qd8 g3
- Fascia: 71079 partite; vince il Bianco 46.1%, patta 5.9%, vince il Nero 48.0%
- Mosse più giocate: Nf6 39.7%, Bg4 29.4%, c6 19.0%, Bf5 6.1%, Nc6 3.2%
- Avversario: **Nf6** (39.7%, 28204 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 39,7% delle partite [[f:6]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 36,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnb1kb1r/ppp1pppp/5n2/q7/8/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"c7c6","distacco":"minimo","pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":39.67979290648434,"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"level":4,"percent":36.12663487140475,"pos":"rnb1kb1r/ppp1pppp/5n2/q7/8/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"rnb1kb1r/ppp1pppp/5n2/q7/8/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"}
- Avversario: **Bg4** (29.4%, 20928 partite, solida)
  - Base (mossa): L'alfiere esce in g4 e da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: L'alfiere esce in g4 e da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. La prima scelta dell'analisi è [[l:P:g8f6]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:c8g4]] si vede nel 29,4% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f1e2]]: la trovi nel 52,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:8]], che attacca l'alfiere in g4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [3] {"pos":"rn2kbnr/ppp1pppp/8/q7/6b1/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"c8g4","distacco":"piccolo","pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":29.443295488118853,"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"c8g4"} [7] {"level":4,"percent":52.379224313903386,"pos":"rn2kbnr/ppp1pppp/8/q7/6b1/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1e2"} [8] {"pos":"rn2kbnr/ppp1pppp/8/q7/6b1/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [9] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"h3","perche":"vale-di-piu","pezzo":"b"},"pos":"rn2kbnr/ppp1pppp/8/q7/6b1/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"h2h3"}

## Posizione 99: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qd8 4. d4

- FEN: `rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.51: e6 Nf3 Be7 Bc4 a6 O-O Nf6 a4 Nc6 Re1
  - +0.63: a6 g3 Nf6 Bg2 c6 h3 h6 Qd3 g6 Nf3
  - +0.64: Nf6 Nf3 e6 Bg5 Be7 Qd3 Nc6 O-O-O Nb4 Qd2
- Fascia: 75480 partite; vince il Bianco 51.5%, patta 6.9%, vince il Nero 41.6%
- Mosse più giocate: Nf6 41.8%, c6 19.8%, e6 15.5%, Bf5 12.4%, g6 3.6%
- Avversario: **Nf6** (41.8%, 31547 partite, solida)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:e7e6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 41,8% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:g1f3]], compare nel 55,6% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":41.79517753047165,"pos":"rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"level":4,"percent":55.57459413934307,"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 100: 1. e4 d5 2. exd5 Nf6 3. d4 Nxd5 4. Nf3

- FEN: `rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.52: Bf5 Bd3 Bxd3 Qxd3 c6 c4 Nf6 Nc3 e6 O-O
  - +0.58: e6 Be2 c5 c4 Nf6 O-O Nc6 Be3 a6 Qd2
  - +0.68: Nf6 Be2 e6 O-O c5 Nc3 a6 dxc5 Qxd1 Rxd1
- Fascia: 36751 partite; vince il Bianco 52.2%, patta 6.1%, vince il Nero 41.7%
- Mosse più giocate: Bg4 43.1%, Bf5 22.6%, Nc6 14.4%, g6 7.3%, e6 4.2%
- Avversario: **Bg4** (43.1%, 15847 partite, solida)
  - Base (mossa): L'alfiere esce in g4 e da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Scandinavian Defense: Modern Variation, Gipslis Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: L'alfiere esce in g4 e da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Scandinavian Defense: Modern Variation, Gipslis Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi preferisce [[l:P:c8f5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c8g4]] compare nel 43,1% delle partite [[f:7]]. Aspettati [[l:Q:f1e2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 54,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8g4"} [3] {"openingId":"c3aeac1180","pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8f5"} [6] {"a":"c8f5","b":"c8g4","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":43.1199151043509,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"level":4,"percent":54.54545454545454,"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1e2"} [9] {"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1e2"}

## Posizione 101: 1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. f3

- FEN: `rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/5P2/PPP3PP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.68: Bd7 c4 c6 Nc3 cxd5 cxd5 e6 dxe6 Bxe6 Bd3
  - +0.88: Bc8 c4 c6 dxc6 Nxc6 Be3 e5 d5 Nd4 Bxd4
  - +1.00: Bf5 g4 Bg6 c4 e6 Nc3 c5 Be3 exd5 g5
  - +1.16: Bh5 c4 e6 Nc3 exd5 g4 Bg6 g5 Ng8 Qe2+
- Fascia: 8229 partite; vince il Bianco 43.3%, patta 4.3%, vince il Nero 52.4%
- Mosse più giocate: Bf5 95.6%, Bh5 2.6%, Bd7 1.4%, Bc8 0.3%, Nxd5 0.0%
- Avversario: **Bf5** (95.6%, 7869 partite, solida)
  - Base (mossa): L'alfiere si toglie dall'attacco del pedone in f3: in f5 è al sicuro, e da lì controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: L'alfiere si toglie dall'attacco del pedone in f3: in f5 è al sicuro, e da lì controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. L'analisi preferisce [[l:P:g4d7]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g4f5]] compare nel 95,6% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:c2c4]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 48% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g2g4]] [[f:8]], che attacca l'alfiere in f5 [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f5","attaccante":"f3","con":"p","da":"g4","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/5P2/PPP3PP/RNBQKBNR b KQkq -","type":"effetto","uci":"g4f5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"f5","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/5P2/PPP3PP/RNBQKBNR b KQkq -","type":"effetto","uci":"g4f5"} [3] {"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P4/5P2/PPP3PP/RNBQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/5P2/PPP3PP/RNBQKBNR b KQkq -","type":"migliore","uci":"g4d7"} [5] {"a":"g4d7","b":"g4f5","distacco":"piccolo","pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/5P2/PPP3PP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":95.625227852716,"pos":"rn1qkb1r/ppp1pppp/5n2/3P4/3P2b1/5P2/PPP3PP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g4f5"} [7] {"level":4,"percent":47.959313413858865,"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P4/5P2/PPP3PP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c4"} [8] {"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P4/5P2/PPP3PP/RNBQKBNR w KQkq -","type":"migliore","uci":"g2g4"} [9] {"kind":"attacca","params":{"casa":"f5","con":"p","da":"g4","perche":"vale-di-piu","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P4/5P2/PPP3PP/RNBQKBNR w KQkq -","type":"effetto","uci":"g2g4"}

## Posizione 102: 1. e4 d6 2. d4 Nf6 3. Bd3 g6 4. Nf3

- FEN: `rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.58: Bg7 O-O Nbd7 e5 dxe5 dxe5 Nd5 Re1 c6 Bc4
  - +0.64: Nc6 c3 Bg7 O-O e5 Re1 O-O h3 h6 a4
  - +0.66: Nbd7 e5 dxe5 dxe5 Nd5 Be4 c6 Bxd5 cxd5 Nc3
  - +0.70: c6 O-O Bg7 h3 O-O c3 Nbd7 Be3 e5 Nbd2
  - +0.73: c5 c3 Bg7 O-O O-O h3 Nbd7 Re1 e5 d5
- Fascia: 9721 partite; vince il Bianco 48.0%, patta 5.9%, vince il Nero 46.1%
- Mosse più giocate: Bg7 92.0%, Bg4 4.9%, c6 0.9%, Nbd7 0.7%, Nc6 0.6%
- Avversario: **Bg7** (92.0%, 8944 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8g7]] compare nel 92% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e1g1]], compare nel 46,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":92.00699516510647,"pos":"rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":46.26040719233191,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 103: 1. e4 d6 2. d4 Nf6 3. Bd3 e5 4. d5

- FEN: `rnbqkb1r/ppp2ppp/3p1n2/3Pp3/4P3/3B4/PPP2PPP/RNBQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.38: Nbd7 Be3 Be7 c4 Nc5 Bxc5 dxc5 Nf3 Bd6 h3
  - +0.52: a5 c4 g6 Nc3 Na6 Bc2 Bg7 Bg5 O-O f3
  - +0.52: g6 f3 Nbd7 Ne2 Nc5 Bb5+ Bd7 Bxd7+ Nfxd7 O-O
  - +0.54: c6 c4 a5 Nc3 Na6 Nf3 Be7 O-O cxd5 cxd5
  - +0.61: Be7 c4 Nfd7 Nf3 a5 Be3 Na6 a3 Ndc5 Bc2
- Fascia: 9699 partite; vince il Bianco 45.1%, patta 5.9%, vince il Nero 49.0%
- Mosse più giocate: Be7 33.4%, c6 25.7%, Nbd7 23.8%, g6 8.0%, c5 2.5%
- Fine della linea: copertura

## Posizione 104: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.21: d3 a5 O-O d6 Re1 O-O h3 h6 Bb5 Ba7
  - +0.20: d4 exd4 e5 d5 Bb5 Ne4 cxd4 Bb6 Nc3 O-O
  - 0.00: b4 Be7 d3 d5 exd5 Nxd5 O-O a6 Re1 O-O
  - -0.10: Qe2 O-O d3 h6 b4 Be7 O-O a6 Bb3 d5
  - -0.25: Qc2 O-O d3 d5 exd5 Nxd5 Nbd2 Nb6 Bb3 Na5
- Fascia: 140075 partite; vince il Bianco 49.7%, patta 5.6%, vince il Nero 44.7%
- Mosse più giocate: d4 53.0%, d3 35.0%, O-O 7.0%, b4 2.7%, Ng5 0.6%
- La tua mossa: **d3** (regola: identita)
  - Base (mossa): Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in d3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Questa mossa porta alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori sotto i 1000 [[l:P:d2d3]] si vede nel 14,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:e8g8]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 36,6% delle partite [[f:8]]. L'analisi risponde con [[l:Q:a7a6]] [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d3"} [3] {"openingId":"d22ead92b9","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d3"} [6] {"a":"d2d3","b":"d2d4","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":14.2925864557165,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d2d3"} [8] {"level":1,"percent":36.57312925170068,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 105: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 d6

- FEN: `r1bqk1nr/ppp2ppp/2np4/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.42: d4 exd4 cxd4 Bb6 O-O Nf6 h3 Nxe4 Re1 O-O
  - +0.23: a4 Bb6 b4 a6 d3 Nf6 O-O O-O h3 Ba7
  - +0.21: b4 Bb6 a4 a6 O-O Nf6 d3 O-O h3 Ba7
- Fascia: 62839 partite; vince il Bianco 51.1%, patta 5.2%, vince il Nero 43.7%
- Mosse più giocate: d4 57.6%, h3 11.9%, O-O 11.4%, d3 8.7%, b4 5.1%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 attacca l'alfiere in c5, che vale più del pedone, e sfida il pedone avversario in e5, al centro [[f:1]][[f:2]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d4 attacca l'alfiere in c5, che vale più del pedone, e sfida il pedone avversario in e5, al centro [[f:1]][[f:2]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:a2a4]], resta poco indietro [[f:5]][[f:6]]. [[l:P:d2d4]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 68,5% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:e5d4]], compare nell'81% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"a2a4","distacco":"piccolo","pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":68.46924865688398,"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"level":2,"percent":81.00948588827731,"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [9] {"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 106: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: c3 O-O O-O d6 h3 h6 Nbd2 a5 Re1 Be6
  - +0.15: O-O d6 c3 O-O h3 a5 Re1 h6 Bb5 Ba7
  - +0.14: h3 a5 O-O d6 c3 h6 Nbd2 Ba7 Bb5 O-O
  - +0.14: Nc3 h6 O-O O-O a3 a6 Be3 d6 Bxc5 dxc5
- Fascia: 153179 partite; vince il Bianco 47.4%, patta 5.5%, vince il Nero 47.1%
- Mosse più giocate: c3 29.8%, O-O 27.3%, Nc3 11.6%, Bg5 11.1%, h3 7.8%
- La tua mossa: **c3** (regola: identita)
  - Base (mossa): Il pedone in c3 controlla la casa d4 [[f:1]]. Così l'alfiere in c5 non ha più libera la casa b4 [[f:2]].
  - Approfondita: Il pedone in c3 controlla d4 [[f:1]]. Lasciando c2, apre la linea della donna in d1 [[f:3]]. Intanto toglie all'alfiere in c5 la casa b4 [[f:2]]. È la prima scelta dell'analisi, ma [[l:P:e1g1]] è quasi allo stesso livello [[f:4]][[f:5]]. Dopo la mossa la posizione resta in equilibrio [[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c5","da":"c3","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [5] {"a":"c2c3","b":"e1g1","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Posizione 107: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Be7

- FEN: `r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.24: O-O O-O Re1 d6 a4 Na5 Ba2 c5 Bd2 Nc6
  - +0.22: Nc3 d6 a4 Bg4 h3 Bxf3 Qxf3 Nd4 Qd1 O-O
  - +0.14: Bb5 d6 c3 a6 Ba4 O-O O-O h6 Nbd2 Re8
  - +0.08: h3 d6 c3 O-O a4 Be6 Bxe6 fxe6 b4 d5
  - +0.04: Nbd2 d5 exd5 Nxd5 O-O Nb6 Bb5 f6 a4 a6
- Fascia: 46139 partite; vince il Bianco 47.1%, patta 6.5%, vince il Nero 46.4%
- Mosse più giocate: O-O 30.9%, c3 25.0%, Nc3 19.3%, h3 7.2%, a3 4.8%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b1c3]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 30,9% delle partite [[f:5]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 63,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"b1c3","distacco":"minimo","pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":30.904440928498666,"pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":63.86977464304145,"pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"}

## Posizione 108: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 h6

- FEN: `r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.37: c3 Bc5 b4 Bb6 a4 a6 O-O d6 Nbd2 O-O
  - +0.23: O-O Bc5 c3 d6 b4 Bb6 Bb3 O-O Nbd2 Ne7
  - +0.20: Nbd2 g5 O-O Bg7 c3 O-O a4 d5 exd5 Nxd5
  - +0.19: a4 Bc5 O-O d6 a5 a6 c3 O-O h3 Be6
  - +0.18: h3 Bc5 c3 a5 O-O d6 Nbd2 Bd7 Bb5 Ba7
- Fascia: 44994 partite; vince il Bianco 49.8%, patta 5.8%, vince il Nero 44.5%
- Mosse più giocate: c3 27.5%, O-O 25.6%, Nc3 20.0%, h3 9.9%, a3 6.8%
- La tua mossa: **c3** (regola: migliore)
  - Base (mossa): Da c3 il pedone controlla la casa d4 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Da c3 il pedone controlla la casa d4 al centro [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Il pedone in c3 controlla la casa b4: se il cavallo in c6 si mette lì, può essere preso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e1g1]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:c2c3]] si vede nel 17,9% delle partite [[f:7]]. Aspettati [[l:Q:f8c5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 45,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c3","pezzo":"p"},"pos":"r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"pos":"r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [6] {"a":"c2c3","b":"e1g1","distacco":"minimo","pos":"r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":17.86241849407388,"pos":"r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"c2c3"} [8] {"level":3,"percent":45.52545204286908,"pos":"r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [9] {"pos":"r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8c5"}

## Posizione 109: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 d5

- FEN: `r1bqkb1r/ppp2ppp/2n2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.39: exd5 Nxd5 O-O Be7 Re1 f6 c3 Bg4 h3 Bh5
  - -0.12: Bb3 dxe4 Ng5 Be6 Bxe6 fxe6 Nxe4 Nxe4 dxe4 Qh4
  - -0.67: Bxd5 Nxd5 exd5 Qxd5 Nc3 Qd6 O-O Bf5 a3 O-O-O
- Fascia: 15935 partite; vince il Bianco 51.0%, patta 4.9%, vince il Nero 44.1%
- Mosse più giocate: exd5 97.5%, Bb5 0.9%, Bb3 0.6%, Bxd5 0.3%, c3 0.2%
- La tua mossa: **exd5** (regola: migliore)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c6, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c4b3]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e4d5]] compare nell'85,5% delle partite [[f:6]]. Aspettati [[l:Q:f6d5]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nel 92,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4d5"} [2] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e4d5"} [3] {"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp3/2B5/3P1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e4d5"} [5] {"a":"e4d5","b":"c4b3","distacco":"sensibile","pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":85.51935677818426,"pos":"r1bqkb1r/ppp2ppp/2n2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [7] {"level":2,"percent":92.46841477949941,"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp3/2B5/3P1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [8] {"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp3/2B5/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f6d5"}

## Posizione 110: 1. e4 e5 2. Nf3 Nc6 3. Bc4 h6 4. d4 exd4

- FEN: `r1bqkbnr/pppp1pp1/2n4p/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.59: Nxd4 Nf6 Nc3 Bb4 Nxc6 dxc6 Qxd8+ Kxd8 Bd2 Ke7
  - +0.56: O-O Nf6 e5 d5 Bb5 Nd7 Bxc6 bxc6 Nxd4 Nb6
  - +0.21: c3 Nf6 O-O Nxe4 Qb3 Nd6 Bd3 Be7 cxd4 O-O
- Fascia: 68837 partite; vince il Bianco 56.8%, patta 5.2%, vince il Nero 38.0%
- Mosse più giocate: Nxd4 50.3%, O-O 32.7%, c3 15.5%, e5 0.9%, Bf4 0.2%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:e1g1]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:f3d4]] compare nel 70,6% delle partite [[f:6]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:c6d4]]: la trovi nel 54,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g8f6]] [[f:8]], che attacca il pedone in e4 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"e1g1","distacco":"minimo","pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":70.58402115676276,"pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":2,"percent":54.269642298016606,"pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [8] {"pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [9] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 111: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Be7 4. d4 exd4

- FEN: `r1bqk1nr/ppppbppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.40: Nxd4 d6 O-O Nf6 Nc3 O-O Re1 Nxd4 Qxd4 Ng4
  - +0.32: O-O Nf6 Nxd4 d6 Nc3 O-O h3 Ne5 Bb3 c5
  - +0.18: c3 Na5 Bd3 dxc3 Nxc3 d6 Bf4 Nc6 Qb3 Nf6
- Fascia: 43790 partite; vince il Bianco 52.9%, patta 5.4%, vince il Nero 41.7%
- Mosse più giocate: Nxd4 47.2%, c3 36.6%, O-O 14.3%, e5 1.3%, h4 0.1%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e1g1]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f3d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 47,2% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 32,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g8f6]] [[f:8]], che attacca il pedone in e4 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqk1nr/ppppbppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk1nr/ppppbppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqk1nr/ppppbppp/2n5/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/ppppbppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"e1g1","distacco":"minimo","pos":"r1bqk1nr/ppppbppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":47.177437771180635,"pos":"r1bqk1nr/ppppbppp/2n5/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":4,"percent":32.23011363636364,"pos":"r1bqk1nr/ppppbppp/2n5/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"r1bqk1nr/ppppbppp/2n5/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g8f6"} [9] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqk1nr/ppppbppp/2n5/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 112: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Be7 4. d4 d6

- FEN: `r1bqk1nr/ppp1bppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.69: d5 Nb8 Bd3 Bg4 Be3 Nd7 Nbd2 Bh5 h3 Ngf6
  - +0.44: Nc3 exd4 Nxd4 Nf6 O-O O-O Bf4 Re8 Re1 Bf8
  - +0.43: dxe5 dxe5 Qxd8+ Bxd8 Nc3 Be7 Be3 Nf6 O-O-O a6
- Fascia: 12179 partite; vince il Bianco 47.3%, patta 7.5%, vince il Nero 45.2%
- Mosse più giocate: dxe5 45.3%, d5 16.7%, O-O 14.0%, c3 8.2%, Nc3 7.1%
- La tua mossa: **d5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d5 mette sotto tiro il cavallo in c6, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con questa mossa il pedone in d5 mette sotto tiro il cavallo in c6, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:b1c3]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d4d5]] si gioca nel 16,7% dei casi [[f:5]]. Aspettati [[l:Q:c6b8]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 75,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqk1nr/ppp1bppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d4d5"} [2] {"pos":"r1bqk1nr/ppp1bppp/2np4/3Pp3/2B1P3/5N2/PPP2PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/ppp1bppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d4d5"} [4] {"a":"d4d5","b":"b1c3","distacco":"piccolo","pos":"r1bqk1nr/ppp1bppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":16.733721980458167,"pos":"r1bqk1nr/ppp1bppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d4d5"} [6] {"level":4,"percent":75.90775269872424,"pos":"r1bqk1nr/ppp1bppp/2np4/3Pp3/2B1P3/5N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c6b8"} [7] {"pos":"r1bqk1nr/ppp1bppp/2np4/3Pp3/2B1P3/5N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c6b8"}

## Posizione 113: 1. e4 e5 2. Nf3 Nc6 3. Bc4 f5 4. d4 fxe4

- FEN: `r1bqkbnr/pppp2pp/2n5/4p3/2BPp3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +1.29: Nxe5 d5 Bb5 Qd6 O-O a6 Bxc6+ bxc6 c4 Nf6
  - -0.78: Bg5 Be7 Nxe5 Nxe5 Bxe7 Qxe7 dxe5 Qxe5 Bxg8 Rxg8
  - -2.36: dxe5 exf3 Qxf3 Nxe5 Qh5+ Ng6 Bxg8 Rxg8 O-O Be7
  - -2.47: d5 exf3 dxc6 fxg2 Rg1 bxc6 Rxg2 d5 Bb3 Nf6
  - -2.49: Nfd2 d5 Bb5 exd4 Nb3 Nf6 Nxd4 Bd7 Nc3 Nxd4
- Fascia: 10125 partite; vince il Bianco 52.6%, patta 3.3%, vince il Nero 44.1%
- Mosse più giocate: Nxe5 89.9%, Ng5 8.7%, Bxg8 0.5%, d5 0.4%, Bg5 0.2%
- La tua mossa: **Nxe5** (regola: migliore)
  - Base (mossa): Il Bianco prende in e5 un pedone con il cavallo e il materiale dei due colori torna uguale: da lì il cavallo difende l'alfiere in c4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Così il cavallo si toglie dall'attacco del pedone in e4 e in e5 è al sicuro [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]].
  - Approfondita: Il Bianco prende in e5 un pedone con il cavallo e il materiale dei due colori torna uguale: da lì il cavallo difende l'alfiere in c4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Così il cavallo si toglie dall'attacco del pedone in e4 e in e5 è al sicuro [[f:3]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:4]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]]. L'analisi la preferisce alla mossa [[l:P:c1g5]], che resta più indietro [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f3e5]] compare nell'89,9% delle partite [[f:8]]. Aspettati [[l:Q:d7d5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 56,9% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp2pp/2n5/4p3/2BPp3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"difende","params":{"attaccante":"","casa":"c4","chi":"","con":"n","da":"e5","pezzo":"b","stato":"scoperto"},"pos":"r1bqkbnr/pppp2pp/2n5/4p3/2BPp3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"e4","con":"p","da":"f3","pezzo":"n"},"pos":"r1bqkbnr/pppp2pp/2n5/4p3/2BPp3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3e5"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/pppp2pp/2n5/4p3/2BPp3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3e5"} [5] {"pos":"r1bqkbnr/pppp2pp/2n5/4N3/2BPp3/8/PPP2PPP/RNBQK2R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pppp2pp/2n5/4p3/2BPp3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3e5"} [7] {"a":"f3e5","b":"c1g5","distacco":"sensibile","pos":"r1bqkbnr/pppp2pp/2n5/4p3/2BPp3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":89.92592592592594,"pos":"r1bqkbnr/pppp2pp/2n5/4p3/2BPp3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3e5"} [9] {"level":4,"percent":56.89711843979401,"pos":"r1bqkbnr/pppp2pp/2n5/4N3/2BPp3/8/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [10] {"pos":"r1bqkbnr/pppp2pp/2n5/4N3/2BPp3/8/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d5"}

## Posizione 114: 1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 4. d4 exd4

- FEN: `r1bqkbnr/ppp2ppp/2np4/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.40: Nxd4 Nf6 O-O Be7 Nc3 O-O Bf4 Re8 Nxc6 bxc6
  - +0.22: O-O Ne5 Be2 Nxf3+ Bxf3 Be7 Qxd4 Bf6 Qa4+ Qd7
  - +0.17: Bb5 Bd7 O-O Be7 Bxc6 Bxc6 Re1 Nf6 Qd3 O-O
  - 0.00: Ng5 Nh6 Nf3 Ng4 Bb5 Bd7 O-O Be7 Bxc6 bxc6
  - -0.20: c3 dxc3 Nxc3 Nf6 Qb3 Qd7 Be2 Be7 O-O O-O
- Fascia: 43075 partite; vince il Bianco 51.6%, patta 6.0%, vince il Nero 42.4%
- Mosse più giocate: Nxd4 58.4%, O-O 17.3%, c3 16.5%, Ng5 4.7%, h3 2.0%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:e1g1]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:f3d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 58,4% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:c6d4]], che compare nel 41,8% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f8e7]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkbnr/ppp2ppp/2np4/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/ppp2ppp/2np4/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkbnr/ppp2ppp/2np4/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/ppp2ppp/2np4/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"e1g1","distacco":"piccolo","pos":"r1bqkbnr/ppp2ppp/2np4/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":58.363319791062096,"pos":"r1bqkbnr/ppp2ppp/2np4/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":4,"percent":41.83188952118598,"pos":"r1bqkbnr/ppp2ppp/2np4/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [8] {"pos":"r1bqkbnr/ppp2ppp/2np4/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8e7"} [9] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/ppp2ppp/2np4/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 115: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6

- FEN: `rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.49: Nc3 Be7 g3 O-O Bg2 Re8 O-O Bf8 h3 a5
  - +0.34: Bd3 g6 O-O Bg7 Bg5 O-O Nc3 c6 a4 Re8
  - +0.25: Qf3 d5 exd5 Qxd5 Qxd5 Nxd5 Bd2 Bd7 Nc3 Nxc3
  - +0.15: Qe2 Nc6 Nxc6 bxc6 Nc3 a5 Bf4 Be7 e5 dxe5
  - +0.13: Qd3 c5 Nf3 Be7 Nc3 O-O Bf4 Be6 O-O-O Nc6
- Fascia: 55547 partite; vince il Bianco 51.9%, patta 6.0%, vince il Nero 42.1%
- Mosse più giocate: Nc3 82.7%, Bd3 9.5%, Bg5 4.1%, Bc4 1.3%, f3 1.3%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in c3 [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in c3 [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1d3]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 73,6% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:f8e7]]: la trovi nel 49,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:b8c6]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"f1d3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":73.59539162195067,"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":3,"percent":49.25262278339987,"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [10] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"}

## Posizione 116: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Be7

- FEN: `rnbqk1nr/ppp1bppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.50: Nc3 Nf6 Bf4 Nc6 Qd3 Nxd4 Qxd4 a6 O-O-O O-O
  - +0.48: Bf4 Nf6 Nc3 Nc6 Qd3 Nxd4 Qxd4 a6 O-O-O O-O
  - +0.43: c4 Bf6 Be2 Ne7 O-O O-O Nc3 Nbc6 Be3 Bxd4
  - +0.40: f3 Nc6 Be3 Nf6 c4 Nxd4 Bxd4 O-O Nc3 c6
- Fascia: 31480 partite; vince il Bianco 52.2%, patta 5.8%, vince il Nero 41.9%
- Mosse più giocate: Nc3 53.6%, Bc4 22.9%, Bd3 6.5%, c4 5.8%, Be2 2.5%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1f4]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 53,6% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g8f6]], compare nel 78,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"c1f4","distacco":"minimo","pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":53.64675984752224,"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":4,"percent":78.09006538704915,"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 117: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nf3 Nxe4

- FEN: `rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.27: d4 d5 Bd3 Bd6 O-O O-O Re1 Bf5 c4 c6
  - +0.18: d3 Nf6 d4 d5 Bd3 Bg4 O-O Be7 Bf4 O-O
  - +0.17: Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2 Nd7 O-O-O c6
- Fascia: 63606 partite; vince il Bianco 48.4%, patta 8.1%, vince il Nero 43.4%
- Mosse più giocate: d4 34.0%, Qe2 21.8%, Nc3 17.7%, d3 12.0%, Bc4 7.8%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:6]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 e alla donna in d1 [[f:3]]. Ora il cavallo in e4 non ha più libera la casa c5, controllata dal pedone in d4 [[f:4]]. Questa mossa porta alla posizione chiamata «Petrov's Defense: Classical Attack» [[f:5]]. Dopo questa mossa la posizione è in equilibrio [[f:6]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d3]], è quasi allo stesso livello [[f:7]][[f:8]]. [[l:P:d2d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 34% delle partite [[f:9]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d6d5]], compare nel 79,7% delle partite ed è anche quella dell'analisi [[f:10]][[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"controlla-casa","params":{"casa":"c5","chi":"e4","da":"d4","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"openingId":"2414855738","pos":"rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [6] {"pos":"rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [8] {"a":"d2d4","b":"d2d3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [9] {"level":4,"percent":34.003081470301545,"pos":"rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [10] {"level":4,"percent":79.71046090786203,"pos":"rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d6d5"} [11] {"pos":"rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d6d5"}

## Posizione 118: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6

- FEN: `r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +1.42: Nc3 Be6 d4 Bb4 Qd3 O-O f3 b5 a3 Be7
  - +1.41: Qe2 Bc5 h3 O-O d3 Re8 g3 a5 Bg2 Qd6
  - +1.38: d3 Qe7 Qe2 Be6 Bd2 h5 a3 O-O-O Nc3 Kb8
  - +1.31: Qf3 Be6 Nc3 Qe7 Qe3 Ng4 Qe2 O-O-O h3 Nf6
  - +1.22: f3 Be6 Qe2 Bc5 c3 O-O d4 Be7 Qc2 c5
- Fascia: 47991 partite; vince il Bianco 48.9%, patta 4.1%, vince il Nero 47.0%
- Mosse più giocate: d3 49.9%, Nc3 28.4%, e5 13.6%, f3 2.3%, Bc4 1.8%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in c3 [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in c3 [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d1e2]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 36,4% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:f8c5]]: la trovi nel 92% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c8e6]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d1e2","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":36.40350877192983,"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":3,"percent":92.0176409943106,"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [9] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c8e6"} [10] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8e6"}

## Posizione 119: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6 4. Bxc6 bxc6

- FEN: `r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.19: O-O Bg7 Re1 Qc7 h3 d6 d3 e5 c3 Nf6
  - +0.13: d4 Bg7 dxc5 Qa5+ Nbd2 Qxc5 O-O d6 Re1 Nf6
  - +0.07: d3 Bg7 O-O e5 a3 a5 Be3 d6 Nbd2 Ne7
  - 0.00: a3 Bg7 O-O Nf6 e5 Nd5 Re1 O-O d3 d6
  - -0.04: h3 Bg7 O-O e5 c3 Ne7 d4 cxd4 cxd4 exd4
- Fascia: 9668 partite; vince il Bianco 51.0%, patta 6.4%, vince il Nero 42.6%
- Mosse più giocate: O-O 41.4%, d4 17.9%, d3 14.8%, c3 6.5%, Nc3 6.2%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 32,4% delle partite [[f:5]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'86,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d2d4","distacco":"minimo","pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":32.40902376796026,"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":3,"percent":86.83937823834196,"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f8g7"}

## Posizione 120: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6 4. Bxc6 dxc6

- FEN: `r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.50: O-O Nf6 d3 Bg7 h3 Nd7 Nc3 e5 Bg5 f6
  - +0.47: d3 Nf6 h3 Bg7 O-O Nd7 Nc3 a5 Rb1 Nf8
  - +0.41: a4 a5 d3 Bg7 h3 Qc7 Na3 b6 Qe2 Nf6
- Fascia: 6253 partite; vince il Bianco 46.2%, patta 7.4%, vince il Nero 46.4%
- Mosse più giocate: O-O 35.4%, d3 24.3%, d4 10.2%, h3 9.8%, c3 5.9%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d3]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nel 35,4% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:f8g7]]: la trovi nel 91% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:7]], che attacca il pedone in e4 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d2d3","distacco":"minimo","pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":35.3750199904046,"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":91.04882459312839,"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8f6"} [8] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g8f6"}

## Posizione 121: 1. e4 c5 2. Nf3 Nc6 3. Bb5 e6 4. O-O Nge7

- FEN: `r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-cloud-eval`:
  - +0.32: Re1 h6 h3 Nd4 Nxd4 cxd4 c3 a6 Bf1 Nc6
  - +0.30: d4 cxd4 Nxd4 Ng6 Be2 Be7 c4 O-O Nc3 Nxd4
  - +0.20: Nc3 a6 Bxc6 Nxc6 d4 cxd4 Nxd4 Nxd4 Qxd4 b5
  - +0.11: c3 a6 Ba4 b5 Bc2 Bb7 Re1 Rc8 a4 Ng6
  - +0.09: Ba4 a6 c3 b5 Bc2 Bb7 Re1 Rc8 a4 Ng6
- Fascia: 5187 partite; vince il Bianco 51.1%, patta 6.6%, vince il Nero 42.3%
- Mosse più giocate: Re1 35.0%, c3 32.6%, d4 14.8%, Nc3 5.9%, d3 4.3%
- La tua mossa: **Re1** (regola: migliore)
  - Base (mossa): La torre in e1 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: La torre in e1 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1e1]] compare nel 35% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:a7a6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 68,8% delle partite [[f:6]]. L'analisi risponde con [[l:Q:e7g6]] [[f:7]], che controlla la casa e5 al centro [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"r","da":"e1","pezzo":"p","stato":"scoperto"},"pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [2] {"pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [4] {"a":"f1e1","b":"d2d4","distacco":"minimo","pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":35.02988239830345,"pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [6] {"level":4,"percent":68.83259911894272,"pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e7g6"} [8] {"kind":"controlla-centro","params":{"case":"e5","da":"g6","pezzo":"n"},"pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"e7g6"}

## Posizione 122: 1. e4 c5 2. Nf3 Nc6 3. Bb5 d6 4. O-O Bd7

- FEN: `r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.34: Re1 a6 Bxc6 Bxc6 d4 cxd4 Nxd4 Rc8 c4 g6
  - +0.20: c3 a6 Ba4 Nf6 d4 cxd4 cxd4 Nxe4 d5 Ne5
  - +0.14: Bc4 Nf6 Re1 Bg4 h3 Bxf3 Qxf3 e6 c3 Be7
  - +0.13: a4 Nf6 Re1 Rc8 c3 a6 Bf1 e5 h3 Be7
  - +0.03: d4 cxd4 Nxd4 g6 Re1 Bg7 Nf3 Nf6 a4 O-O
- Fascia: 5934 partite; vince il Bianco 53.7%, patta 7.0%, vince il Nero 39.4%
- Mosse più giocate: Re1 39.2%, c3 29.4%, d4 10.9%, Nc3 5.5%, Bxc6 4.9%
- La tua mossa: **Re1** (regola: migliore)
  - Base (mossa): La torre in e1 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: La torre in e1 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c2c3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1e1]] compare nel 39,2% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e7e5]]: la trovi nel 27,3% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:a7a6]] [[f:7]], che attacca l'alfiere in b5 [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"r","da":"e1","pezzo":"p","stato":"scoperto"},"pos":"r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [2] {"pos":"r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [4] {"a":"f1e1","b":"c2c3","distacco":"minimo","pos":"r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":39.164138860802154,"pos":"r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [6] {"level":4,"percent":27.33534222987516,"pos":"r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"e7e5"} [7] {"pos":"r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"a7a6"} [8] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"a6","perche":"vale-di-piu","pezzo":"b"},"pos":"r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"a7a6"}

## Posizione 123: 1. e4 c5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 bxc6

- FEN: `r1bqkbnr/3ppppp/p1p5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.46: Qe2 g6 e5 Nh6 b3 Bg7 Nc3 Nf5 Bb2 Nd4
  - +0.44: O-O e6 d3 Ne7 e5 Nf5 Bf4 f6 Nbd2 d6
  - +0.34: b3 f6 O-O e5 Nh4 g6 f4 exf4 d4 Nh6
  - +0.34: Nc3 Qc7 d4 cxd4 Qxd4 d6 e5 d5 Na4 e6
  - +0.30: d3 d6 e5 f6 exd6 exd6 O-O Ne7 Re1 Kf7
- Fascia: 14112 partite; vince il Bianco 54.2%, patta 5.5%, vince il Nero 40.3%
- Mosse più giocate: O-O 54.6%, d3 12.3%, d4 9.5%, c4 6.2%, Nc3 6.1%
- La tua mossa: **Qe2** (regola: migliore)
  - Base (mossa): La donna in e2 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La donna in e2 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e1g1]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d1e2]] si gioca nello 0,1% dei casi [[f:5]]. Per l'analisi la risposta è [[l:Q:g7g6]] [[f:6]], che lasciando g7 apre la strada all'alfiere in f8 [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"q","da":"e2","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/3ppppp/p1p5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1e2"} [2] {"pos":"r1bqkbnr/3ppppp/p1p5/2p5/4P3/5N2/PPPPQPPP/RNB1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/3ppppp/p1p5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1e2"} [4] {"a":"d1e2","b":"e1g1","distacco":"minimo","pos":"r1bqkbnr/3ppppp/p1p5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":0.1488095238095238,"pos":"r1bqkbnr/3ppppp/p1p5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"d1e2"} [6] {"pos":"r1bqkbnr/3ppppp/p1p5/2p5/4P3/5N2/PPPPQPPP/RNB1K2R b KQkq -","type":"migliore","uci":"g7g6"} [7] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1bqkbnr/3ppppp/p1p5/2p5/4P3/5N2/PPPPQPPP/RNB1K2R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 124: 1. e4 c5 2. Nf3 Nc6 3. Bb5 Nd4 4. Nxd4 cxd4

- FEN: `r1bqkbnr/pp1ppppp/8/1B6/3pP3/8/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.47: c3 a6 Ba4 Nf6 d3 dxc3 Nxc3 b5 Bb3 Bb7
  - +0.37: O-O a6 Be2 e6 c3 Bc5 Na3 d5 e5 Ne7
  - +0.32: Ba4 e6 O-O a6 c3 Bc5 b4 Bb6 d3 Ne7
  - +0.15: Bc4 e6 O-O Bc5 Qh5 b6 d3 Ne7 Nd2 O-O
  - +0.11: Qf3 a6 Bc4 e6 d3 b5 Bb3 Bb7 O-O Bd6
- Fascia: 15482 partite; vince il Bianco 50.2%, patta 5.2%, vince il Nero 44.6%
- Mosse più giocate: O-O 49.2%, c3 24.9%, d3 14.2%, Bc4 3.7%, Be2 1.7%
- La tua mossa: **c3** (regola: migliore)
  - Base (mossa): Nel centro il pedone in c3 contesta quello avversario in d4 [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Nel centro il pedone in c3 contesta quello avversario in d4 [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:e1g1]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:c2c3]] si vede nel 24,9% delle partite [[f:6]]. Aspettati [[l:Q:a7a6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 34,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c3"},"pos":"r1bqkbnr/pp1ppppp/8/1B6/3pP3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/pp1ppppp/8/1B6/3pP3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"pos":"r1bqkbnr/pp1ppppp/8/1B6/3pP3/2P5/PP1P1PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/8/1B6/3pP3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c2c3"} [5] {"a":"c2c3","b":"e1g1","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/8/1B6/3pP3/8/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":24.89342462214184,"pos":"r1bqkbnr/pp1ppppp/8/1B6/3pP3/8/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"c2c3"} [7] {"level":4,"percent":34.93381780430833,"pos":"r1bqkbnr/pp1ppppp/8/1B6/3pP3/2P5/PP1P1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"r1bqkbnr/pp1ppppp/8/1B6/3pP3/2P5/PP1P1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 125: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.35: Nxd4 a6 f3 e5 Nb3 Be7 Be3 Be6 Qd2 O-O
  - 0.00: Qxd4 Nc6 Qd3 g6 Be2 Bg7 Nd5 O-O c3 Nh5
  - -0.20: Bb5+ Bd7 Bxd7+ Nbxd7 Qxd4 a6 e5 Nxe5 Nxe5 dxe5
  - -1.41: Nd5 Nxd5 exd5 Qa5+ Qd2 Qxd5 Nxd4 Nc6 Nb5 Qxd2+
  - -1.52: Ne2 e5 c3 Nxe4 cxd4 Nc6 Nc3 Qa5 d5 Nxc3
- Fascia: 14953 partite; vince il Bianco 45.5%, patta 5.8%, vince il Nero 48.7%
- Mosse più giocate: Nxd4 88.2%, Qxd4 11.5%, Bb5+ 0.2%, Be3 0.0%, Nb5 0.0%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d1d4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:f3d4]] compare nel 78,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:a7a6]], compare nel 37,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 126: 1. e4 c5 2. Nf3 d6 3. Nc3 Nc6 4. d4 cxd4

- FEN: `r1bqkbnr/pp2pppp/2np4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.34: Nxd4 Nf6 Bg5 e6 Qd2 a6 O-O-O Bd7 f3 Nxd4
  - -1.00: Ne2 e5 Ng3 d5 exd5 Qxd5 Bd3 Nf6 O-O Bg4
  - -1.10: Nb1 Nf6 Bd3 e5 O-O Be7 c3 d5 Bb5 Bg4
- Fascia: 14143 partite; vince il Bianco 48.5%, patta 5.9%, vince il Nero 45.6%
- Mosse più giocate: Nxd4 99.8%, Qxd4 0.1%, Nb5 0.0%, Nd5 0.0%, Bb5 0.0%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c3e2]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:f3d4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 99,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 36,2% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:a7a6]] [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pp2pppp/2np4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/pp2pppp/2np4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkbnr/pp2pppp/2np4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp2pppp/2np4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"c3e2","distacco":"sensibile","pos":"r1bqkbnr/pp2pppp/2np4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":99.80909283744609,"pos":"r1bqkbnr/pp2pppp/2np4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":4,"percent":36.191480017566974,"pos":"r1bqkbnr/pp2pppp/2np4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"r1bqkbnr/pp2pppp/2np4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 127: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4 cxd4

- FEN: `rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.35: Nxd4 Nf6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 h5
  - +0.25: Qxd4
  - -0.49: Nb1 e5 c3 Nf6 cxd4 Nxe4 Bd3 Nf6 dxe5 dxe5
  - -0.75: Ne2 e5 c3 Nf6 Bg5 Be7 Bxf6 Bxf6 cxd4 exd4
  - -1.13: Nd5 e6 Nf4 Nf6 Bd3 Nbd7 O-O Nc5 Re1 e5
- Fascia: 4131 partite; vince il Bianco 47.7%, patta 5.9%, vince il Nero 46.4%
- Mosse più giocate: Nxd4 89.3%, Qxd4 10.7%, Be3 0.0%, Nd5 0.0%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d1d4]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f3d4]] compare nell'80,6% delle partite [[f:6]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 35,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":80.59364170558987,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":3,"percent":35.59879419018909,"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 128: 1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 a6

- FEN: `rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.42: Bd3 d5 exd5 Qxd5 O-O Nc6 Nxc6 Qxc6 Nc3 Nf6
  - +0.33: c4 Nf6 Nc3 Bb4 Qd3 d5 exd5 exd5 Be2 O-O
  - +0.28: Nc3 Nc6 Bf4 d6 Nxc6 bxc6 Be2 e5 Bg3 Rb8
- Fascia: 91452 partite; vince il Bianco 45.1%, patta 5.8%, vince il Nero 49.2%
- Mosse più giocate: Nc3 51.4%, c4 16.8%, Bd3 11.0%, Bc4 4.0%, Be3 4.0%
- La tua mossa: **Bd3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Kan Variation, Modern Variation» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:f1d3]] compare nell'11% delle partite tra giocatori da 1800 a 2199 [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:d8c7]], che compare nel 31,3% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:d7d5]] [[f:10]], che sfida il pedone in e4 [[f:11]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"b","da":"d3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"openingId":"841dd4d91e","pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1d3"} [7] {"a":"f1d3","b":"c2c4","distacco":"minimo","pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":10.950006560818789,"pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1d3"} [9] {"level":4,"percent":31.286026634863845,"pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"d8c7"} [10] {"pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7d5"} [11] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 129: 1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 Nc6

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.33: Nc3 a6 Be3 Nf6 a3 Qc7 f4 d5 e5 Ne4
  - +0.26: Nb5 d6 c4 Nf6 N1c3 a6 Na3 Qa5 Bd2 Be7
  - +0.18: a3 Nf6 Nc3 Be7 Be3 O-O Be2 d5 exd5 exd5
  - +0.18: Qd3 Nf6 Nc3 d5 exd5 Nb4 Qg3 Bc5 a3 Nbxd5
  - +0.16: Bf4 d6 Nxc6 bxc6 Bd3 Rb8 O-O Rxb2 Nd2 Rb7
- Fascia: 128203 partite; vince il Bianco 47.4%, patta 6.0%, vince il Nero 46.7%
- Mosse più giocate: Nc3 48.3%, Nxc6 15.0%, Be3 9.8%, c4 7.6%, Nb5 5.2%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Da c3 il cavallo protegge il pedone in e4, che prima era senza protezione [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Taimanov» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:d4b5]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 48,3% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:a7a6]], compare nel 25,5% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"83eb6001e7","pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"d4b5","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":48.27032128733337,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"level":4,"percent":25.542342342342344,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [10] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 130: 1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 Nf6

- FEN: `rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.29: Nc3 Nc6 Nxc6 bxc6 e5 Nd5 Ne4 Qc7 f4 Qb6
  - +0.23: Bd3 Nc6 Nxc6 bxc6 Bf4 d5 Nd2 g6 c3 Nh5
  - +0.14: Nd2 d5 exd5 Qxd5 Nb5 Qd8 Nc4 Nd5 Qh5 Be7
- Fascia: 53406 partite; vince il Bianco 43.6%, patta 6.3%, vince il Nero 50.2%
- Mosse più giocate: Nc3 75.5%, Bd3 11.7%, e5 5.2%, f3 3.3%, Bg5 3.0%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:f1d3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 75,5% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:b8c6]], compare nel 51,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"f1d3","distacco":"minimo","pos":"rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":75.54581882185522,"pos":"rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":4,"percent":51.25950002389943,"pos":"rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 131: 1. e4 c5 2. Nf3 g6 3. d4 cxd4 4. Nxd4 Bg7

- FEN: `rnbqk1nr/pp1pppbp/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.39: c4 d6 Be2 Nc6 Be3 Nxd4 Bxd4 Bxd4 Qxd4 Qa5+
  - +0.23: Nc3 Nc6 Be3 Nf6 Bc4 O-O Bb3 d5 exd5 Na5
  - +0.17: Be3 Nf6 Nc3 Nc6 Bc4 O-O Bb3 d5 exd5 Na5
  - +0.04: Be2 Nf6 Nc3 O-O Be3 Nc6 O-O d5 exd5 Nxd5
  - 0.00: f3 Nc6 Nb3 Nf6 Nc3 O-O Be3 d5 Nxd5 Nxd5
- Fascia: 37388 partite; vince il Bianco 46.4%, patta 6.2%, vince il Nero 47.3%
- Mosse più giocate: Nc3 43.6%, Be3 25.4%, c4 12.5%, c3 10.2%, Bc4 4.7%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Da c4 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la preferisce alla mossa [[l:P:b1c3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:c2c4]] si vede nel 12,5% delle partite [[f:6]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 74,8% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"p"},"pos":"rnbqk1nr/pp1pppbp/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk1nr/pp1pppbp/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [3] {"pos":"rnbqk1nr/pp1pppbp/6p1/8/2PNP3/8/PP3PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk1nr/pp1pppbp/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"b1c3","distacco":"piccolo","pos":"rnbqk1nr/pp1pppbp/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":12.495988017545736,"pos":"rnbqk1nr/pp1pppbp/6p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [7] {"level":4,"percent":74.8313715117048,"pos":"rnbqk1nr/pp1pppbp/6p1/8/2PNP3/8/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqk1nr/pp1pppbp/6p1/8/2PNP3/8/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 132: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7

- FEN: `rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.39: f4 c5 Nf3 cxd4 Nb5 Qa5+ Bd2 Qb6 Nbxd4 Nc6
  - +0.24: Be3 c5 f4 cxd4 Qxd4 Nc6 Qd2 f6 exf6 Nxf6
  - +0.14: Nce2 c5 c3 Nc6 Nf3 Be7 a3 O-O Nf4 Qa5
- Fascia: 69278 partite; vince il Bianco 46.7%, patta 5.2%, vince il Nero 48.1%
- Mosse più giocate: f4 48.9%, Nf3 25.4%, Nce2 10.9%, Bd3 4.2%, Bb5 2.4%
- La tua mossa: **f4** (regola: migliore)
  - Base (mossa): Il pedone in f4 difende il pedone in e5, che il cavallo in d7 attacca [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il pedone in f4 difende il pedone in e5, che il cavallo in d7 attacca [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1e3]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:f2f4]] compare nel 25,6% delle partite tra giocatori da 1400 a 1799 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:c7c5]], che compare nel 77,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:f8e7]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d7","casa":"e5","chi":"n","con":"p","da":"f4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"} [2] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f2f4"} [4] {"a":"f2f4","b":"c1e3","distacco":"minimo","pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":25.588006708389578,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f2f4"} [6] {"level":3,"percent":77.38907849829351,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [7] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8e7"} [8] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 133: 1. e4 e6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.64: Nxf6+ gxf6 Nf3 Nc6 Bc4 Rg8 Bf4 Bd7 Bg3 Ne7
  - +0.28: Bd3 Nbd7 Nxf6+ Nxf6 Nf3 c5 Be3 Qc7 Qe2 Bd7
  - +0.11: Bg5 Nbd7 Nf3 h6 Nxf6+ Nxf6 Be3 Bd6 Bd3 O-O
  - +0.04: Qd3 Nbd7 Nf3 Be7 Bf4 Nd5 Bd2 b6 O-O-O Bb7
  - 0.00: Bb5+ Bd7 Nxf6+ Qxf6 Bxd7+ Nxd7 Nf3 Bd6 Qe2 Qf5
- Fascia: 33705 partite; vince il Bianco 52.9%, patta 6.5%, vince il Nero 40.6%
- Mosse più giocate: Nxf6+ 37.2%, Bg5 31.4%, Bd3 13.8%, Ng3 10.1%, Ng5 4.1%
- La tua mossa: **Nxf6+** (regola: migliore)
  - Base (mossa): Il Bianco prende in f6 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco prende in f6 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f1d3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:e4f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 37,2% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:d8f6]]: la trovi nel 91,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:g7f6]] [[f:8]], che prende il cavallo in f6 senza che si possa riprendere [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4f6"} [2] {"kind":"scacco","params":{"da":"f6","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4f6"} [3] {"pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4f6"} [5] {"a":"e4f6","b":"f1d3","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":37.15769173713099,"pos":"rnbqkb1r/ppp2ppp/4pn2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4f6"} [7] {"level":4,"percent":91.74920127795528,"pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d8f6"} [8] {"pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g7f6"} [9] {"kind":"cattura","params":{"casa":"f6","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g7f6"}

## Posizione 134: 1. e4 e6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7

- FEN: `r1bqkbnr/pppn1ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.34: Bd3 Ngf6 c3 Be7 Qe2 c5 Nf3 Nxe4 Bxe4 Qc7
  - +0.29: Nf3 Ngf6 Nxf6+ Nxf6 Be3 Ng4 Qe2 Nxe3 Qxe3 Qd5
  - +0.28: Be3 Ndf6 Nxf6+ Nxf6 Nf3 Ng4 Qe2 Nxe3 Qxe3 Qd5
  - +0.26: c3 Ngf6 Bd3 Be7 Nf3 c5 Qe2 Nxe4 Bxe4 Qc7
  - +0.18: g3 Be7 Bg2 Ngf6 Nxf6+ Bxf6 Nf3 O-O O-O e5
- Fascia: 30884 partite; vince il Bianco 46.5%, patta 8.7%, vince il Nero 44.8%
- Mosse più giocate: Nf3 69.5%, Bd3 12.0%, c3 4.2%, c4 2.2%, Bb5 2.1%
- La tua mossa: **Bd3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3: da lì difende il cavallo in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3: da lì difende il cavallo in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. La mossa [[l:P:f1d3]] compare nel 12% delle partite tra giocatori da 1800 a 2199 [[f:6]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 92% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"b","da":"d3","pezzo":"n","stato":"scoperto"},"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1d3"} [3] {"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/3B4/PPP2PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1d3"} [5] {"a":"f1d3","b":"g1f3","distacco":"minimo","pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":12.02564434658723,"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f1d3"} [7] {"level":4,"percent":92.04575685022613,"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/3B4/PPP2PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/3B4/PPP2PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 135: 1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5

- FEN: `rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.46: a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Bd3 cxd4 Ne2 dxc3
  - +0.20: Bd2 Ne7 a3 Bxc3 bxc3 Qc7 Bd3 Bd7 a4 Nbc6
  - +0.12: Nf3 Ne7 a3 Bxc3+ bxc3 b6 Bb5+ Bd7 Bd3 Bc8
- Fascia: 23556 partite; vince il Bianco 50.6%, patta 5.5%, vince il Nero 43.9%
- Mosse più giocate: a3 69.8%, Nf3 10.0%, Bd2 5.9%, Be3 3.6%, Qg4 3.4%
- La tua mossa: **a3** (regola: migliore)
  - Base (mossa): Il pedone in a3 attacca l'alfiere in b4, che vale più del pedone [[f:1]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in a3 attacca l'alfiere in b4, che vale più del pedone [[f:1]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c1d2]], resta poco indietro [[f:4]][[f:5]]. [[l:P:a2a3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 69,8% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:b4c3]], che compare nel 60,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:b4a5]] [[f:8]], che mette al sicuro l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b4","con":"p","da":"a3","perche":"vale-di-piu","pezzo":"b"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"a2a3"} [2] {"openingId":"f0fe528d65","pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","type":"nome"} [3] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"a2a3"} [5] {"a":"a2a3","b":"c1d2","distacco":"piccolo","pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":69.82934284258788,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"a2a3"} [7] {"level":4,"percent":60.068093385214006,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b4c3"} [8] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b4a5"} [9] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"a3","con":"p","da":"b4","pezzo":"b"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b4a5"}

## Posizione 136: 1. e4 e6 2. d4 d5 3. Nc3 c5 4. exd5 exd5

- FEN: `rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.92: dxc5 Bxc5 Bb5+ Nd7 Qxd5 Qe7+ Qe4 a6 Be2 Ngf6
  - +0.87: Bb5+ Nc6 dxc5 Be6 Be3 Nh6 Bd4 Nf5 Nf3 Be7
  - +0.40: Nge2 Nf6 Be3 c4 Bg5 Nbd7 g3 h6 Bf4 Bb4
  - +0.32: Be3 c4 a3 Na6 g3 Nc7 Bg2 Bd6 Nge2 Ne7
  - +0.25: Bf4 Nf6 Nb5 Na6 Nf3 Be7 Be2 O-O O-O Bd7
- Fascia: 10870 partite; vince il Bianco 58.5%, patta 5.2%, vince il Nero 36.4%
- Mosse più giocate: dxc5 53.1%, Nf3 22.0%, Bb5+ 18.3%, Be3 2.9%, Bf4 1.0%
- La tua mossa: **dxc5** (regola: migliore)
  - Base (mossa): Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1b5]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:d4c5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 43,3% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:f8c5]], compare nel 71,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d4c5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d4c5"} [3] {"pos":"rnbqkbnr/pp3ppp/8/2Pp4/8/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d4c5"} [5] {"a":"d4c5","b":"f1b5","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":43.30708661417323,"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4c5"} [7] {"level":3,"percent":71.25506072874494,"pos":"rnbqkbnr/pp3ppp/8/2Pp4/8/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [8] {"pos":"rnbqkbnr/pp3ppp/8/2Pp4/8/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8c5"}

## Posizione 137: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6

- FEN: `rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.31: Nxf6+ exf6 c3 Bd6 Bd3 O-O Ne2 Nd7 Qc2 h6
  - +0.13: Qd3 Nxe4 Qxe4 Qd5 Bd3 Qxe4+ Bxe4 g6 Nf3 Be6
  - 0.00: Nc3 Bf5 Bd3 Bxd3 Qxd3 e6 Nf3 Be7 O-O O-O
- Fascia: 155477 partite; vince il Bianco 48.1%, patta 6.7%, vince il Nero 45.2%
- Mosse più giocate: Nxf6+ 57.9%, Ng5 17.0%, Ng3 16.9%, Bd3 2.8%, f3 1.8%
- La tua mossa: **Nxf6+** (regola: migliore)
  - Base (mossa): Il Bianco prende in f6 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco prende in f6 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:d1d3]], resta poco indietro [[f:4]][[f:5]]. [[l:P:e4f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 55,5% delle partite [[f:6]]. Aspettati [[l:Q:e7f6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 96,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4f6"} [2] {"kind":"scacco","params":{"da":"f6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4f6"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4f6"} [5] {"a":"e4f6","b":"d1d3","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":55.46311534465368,"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4f6"} [7] {"level":3,"percent":96.73391232989127,"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7f6"} [8] {"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7f6"}

## Posizione 138: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5

- FEN: `rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3
  - +0.12: Nc5 b6 Nb3 Nf6 Nf3 a5 g3 a4 Nbd2 e6
  - +0.09: Qf3 e6 c3 Nd7 Bd3 Bg6 Qe2 Ngf6 Nf3 Nxe4
- Fascia: 109226 partite; vince il Bianco 50.3%, patta 6.5%, vince il Nero 43.2%
- Mosse più giocate: Ng3 77.0%, Ng5 11.5%, Bd3 3.5%, f3 2.8%, Nc3 2.0%
- La tua mossa: **Ng3** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco dell'alfiere in f5: in g3 è al sicuro, e da lì attacca l'alfiere in f5, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco dell'alfiere in f5: in g3 è al sicuro, e da lì attacca l'alfiere in f5, che nessun pezzo protegge [[f:1]][[f:2]]. Da g3 il cavallo controlla la casa e4 al centro [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e4c5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e4g3]] compare nel 48,1% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:f5g6]], compare nel 92,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"g3","attaccante":"f5","con":"b","da":"e4","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4g3"} [2] {"kind":"attacca","params":{"casa":"f5","con":"n","da":"g3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4g3"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"g3","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4g3"} [4] {"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4g3"} [6] {"a":"e4g3","b":"e4c5","distacco":"minimo","pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":48.110781780412424,"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4g3"} [8] {"level":3,"percent":92.49390846229832,"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f5g6"} [9] {"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f5g6"}

## Posizione 139: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nd7

- FEN: `r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.22: c3 Ngf6 Nxf6+ Nxf6 Nf3 Bg4 h3 Bxf3 Qxf3 Qd5
  - +0.22: Nf3 Ngf6 Nxf6+ Nxf6 c3 Bg4 h3 Bxf3 Qxf3 Qd5
  - +0.18: Ng5 Ngf6 Bd3 e6 N1f3 Bd6 Qe2 h6 Ne4 Nxe4
  - +0.17: Bd3 Ngf6 Ng5 e6 N1f3 Bd6 Qe2 h6 Ne4 Nxe4
  - +0.17: Bc4 Ngf6 Qe2 Nxe4 Qxe4 Nf6 Qd3 b5 Bb3 Bb7
- Fascia: 25198 partite; vince il Bianco 48.4%, patta 8.1%, vince il Nero 43.5%
- Mosse più giocate: Nf3 52.9%, Bc4 11.5%, Qe2 9.7%, Ng5 7.6%, Bd3 6.7%
- La tua mossa: **c3** (regola: migliore)
  - Base (mossa): Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:c2c3]] compare nel 3,7% delle partite tra giocatori da 1800 a 2199 [[f:5]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 93,3% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/2P5/PP3PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c2c3"} [4] {"a":"c2c3","b":"g1f3","distacco":"minimo","pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":3.6510834193189936,"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c2c3"} [6] {"level":4,"percent":93.32615715823465,"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/2P5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 140: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. Nf3 Nf6

- FEN: `rnb1kb1r/ppp1pppp/5n2/q7/8/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.55: d4 Bf5 Ne5 c6 Bc4 e6 g4 Bg6 h4 Nbd7
  - +0.41: Be2 c6 O-O Bf5 Nh4 Bg6 d3 e6 g3 Bc5
  - +0.40: Bc4 Bf5 d4 Nbd7 Bd2 c6 Qe2 Qc7 O-O-O e6
  - +0.31: a3 c6 d4 Bf5 Nh4 Bg4 Qd2 Nbd7 h3 Bh5
  - +0.23: h3 e6 d4 c5 dxc5 Bxc5 Bd3 Bd7 O-O Bc6
- Fascia: 34177 partite; vince il Bianco 45.6%, patta 5.5%, vince il Nero 48.9%
- Mosse più giocate: d4 36.1%, Bc4 30.8%, Be2 12.7%, d3 8.1%, h3 4.2%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d2d4]] compare nel 36,1% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:c8g4]], che compare nel 49,9% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c7c6]] [[f:9]], che controlla la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnb1kb1r/ppp1pppp/5n2/q7/8/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnb1kb1r/ppp1pppp/5n2/q7/8/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnb1kb1r/ppp1pppp/5n2/q7/8/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnb1kb1r/ppp1pppp/5n2/q7/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kb1r/ppp1pppp/5n2/q7/8/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"f1e2","distacco":"minimo","pos":"rnb1kb1r/ppp1pppp/5n2/q7/8/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":36.12663487140475,"pos":"rnb1kb1r/ppp1pppp/5n2/q7/8/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"level":4,"percent":49.94119184526921,"pos":"rnb1kb1r/ppp1pppp/5n2/q7/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8g4"} [9] {"pos":"rnb1kb1r/ppp1pppp/5n2/q7/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c7c6"} [10] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnb1kb1r/ppp1pppp/5n2/q7/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c7c6"}

## Posizione 141: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. Nf3 Bg4

- FEN: `rn2kbnr/ppp1pppp/8/q7/6b1/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.80: h3 Bh5 g4 Bg6 b4 Qb6 Bg2 e6 Rb1 c6
  - +0.47: d4 Nc6 Bb5 O-O-O Bxc6 bxc6 Qd3 c5 Be3 Bxf3
  - +0.42: a3 Nc6 h3 Bxf3 Qxf3 Qe5+ Qe3 e6 b4 a5
- Fascia: 22045 partite; vince il Bianco 45.9%, patta 6.1%, vince il Nero 48.0%
- Mosse più giocate: Be2 52.4%, h3 16.1%, d4 15.1%, Bc4 11.1%, d3 1.9%
- La tua mossa: **h3** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in h3 mette sotto tiro l'alfiere in g4, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]].
  - Approfondita: Con questa mossa il pedone in h3 mette sotto tiro l'alfiere in g4, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:d2d4]], resta poco indietro [[f:3]][[f:4]]. La mossa [[l:P:h2h3]] compare nel 16,1% delle partite tra giocatori da 1800 a 2199 [[f:5]]. Aspettati soprattutto [[l:Q:g4h5]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 70,7% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g4f3]] [[f:7]], che prende il cavallo in f3 [[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"h3","perche":"vale-di-piu","pezzo":"b"},"pos":"rn2kbnr/ppp1pppp/8/q7/6b1/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"h2h3"} [2] {"pos":"rn2kbnr/ppp1pppp/8/q7/6b1/2N2N1P/PPPP1PP1/R1BQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"pos":"rn2kbnr/ppp1pppp/8/q7/6b1/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [4] {"a":"h2h3","b":"d2d4","distacco":"piccolo","pos":"rn2kbnr/ppp1pppp/8/q7/6b1/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":16.103424812882743,"pos":"rn2kbnr/ppp1pppp/8/q7/6b1/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"h2h3"} [6] {"level":4,"percent":70.70764025937412,"pos":"rn2kbnr/ppp1pppp/8/q7/6b1/2N2N1P/PPPP1PP1/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4h5"} [7] {"pos":"rn2kbnr/ppp1pppp/8/q7/6b1/2N2N1P/PPPP1PP1/R1BQKB1R b KQkq -","type":"migliore","uci":"g4f3"} [8] {"kind":"cattura","params":{"casa":"f3","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rn2kbnr/ppp1pppp/8/q7/6b1/2N2N1P/PPPP1PP1/R1BQKB1R b KQkq -","type":"effetto","uci":"g4f3"}

## Posizione 142: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qd8 4. d4 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.61: Nf3 e6 Bg5 Be7 Bd3 O-O Qe2 Nc6 O-O-O Nd5
  - +0.48: Be3 e6 Qf3 Nc6 O-O-O Bd7 Nge2 Nb4 Nf4 Bd6
  - +0.46: Bf4 Nc6 Nf3 e6 Qd2 a6 O-O-O Bb4 Qe3 Ne7
  - +0.35: Bc4 a6 Nf3 b5 Bd3 Bb7 Qe2 e6 Bg5 Nbd7
- Fascia: 34433 partite; vince il Bianco 50.6%, patta 6.9%, vince il Nero 42.5%
- Mosse più giocate: Nf3 55.6%, Bc4 16.4%, Bg5 6.5%, h3 5.7%, Bf4 5.0%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del cavallo in f3 [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in d4, sotto il tiro della donna in d8, riceve la difesa del cavallo in f3 [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1e3]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 55,6% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:c8g4]], che compare nel 37,1% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e7e6]] [[f:9]], che controlla la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"c1e3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":55.57459413934307,"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":37.120062131535285,"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8g4"} [9] {"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 143: 1. e4 d5 2. exd5 Nf6 3. d4 Nxd5 4. Nf3 Bg4

- FEN: `rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.67: Be2 e6 O-O Nb6 h3 Bh5 a4 a5 Ne5 Bxe2
  - +0.64: c4 Bxf3 Qxf3 Nb4 Qb3 e5 d5 a5 a3 N4a6
  - +0.48: h3 Bxf3 Qxf3 e6 Qb3 Nb6 a4 Qd5 Nd2 a5
  - +0.36: a3 e6 c4 Nb6 Nbd2 Be7 Qb3 c5 dxc5 Bxc5
  - +0.27: Bb5+ c6 Be2 e6 O-O Bd6 Re1 Bf5 Bg5 Be7
- Fascia: 16885 partite; vince il Bianco 52.3%, patta 6.1%, vince il Nero 41.6%
- Mosse più giocate: Be2 54.5%, c4 17.5%, h3 11.0%, Bc4 8.7%, c3 3.2%
- La tua mossa: **Be2** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c4]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f1e2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 54,5% delle partite [[f:6]]. Aspettati [[l:Q:e7e6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 57,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"f1","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1e2"} [3] {"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP1BPPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1e2"} [5] {"a":"f1e2","b":"c2c4","distacco":"minimo","pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":54.54545454545454,"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1e2"} [7] {"level":4,"percent":57.07085979235964,"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP1BPPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP1BPPP/RNBQK2R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 144: 1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. f3 Bf5

- FEN: `rn1qkb1r/ppp1pppp/5n2/3P1b2/3P4/5P2/PPP3PP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +1.04: g4 Bg6 c4 c5 h4 h5 g5 Nfd7 Bd3 Bxd3
  - +0.54: Bb5+ c6 dxc6 Nxc6 c3 e6 Ne2 Be7 Nd2 O-O
  - +0.33: c4 e6 Nc3 exd5 g4 Be6 g5 Ng8 Nge2 Nc6
- Fascia: 7865 partite; vince il Bianco 43.1%, patta 4.2%, vince il Nero 52.7%
- Mosse più giocate: c4 48.0%, g4 21.4%, Bd3 10.7%, Bb5+ 8.6%, Nc3 6.7%
- La tua mossa: **g4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in g4 mette sotto tiro l'alfiere in f5, che vale più del pedone [[f:1]]. Lasciando g2, la mossa apre la strada all'alfiere in f1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Con questa mossa il pedone in g4 mette sotto tiro l'alfiere in f5, che vale più del pedone [[f:1]]. Lasciando g2, la mossa apre la strada all'alfiere in f1 [[f:2]]. Il pedone in g4 controlla la casa h5: se il cavallo in f6 si mette lì, può essere preso [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Portuguese Gambit, Correspondence Refutation» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. È la prima scelta dell'analisi: la seconda, [[l:P:f1b5]], resta poco indietro [[f:6]][[f:7]]. Tra giocatori da 1800 a 2199 [[l:P:g2g4]] si vede nel 21,4% delle partite [[f:8]]. Aspettati [[l:Q:f5g6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 94,1% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f5","con":"p","da":"g4","perche":"vale-di-piu","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P4/5P2/PPP3PP/RNBQKBNR w KQkq -","type":"effetto","uci":"g2g4"} [2] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P4/5P2/PPP3PP/RNBQKBNR w KQkq -","type":"effetto","uci":"g2g4"} [3] {"kind":"controlla-casa","params":{"casa":"h5","chi":"f6","da":"g4","pezzo":"n"},"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P4/5P2/PPP3PP/RNBQKBNR w KQkq -","type":"effetto","uci":"g2g4"} [4] {"openingId":"1e048fca8a","pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P2P1/5P2/PPP4P/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P2P1/5P2/PPP4P/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P4/5P2/PPP3PP/RNBQKBNR w KQkq -","type":"migliore","uci":"g2g4"} [7] {"a":"g2g4","b":"f1b5","distacco":"piccolo","pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P4/5P2/PPP3PP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":21.424030514939606,"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P4/5P2/PPP3PP/RNBQKBNR w KQkq -","type":"frequenza","uci":"g2g4"} [9] {"level":4,"percent":94.06528189910979,"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P2P1/5P2/PPP4P/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f5g6"} [10] {"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P2P1/5P2/PPP4P/RNBQKBNR b KQkq -","type":"migliore","uci":"f5g6"}

## Posizione 145: 1. e4 d6 2. d4 Nf6 3. Bd3 g6 4. Nf3 Bg7

- FEN: `rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.47: O-O Nc6 h3 e5 c3 h6 Re1 O-O Bc2 a5
  - +0.37: c3 Nbd7 O-O O-O h3 e5 Re1 Re8 d5 a5
  - +0.30: h3 e5 c3 O-O O-O Re8 Re1 Nbd7 Nbd2 b6
  - +0.26: a4 e5 dxe5 dxe5 O-O Nc6 c3 O-O a5 a6
  - +0.23: Nc3 O-O h3 Nc6 Bg5 e5 dxe5 Nxe5 Nxe5 dxe5
- Fascia: 14293 partite; vince il Bianco 48.1%, patta 5.7%, vince il Nero 46.2%
- Mosse più giocate: O-O 46.3%, c3 15.8%, h3 12.5%, Be3 6.7%, Nc3 4.8%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c2c3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nel 46,3% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nell'81,6% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b8d7]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"c2c3","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":46.26040719233191,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":81.6008473293993,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"b8d7"} [8] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"b8d7"}

## Posizione 146: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.15: a6 a4 d6 O-O h6 Re1 a5 Bb5 O-O h3
  - +0.16: O-O O-O d6 Re1 Bb6 h3 h6 Nbd2 a6 b4
  - +0.16: d6 O-O Bb6 Nbd2 h6 Re1 O-O h3 Ne7 a4
  - +0.23: a5 O-O d6 Re1 O-O h3 Ba7 Bb3 h6 Nbd2
  - +0.28: h6 b4 Bb6 a4 a6 O-O O-O Re1 d6 h3
- Fascia: 96596 partite; vince il Bianco 48.9%, patta 5.5%, vince il Nero 45.6%
- Mosse più giocate: d6 40.2%, O-O 22.5%, h6 19.8%, a6 6.4%, d5 4.6%
- Avversario: **d6** (40.2%, 38796 partite, solida)
  - Base (mossa): Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Questa mossa porta alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:a7a6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. La mossa [[l:P:d7d6]] compare nel 28,9% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:h2h3]]: la trovi nel 22,6% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e1g1]] [[f:9]], che arrocca [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"openingId":"aa15c2e561","pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"nome"} [4] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [6] {"a":"a7a6","b":"d7d6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":28.942000106432676,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d7d6"} [8] {"level":3,"percent":22.559417083126693,"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"h2h3"} [9] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [10] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"}
- Avversario: **O-O** (22.5%, 21757 partite, solida)
  - Base (mossa): Il Nero arrocca corto: re in g8 e torre in f8 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il re finisce in g8, la torre in f8 [[f:1]]. L'analisi preferisce [[l:P:a7a6]], con una differenza minima [[f:3]][[f:4]]. La posizione resta in equilibrio [[f:2]]. Qui una possibile continuazione per il Bianco è [[l:Q:e1g1]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"e8g8","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","type":"migliore","uci":"e1g1"}
- Avversario: **h6** (19.8%, 19122 partite, solida)
  - Base (mossa): Ora l'alfiere in c1 non ha più libera la casa g5, controllata dal pedone in h6 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Ora l'alfiere in c1 non ha più libera la casa g5, controllata dal pedone in h6 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi preferisce [[l:P:a7a6]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:h7h6]] si gioca nel 18,9% dei casi [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e1g1]], compare nel 35,4% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g5","chi":"c1","da":"h6","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"h7h6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":3,"percent":18.861052146096583,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"h7h6"} [6] {"level":3,"percent":35.39858121918961,"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 147: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 d6 5. d4

- FEN: `r1bqk1nr/ppp2ppp/2np4/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.42: exd4 cxd4 Bb6 h3 Nf6 O-O Nxe4 Re1 O-O Rxe4
  - +0.45: Bb6 dxe5 Bg4 exd6 Nf6 O-O O-O Bg5 Re8 dxc7
  - +3.62: Nxd4 cxd4 exd4 Nxd4 Nf6 O-O O-O Nc3 Re8 Be3
  - +3.77: Qe7 dxc5 dxc5 Bg5 Nf6 Nbd2 O-O Nf1 h6 Bxf6
- Fascia: 36183 partite; vince il Bianco 52.6%, patta 5.1%, vince il Nero 42.3%
- Mosse più giocate: exd4 94.6%, Bb6 5.1%, Bg4 0.1%, Nf6 0.0%, Be6 0.0%
- Avversario: **exd4** (94.6%, 34243 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c5b6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e5d4]] compare nell'89,6% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:c3d4]], compare nel 92,6% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"e5d4"} [4] {"a":"e5d4","b":"c5b6","distacco":"minimo","pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":89.58419850498339,"pos":"r1bqk1nr/ppp2ppp/2np4/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [6] {"level":3,"percent":92.62495675682601,"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c3d4"} [7] {"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c3d4"}

## Posizione 148: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.15: a6 a4 d6 O-O h6 Re1 a5 Bb5 O-O h3
  - +0.16: O-O O-O d6 Re1 Bb6 h3 h6 Nbd2 a6 b4
  - +0.16: d6 O-O Bb6 Nbd2 h6 Re1 O-O h3 Ne7 a4
  - +0.23: a5 O-O d6 Re1 O-O h3 Ba7 Bb3 h6 Nbd2
  - +0.28: h6 b4 Bb6 a4 a6 O-O O-O Re1 d6 h3
- Fascia: 96596 partite; vince il Bianco 48.9%, patta 5.5%, vince il Nero 45.6%
- Mosse più giocate: d6 40.2%, O-O 22.5%, h6 19.8%, a6 6.4%, d5 4.6%
- Avversario: **d6** (40.2%, 38796 partite, solida)
  - Base (mossa): Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Questa mossa porta alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. La prima scelta dell'analisi è [[l:P:a7a6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. La mossa [[l:P:d7d6]] compare nel 28,9% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:h2h3]]: la trovi nel 22,6% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e1g1]] [[f:9]], che arrocca [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"openingId":"aa15c2e561","pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"nome"} [4] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [6] {"a":"a7a6","b":"d7d6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":28.942000106432676,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d7d6"} [8] {"level":3,"percent":22.559417083126693,"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"h2h3"} [9] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [10] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"}
- Avversario: **O-O** (22.5%, 21757 partite, solida)
  - Base (mossa): Il Nero arrocca corto: re in g8 e torre in f8 [[f:1]]. La posizione è in equilibrio [[f:2]].
  - Approfondita: Il re finisce in g8, la torre in f8 [[f:1]]. L'analisi preferisce [[l:P:a7a6]], con una differenza minima [[f:3]][[f:4]]. La posizione resta in equilibrio [[f:2]]. Qui una possibile continuazione per il Bianco è [[l:Q:e1g1]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"e8g8","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","type":"migliore","uci":"e1g1"}
- Avversario: **h6** (19.8%, 19122 partite, solida)
  - Base (mossa): Ora l'alfiere in c1 non ha più libera la casa g5, controllata dal pedone in h6 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Ora l'alfiere in c1 non ha più libera la casa g5, controllata dal pedone in h6 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi preferisce [[l:P:a7a6]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:h7h6]] si gioca nel 18,9% dei casi [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e1g1]], compare nel 35,4% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g5","chi":"c1","da":"h6","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"a7a6"} [4] {"a":"a7a6","b":"h7h6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":3,"percent":18.861052146096583,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"h7h6"} [6] {"level":3,"percent":35.39858121918961,"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 149: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Be7 5. O-O

- FEN: `r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.05: O-O Re1 d6 a3 Be6 Bxe6 fxe6 b4 a5 b5
  - +0.19: h6 c3 O-O h3 d6 Bb3 Be6 Ba4 Nd7 Re1
  - +0.20: a6 a4 O-O Re1 d6 c3 Be6 Bxe6 fxe6 Nbd2
  - +0.20: d6 c3 O-O a4 h6 a5 a6 Nbd2 Be6 Re1
- Fascia: 23252 partite; vince il Bianco 48.1%, patta 6.6%, vince il Nero 45.3%
- Mosse più giocate: O-O 63.9%, d6 27.5%, h6 4.4%, d5 2.8%, a6 0.7%
- Avversario: **O-O** (63.9%, 14851 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h7h6]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 63,9% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:c2c3]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 35,5% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:f1e1]] [[f:7]], che difende il pedone in e4 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"h7h6","distacco":"minimo","pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":63.86977464304145,"pos":"r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":35.50427235416807,"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"c2c3"} [7] {"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"migliore","uci":"f1e1"} [8] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"f1e1"}

## Posizione 150: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 h6 5. c3

- FEN: `r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.21: Bc5 b4 Bb6 a4 a6 O-O d6 Nbd2 O-O h3
  - +0.22: Be7 O-O O-O Re1 d6 a4 a6 Nbd2 Na5 Bd5
  - +0.24: a6 O-O d6 a4 Be7 Re1 O-O Nbd2 Na5 Ba2
  - +0.25: d6 O-O Be7 Re1 O-O a4 a6 Nbd2 Na5 Ba2
  - +0.31: a5 O-O Be7 a4 d6 Qb3 O-O Re1 Rb8 h3
- Fascia: 22647 partite; vince il Bianco 52.0%, patta 5.0%, vince il Nero 43.0%
- Mosse più giocate: Bc5 38.5%, d6 21.4%, Be7 14.3%, d5 11.1%, a6 9.3%
- Fine della linea: copertura

## Posizione 151: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 d5 5. exd5

- FEN: `r1bqkb1r/ppp2ppp/2n2n2/3Pp3/2B5/3P1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.34: Nxd5 O-O Be7 Re1 f6 d4 Nb6 Bb5 O-O Bxc6
  - +0.95: Nd4 Nxd4 exd4 O-O Be7 Qf3 O-O Bf4 b5 Bxb5
  - +1.40: Na5 Bb5+ c6 dxc6 bxc6 Ba4 Bd6 Nc3 h6 O-O
  - +1.40: Nb4 O-O Nbxd5 Bg5 Be7 Nxe5 O-O Re1 Be6 Nd2
  - +1.43: Ne7 Nxe5 Nexd5 Bg5 c6 O-O Bd6 Re1 O-O d4
- Fascia: 15525 partite; vince il Bianco 51.3%, patta 5.0%, vince il Nero 43.7%
- Mosse più giocate: Nxd5 96.5%, Na5 2.6%, Nd4 0.4%, b5 0.2%, Nb4 0.1%
- Avversario: **Nxd5** (96.5%, 14989 partite, solida)
  - Base (mossa): Con la presa del pedone in d5 il materiale dei due colori torna uguale [[f:1]]. La casa f6 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Con la presa del pedone in d5 il materiale dei due colori torna uguale [[f:1]]. La casa f6 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c6d4]], la differenza è sensibile [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:f6d5]] compare nel 92,5% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:e1g1]], compare nel 33% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp3/2B5/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6d5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp3/2B5/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f6d5"} [3] {"pos":"r1bqkb1r/ppp2ppp/2n5/3np3/2B5/3P1N2/PPP2PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp3/2B5/3P1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f6d5"} [5] {"a":"f6d5","b":"c6d4","distacco":"sensibile","pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp3/2B5/3P1N2/PPP2PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":92.46841477949941,"pos":"r1bqkb1r/ppp2ppp/2n2n2/3Pp3/2B5/3P1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"level":2,"percent":33.03887987500751,"pos":"r1bqkb1r/ppp2ppp/2n5/3np3/2B5/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"r1bqkb1r/ppp2ppp/2n5/3np3/2B5/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 152: 1. e4 e5 2. Nf3 Nc6 3. Bc4 h6 4. d4 exd4 5. Nxd4

- FEN: `r1bqkbnr/pppp1pp1/2n4p/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.57: Nf6 Nc3 Bb4 Nxc6 bxc6 O-O Bxc3 bxc3 O-O e5
  - +0.67: Ne5 Bb3 Bc5 Nc3 d6 Be3 Ng4 Bf4 c6 f3
  - +0.81: d6 Nxc6 bxc6 O-O Nf6 e5 Ng4 e6 d5 Qxg4
  - +0.90: Be7 Nxc6 bxc6 Qf3 Nf6 e5 Nd5 Nc3 O-O Bxd5
  - +0.99: g6 Nxc6 bxc6 Qd4 Nf6 e5 Nd5 Nc3 Nxc3 e6
- Fascia: 34695 partite; vince il Bianco 56.1%, patta 5.7%, vince il Nero 38.2%
- Mosse più giocate: Nxd4 36.1%, Ne5 16.5%, Bc5 13.8%, d6 10.1%, Qf6 8.2%
- Avversario: **Nxd4** (36.1%, 12518 partite, errore-utile: vantaggio, tattica)
  - Base (errore-avversario): La mossa [[l:P:c6d4]] è un errore [[f:1]]. Il cavallo in d4 è indifeso: con [[l:Q:d1d4]] il Bianco lo riprende e il materiale dei due colori torna uguale [[f:2]][[f:3]][[f:4]]. Dopo [[l:P:c6d4]] il vantaggio del Bianco è chiaro [[f:5]].
  - Approfondita: La mossa [[l:P:c6d4]] è un errore [[f:1]]. Il cavallo in d4 è indifeso: con [[l:Q:d1d4]] il Bianco lo riprende e il materiale dei due colori torna uguale [[f:2]][[f:3]][[f:4]]. Dopo [[l:P:c6d4]] il vantaggio del Bianco è chiaro [[f:5]]. Tra giocatori da 1000 a 1399 [[l:P:c6d4]] si vede nel 54,3% delle partite [[f:6]].
  - Fatti: [1] {"minCp":66,"pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","type":"perdita","uci":"c6d4"} [2] {"pos":"r1bqkbnr/pppp1pp1/7p/8/2BnP3/8/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1d4"} [3] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkbnr/pppp1pp1/7p/8/2BnP3/8/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1d4"} [4] {"kind":"indifeso","params":{"casa":"d4"},"pos":"r1bqkbnr/pppp1pp1/7p/8/2BnP3/8/PPP2PPP/RNBQK2R w KQkq -","type":"statico"} [5] {"pos":"r1bqkbnr/pppp1pp1/7p/8/2BnP3/8/PPP2PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"level":2,"percent":54.269642298016606,"pos":"r1bqkbnr/pppp1pp1/2n4p/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"c6d4"}

## Posizione 153: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Be7 4. d4 exd4 5. Nxd4

- FEN: `r1bqk1nr/ppppbppp/2n5/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.29: Nf6 O-O d6 Nc3 O-O h3 Ne5 Bb3 c5 Nf3
  - +0.35: d6 Nc3 Nf6 h3 O-O O-O Ne5 Bb3 c5 Nf3
  - +0.53: Nxd4 Qxd4 Nf6 e5 d5 exf6 dxc4 Qxd8+ Bxd8 fxg7
  - +0.57: Ne5 Be2 Nf6 Nf5 O-O Nxe7+ Qxe7 Nc3 Ng6 Qd4
- Fascia: 21120 partite; vince il Bianco 52.2%, patta 5.8%, vince il Nero 42.0%
- Mosse più giocate: d6 32.2%, Nf6 25.1%, Nxd4 23.0%, Ne5 16.7%, Bf6 1.4%
- Fine della linea: copertura

## Posizione 154: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Be7 4. d4 d6 5. d5

- FEN: `r1bqk1nr/ppp1bppp/2np4/3Pp3/2B1P3/5N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.50: Nb8 Bd3 Bg4 h3 Bxf3 Qxf3 Nd7 Nc3 Bg5 Bxg5
  - +0.54: Nb4 c3 Na6 Qe2 Nf6 Bxa6 bxa6 c4 O-O h3
  - +0.91: Na5 Bd3 c5 c4 Bd7 Nc3 g6 b3 Nf6 h4
- Fascia: 2038 partite; vince il Bianco 47.8%, patta 6.0%, vince il Nero 46.1%
- Mosse più giocate: Nb8 75.9%, Na5 22.9%, Nd4 0.9%, Nb4 0.3%, Nf6 0.0%
- Fine della linea: copertura

## Posizione 155: 1. e4 e5 2. Nf3 Nc6 3. Bc4 f5 4. d4 fxe4 5. Nxe5

- FEN: `r1bqkbnr/pppp2pp/2n5/4N3/2BPp3/8/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-cloud-eval`:
  - +1.30: d5 Bb5 Qd6 c4 a6 Bxc6+ bxc6 Nc3 Nf6 O-O
  - +2.40: Qh4 O-O Nf6 Nc3 Bb4 Nf7 O-O g3 Qh5 Qxh5
  - +2.63: Nxe5 dxe5 d5 Qxd5 Qxd5 Bxd5 Bc5 Bxe4 Ne7 Nc3
  - +2.68: Bb4+ c3 Nxe5 dxe5 d5 Qxd5 Qxd5 Bxd5 Bc5 Bxe4
  - +3.77: Qe7 Nf7 d5 Bxd5 Nf6 Nxh8 Bg4 Bf7+ Qxf7 Nxf7
- Fascia: 9127 partite; vince il Bianco 54.1%, patta 3.3%, vince il Nero 42.6%
- Mosse più giocate: d5 56.9%, Nxe5 33.0%, Nf6 8.8%, Qf6 0.6%, Qg5 0.1%
- Fine della linea: copertura

## Posizione 156: 1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 4. d4 exd4 5. Nxd4

- FEN: `r1bqkbnr/ppp2ppp/2np4/8/2BNP3/8/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.30: Be7 O-O Nf6 Nc3 O-O Bf4 Re8 Nxc6 bxc6 h3
  - +0.31: Nf6 O-O Be7 Nc3 O-O Bf4 Re8 Nxc6 bxc6 h3
  - +0.49: g6 Nc3 Bg7 Nxc6 bxc6 O-O a5 h3 Be6 Bb3
  - +0.53: Bd7 Be3 Nf6 Nc3 Be7 Nxc6 Bxc6 f3 a6 a4
  - +0.62: Rb8 O-O Nf6 c3 Bg4 f3 Bd7 Nd2 Be7 Bd3
- Fascia: 27589 partite; vince il Bianco 52.0%, patta 6.6%, vince il Nero 41.3%
- Mosse più giocate: Nxd4 41.8%, Nf6 20.6%, Ne5 16.8%, Bd7 9.8%, Be7 5.5%
- Fine della linea: copertura

## Posizione 157: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3

- FEN: `rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.51: Nc6 Bb5 Bd7 Bxc6 bxc6 Qf3 Qb8 O-O Qb6 Be3
  - +0.56: Be7 Bf4 O-O Qd2 Nc6 O-O-O Nxd4 Qxd4 a6 e5
  - +0.65: a6 Bf4 Be7 Qf3 Bg4 Qg3 Qd7 Qe3 Nc6 h3
  - +0.67: g6 Be3 Ng4 Bf4 Bg7 f3 Ne5 h4 h5 Bg5
  - +0.75: c6 Bf4 Be7 h3 O-O Qf3 Be6 O-O-O Nbd7 Qe3
- Fascia: 54221 partite; vince il Bianco 52.3%, patta 6.1%, vince il Nero 41.6%
- Mosse più giocate: Be7 71.1%, a6 5.8%, c6 5.4%, c5 3.3%, Nc6 3.0%
- Avversario: **Be7** (71.1%, 38525 partite, solida)
  - Base (mossa): Con questa mossa entra in gioco l'alfiere, che ora è in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Con questa mossa entra in gioco l'alfiere, che ora è in e7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:b8c6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:f8e7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 71,1% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f1c4]]: la trovi nel 29,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c1f4]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":71.05180649563823,"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":4,"percent":29.194549101201524,"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [9] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"}

## Posizione 158: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Be7 5. Nc3

- FEN: `rnbqk1nr/ppp1bppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.47: Nf6 g3 O-O Bg2 a5 O-O a4 a3 Nc6 Nde2
  - +0.57: a6 g3 Nf6 Bg2 O-O O-O Re8 Re1 Bf8 b3
  - +0.66: Nc6 Bb5 Bd7 Nxc6 bxc6 Bd3 Bf6 O-O Ne7 Be3
  - +0.78: Bd7 Be3 Nf6 Qd2 Ng4 Bf4 Nc6 Nxc6 Bxc6 f3
  - +0.89: h6 Be3 Nf6 Qd2 O-O O-O-O Re8 h3 Nc6 Nxc6
- Fascia: 18964 partite; vince il Bianco 53.4%, patta 5.8%, vince il Nero 40.9%
- Mosse più giocate: Nf6 78.1%, c6 9.5%, Bf6 5.1%, h6 1.8%, a6 1.6%
- Avversario: **Nf6** (78.1%, 14809 partite, solida)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a7a6]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 78,1% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f1c4]]: la trovi nel 29,2% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c1f4]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"a7a6","distacco":"minimo","pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":78.09006538704915,"pos":"rnbqk1nr/ppp1bppp/3p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":4,"percent":29.194549101201524,"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [10] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"}

## Posizione 159: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nf3 Nxe4 5. d4

- FEN: `rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.25: d5 Bd3 Be7 O-O Nc6 Nbd2 Nxd2 Bxd2 Bg4 c3
  - +0.25: Be7 Bd3 d5 O-O Bf5 Re1 Nc6 Nbd2 Nxd2 Qxd2
  - +0.28: Bf5 Bd3 d5 O-O Be7 Re1 Nc6 Nbd2 Nxd2 Qxd2
  - +0.38: Nf6 Bd3 d5 O-O Be7 Re1 O-O h3 Nbd7 c3
  - +0.50: Be6 Bd3 d5 O-O f5 Qe2 Be7 c4 c6 Nc3
- Fascia: 22933 partite; vince il Bianco 50.8%, patta 7.9%, vince il Nero 41.3%
- Mosse più giocate: d5 79.7%, Be7 11.9%, Bg4 3.4%, Nf6 1.6%, Qe7 1.5%
- Avversario: **d5** (79.7%, 18280 partite, solida)
  - Base (mossa): Il pedone in d5 occupa il centro e difende il cavallo in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d6, la mossa dà più spazio all'alfiere in f8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in d5 occupa il centro e difende il cavallo in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d6, la mossa dà più spazio all'alfiere in f8 [[f:3]]. Il pedone in d5 controlla la casa c4: se l'alfiere in f1 si mette lì, può essere preso [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:f8e7]], che però è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:d6d5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 79,7% delle partite [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f1d3]], compare nell'85,2% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"p"},"pos":"rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d6d5"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"p","da":"d5","pezzo":"n","stato":"scoperto"},"pos":"rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d6d5"} [3] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d6d5"} [4] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d6d5"} [5] {"pos":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d6d5"} [7] {"a":"d6d5","b":"f8e7","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":79.71046090786203,"pos":"rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d6d5"} [9] {"level":4,"percent":85.19268666520692,"pos":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [10] {"pos":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 160: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6 5. Nc3

- FEN: `r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.92: Be6 d3 Qe7 Be2 O-O-O Be3 Rg8 f4 h5 Bxh5
  - +1.92: Qe7 d3 Be6 Be2 O-O-O Be3 Rg8 f4 h5 Bxh5
  - +1.96: Bc5 h3 b5 a3 a5 d3 O-O Be2 Qd6 Bd2
- Fascia: 13649 partite; vince il Bianco 45.4%, patta 3.9%, vince il Nero 50.7%
- Mosse più giocate: Bc5 95.4%, Bb4 2.0%, Ng4 0.5%, Bd6 0.5%, Be6 0.4%
- Avversario: **Bc5** (95.4%, 13024 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in c5, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]].
  - Approfondita: Il Nero sviluppa l'alfiere in c5, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Questa mossa porta alla posizione chiamata «Petrov's Defense: Stafford Gambit Accepted» [[f:4]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:c8e6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. [[l:P:f8c5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 92% delle partite [[f:8]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:f1c4]]: la trovi nel 37,1% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [4] {"openingId":"bcc7e57c21","pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c8e6"} [7] {"a":"c8e6","b":"f8c5","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [8] {"level":3,"percent":92.0176409943106,"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [9] {"level":3,"percent":37.05126144946168,"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"}

## Posizione 161: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6 4. Bxc6 bxc6 5. O-O

- FEN: `r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.31: Bg7 Re1 Qc7 d3 d6 e5 dxe5 Na3 Nh6 Nc4
  - +0.40: Nh6 d4 cxd4 Qxd4 f6 c4 Nf7 c5 e5 Qc3
  - +0.42: d6 Re1 Bg7 e5 Nh6 exd6 Qxd6 d3 c4 dxc4
  - +0.57: Qc7 d4 cxd4 Qxd4 f6 c4 e5 Qd3 Nh6 Nc3
  - +0.60: f6 c3 Bg7 d4 cxd4 cxd4 Nh6 Nc3 O-O h3
- Fascia: 4000 partite; vince il Bianco 53.4%, patta 6.8%, vince il Nero 39.8%
- Mosse più giocate: Bg7 90.6%, d5 3.9%, d6 1.7%, Ba6 1.5%, Nf6 0.6%
- Avversario: **Bg7** (90.6%, 3626 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in g7, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:g8h6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f8g7]] compare nel 90,6% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f1e1]], compare nel 27,4% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f8g7"} [3] {"pos":"r1bqk1nr/p2pppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f8g7"} [5] {"a":"f8g7","b":"g8h6","distacco":"minimo","pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":90.64999999999999,"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":27.404044572843585,"pos":"r1bqk1nr/p2pppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [8] {"pos":"r1bqk1nr/p2pppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"}

## Posizione 162: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6 4. Bxc6 dxc6 5. O-O

- FEN: `r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.28: Nf6 d3 Bg7 h3 O-O Nc3 b6 Be3 Ne8 Qd2
  - +0.31: Bg7 h3 Nf6 d3 O-O Be3 b6 Nc3 Ne8 Qd2
  - +0.33: b6 d3 Bg7 a4 a5 Na3 Nf6 Qe2 O-O Re1
  - +0.42: Qc7 d4 Bg7 dxc5 Nf6 Nbd2 b6 Re1 Nd7 Nb3
  - +0.47: a5 d3 Bg7 h3 b6 a3 Nf6 Nc3 Ra7 Re1
- Fascia: 2212 partite; vince il Bianco 46.7%, patta 6.8%, vince il Nero 46.5%
- Mosse più giocate: Bg7 91.0%, Bg4 4.0%, Nf6 3.1%, Qc7 0.9%, c4 0.5%
- Avversario: **Bg7** (91.0%, 2014 partite, solida)
  - Base (mossa): Il Nero porta in gioco l'alfiere: da g7 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero porta in gioco l'alfiere: da g7 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 91% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:d2d3]], che compare nel 32,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f1e1]] [[f:8]], che difende il pedone in e4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f8g7"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"g7","pezzo":"b"},"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f8g7"} [3] {"pos":"r1bqk1nr/pp2ppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"f8g7","distacco":"minimo","pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":91.04882459312839,"pos":"r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":32.39629756599246,"pos":"r1bqk1nr/pp2ppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"d2d3"} [8] {"pos":"r1bqk1nr/pp2ppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [9] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"r","da":"e1","pezzo":"p","stato":"scoperto"},"pos":"r1bqk1nr/pp2ppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"}

## Posizione 163: 1. e4 c5 2. Nf3 Nc6 3. Bb5 e6 4. O-O Nge7 5. Re1

- FEN: `r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.29: Ng6 c3 Be7 d4 cxd4 cxd4 d5 e5 Bd7 Nc3
  - +0.30: b6 d4 cxd4 Nxd4 Nxd4 Qxd4 Qc7 Be3 Nc6 Qd2
  - +0.33: Nd4 Nxd4 cxd4 c3 a6 Bf1 Nc6 b4 Bd6 Bb2
  - +0.35: h6 d4 cxd4 Nxd4 Ng6 Nc3 a6 Bf1 Be7 Nxc6
  - +0.37: a6 Bf1 d5 exd5 Nxd5 d4 Nf6 Be3 Be7 c4
- Fascia: 1816 partite; vince il Bianco 52.4%, patta 7.5%, vince il Nero 40.0%
- Mosse più giocate: a6 68.8%, g6 15.7%, Ng6 7.6%, Nd4 2.1%, d5 1.8%
- Avversario: **a6** (68.8%, 1250 partite, solida)
  - Base (mossa): Con questa mossa il pedone in a6 mette sotto tiro l'alfiere in b5, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con questa mossa il pedone in a6 mette sotto tiro l'alfiere in b5, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi preferisce [[l:P:e7g6]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:a7a6]] compare nel 68,8% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:b5f1]], compare nell'87,4% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"a6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"a7a6"} [2] {"pos":"r1bqkb1r/1p1pnppp/p1n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e7g6"} [4] {"a":"e7g6","b":"a7a6","distacco":"minimo","pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":68.83259911894272,"pos":"r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"a7a6"} [6] {"level":4,"percent":87.4198717948718,"pos":"r1bqkb1r/1p1pnppp/p1n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"b5f1"} [7] {"pos":"r1bqkb1r/1p1pnppp/p1n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"b5f1"}

## Posizione 164: 1. e4 c5 2. Nf3 Nc6 3. Bb5 d6 4. O-O Bd7 5. Re1

- FEN: `r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.33: a6 Bxc6 Bxc6 d4 cxd4 Nxd4 Rc8 c4 g6 Be3
  - +0.35: Nf6 c3 a6 Bf1 Bg4 d4 cxd4 cxd4 d5 e5
  - +0.41: Qb6 Bf1 Nf6 c3 Bg4 d3 g6 Nbd2 Bg7 h3
  - +0.46: h6 c3 a6 Bxc6 Bxc6 d4 cxd4 cxd4 d5 Nc3
  - +0.48: e5 c3 a6 Bc4 Rc8 a4 Be7 Qb3 Nh6 Bd5
- Fascia: 2323 partite; vince il Bianco 57.5%, patta 7.0%, vince il Nero 35.5%
- Mosse più giocate: e5 27.3%, a6 21.2%, g6 19.1%, Nf6 18.8%, e6 10.0%
- Fine della linea: copertura

## Posizione 165: 1. e4 c5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 bxc6 5. Qe2

- FEN: `r1bqkbnr/3ppppp/p1p5/2p5/4P3/5N2/PPPPQPPP/RNB1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.20: g6 d3 Bg7 e5 f6 e6 d6 Nbd2 Nh6 O-O
  - +0.32: d6 e5 d5 h3 Nh6 Nc3 Nf5 Na4 Nd4 Nxd4
  - +0.45: a5 Nc3 a4 e5 e6 O-O Ne7 Re1 Ng6 d3
  - +0.47: e6 d3 Ne7 h4 h5 e5 Nf5 Nbd2 d6 exd6
  - +0.49: Nh6 b3 d6 d3 g6 Bb2 e5 Nc3 Bg7 Nd2
- Fascia: 21 partite; vince il Bianco 57.1%, patta 0.0%, vince il Nero 42.9%
- Mosse più giocate: d5 28.6%, d6 19.0%, e6 19.0%, g6 19.0%, Bb7 9.5%
- Fine della linea: dati-insufficienti

## Posizione 166: 1. e4 c5 2. Nf3 Nc6 3. Bb5 Nd4 4. Nxd4 cxd4 5. c3

- FEN: `r1bqkbnr/pp1ppppp/8/1B6/3pP3/2P5/PP1P1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.40: a6 Ba4 b5 Bc2 g6 cxd4 Bg7 d5 e6 Nc3
  - +0.62: Nf6 e5 Nd5 O-O Nc7 Be2 Ne6 Qa4 Qb6 Na3
  - +0.77: e6 cxd4 a6 Be2 d5 d3 Bd6 Nc3 Ne7 Be3
  - +0.80: Qa5 Qe2 a6 Bc4 e6 cxd4 b5 Bb3 Qb6 d5
  - +0.82: Qb6 Ba4 Nf6 e5 Nd5 O-O e6 Qg4 d3 Re1
- Fascia: 3853 partite; vince il Bianco 54.7%, patta 5.5%, vince il Nero 39.8%
- Mosse più giocate: a6 34.9%, dxc3 23.4%, e5 19.1%, Qb6 16.8%, Nf6 2.6%
- Fine della linea: copertura

## Posizione 167: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.17: a6 Be2 e5 Nb3 Be7 O-O O-O Qd3 Be6 Be3
  - +0.30: Nc6 Bg5 Bd7 f3 a6 Qd2 Nxd4 Qxd4 e6 O-O-O
  - +0.45: Bd7 h3 a6 g4 h6 Be3 Nc6 Qd2 Nxd4 Bxd4
- Fascia: 309597 partite; vince il Bianco 47.1%, patta 5.9%, vince il Nero 47.0%
- Mosse più giocate: a6 64.6%, g6 23.6%, Nc6 6.6%, e6 2.7%, e5 1.7%
- Avversario: **a6** (64.6%, 200141 partite, solida)
  - Base (mossa): Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Ora il cavallo in c3 non ha più libera la casa b5, controllata dal pedone in a6 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Najdorf» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8c6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:a7a6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 37,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:f1c4]], che compare nel 22,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c1e3]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"b5","chi":"c3","da":"a6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"openingId":"6d724ba0fb","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"level":2,"percent":22.75435380384968,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [9] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}
- Avversario: **g6** (23.6%, 73067 partite, solida)
  - Base (mossa): Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Dragone» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Lasciando g7, la mossa apre la strada all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Siciliana Dragone» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. La prima scelta dell'analisi è [[l:P:a7a6]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:g7g6]] si vede nel 23,6% delle partite [[f:6]]. Aspettati [[l:Q:c1e3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 38,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"b909f963f0","pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"g7g6","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":23.600680885150695,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"g7g6"} [7] {"level":4,"percent":38.143564690481654,"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [8] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"}

## Posizione 168: 1. e4 c5 2. Nf3 d6 3. Nc3 Nc6 4. d4 cxd4 5. Nxd4

- FEN: `r1bqkbnr/pp2pppp/2np4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.39: a6 Be3 Nf6 f3 e5 Nb3 Be6 Qe2 Be7 O-O-O
  - +0.39: Nf6 Bg5 e6 Qd2 a6 O-O-O Be7 f4 Qc7 Kb1
  - +0.42: e5 Nf5 Bxf5 exf5 Qa5 Bc4 Nf6 Bd2 Be7 Bb3
- Fascia: 56925 partite; vince il Bianco 51.0%, patta 5.9%, vince il Nero 43.1%
- Mosse più giocate: Nf6 36.2%, g6 21.8%, a6 14.5%, e5 10.3%, Bd7 8.8%
- Avversario: **Nf6** (36.2%, 20602 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Classical Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Classical Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:a7a6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 36,2% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c1e3]]: la trovi nel 23,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1c4]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pp2pppp/2np4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pp2pppp/2np4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"7b5c353fa7","pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp2pppp/2np4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [6] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"r1bqkbnr/pp2pppp/2np4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":36.191480017566974,"pos":"r1bqkbnr/pp2pppp/2np4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":4,"percent":23.377339691125187,"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [9] {"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [10] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"}

## Posizione 169: 1. e4 c5 2. Nf3 d6 3. Nc3 a6 4. d4 cxd4 5. Nxd4

- FEN: `rnbqkbnr/1p2pppp/p2p4/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.24: Nf6 h3 e5 Nde2 h5 g3 b5 Nd5 Nbd7 Bg5
  - +0.28: Nc6 h3 Nf6 g4 g6 Be3 Nxd4 Bxd4 e5 Be3
  - +0.35: e6 g4 b5 a3 Bb7 Be3 Ne7 h4 Nbc6 f4
  - +0.48: e5 Nf5 Be6 Ne3 Nf6 g3 g6 Bg2 Bg7 O-O
  - +0.58: g6 Be3 Bg7 Qd2 Nf6 f3 h5 h3 b6 Bc4
- Fascia: 15760 partite; vince il Bianco 49.5%, patta 5.7%, vince il Nero 44.7%
- Mosse più giocate: Nf6 43.4%, e6 20.6%, e5 10.1%, Nc6 8.8%, g6 8.5%
- Fine della linea: copertura

## Posizione 170: 1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 a6 5. Bd3

- FEN: `rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/3B4/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.39: d5 Nc3 dxe4 Nxe4 Be7 O-O Nf6 Nxf6+ Bxf6 c3
  - +0.43: g6 O-O Bg7 Be3 Ne7 c4 O-O Nc3 d5 cxd5
  - +0.43: Nf6 O-O d6 c4 Nc6 Be3 Ne5 h3 Be7 f4
  - +0.45: Bc5 Nb3 Ba7 Qe2 Ne7 Nc3 O-O Bd2 d6 h4
  - +0.50: Ne7 O-O g6 c4 Bg7 Be3 d5 cxd5 O-O Nc3
- Fascia: 10062 partite; vince il Bianco 48.1%, patta 5.4%, vince il Nero 46.4%
- Mosse più giocate: Qc7 31.3%, b5 18.2%, Nf6 16.1%, Nc6 12.7%, Bc5 9.7%
- Fine della linea: copertura

## Posizione 171: 1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 Nc6 5. Nc3

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.26: a6 Bf4 d6 Nxc6 bxc6 Bd3 e5 Bd2 Nf6 O-O
  - +0.29: Qc7 Ndb5 Qb8 f4 a6 Nd4 Nxd4 Qxd4 b5 Be3
  - +0.34: Bc5 Ndb5 Nf6 Bf4 O-O Bc7 Qe7 Bd6 Bxd6 Qxd6
  - +0.46: Nf6 Nxc6 bxc6 e5 Nd5 Ne4 Qc7 f4 Qb6 c4
  - +0.57: d6 g4 h6 Be3 Nf6 h3 Bd7 Qd2 a6 Rg1
- Fascia: 83250 partite; vince il Bianco 48.7%, patta 5.8%, vince il Nero 45.5%
- Mosse più giocate: a6 25.5%, Nf6 22.3%, Qc7 13.7%, Bb4 12.2%, Bc5 11.3%
- Fine della linea: copertura

## Posizione 172: 1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3

- FEN: `rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.24: Nc6 Ndb5 d6 Bf4 e5 Bg5 a6 Na3 b5 Nd5
  - +0.47: d6 g4 h6 Be3 a6 h4 e5 Nf5 g6 Nxh6
  - +0.60: Bb4 e5 Nd5 Qg4 Kf8 Bd3 d6 O-O Bxc3 bxc3
  - +1.05: e5 Nf5 d5 Bb5+ Nc6 exd5 Bxf5 dxc6 Qxd1+ Nxd1
  - +1.06: a6 e5 Ng8 Bf4 Ne7 Ne4 Ng6 Qd2 b5 Bg3
- Fascia: 41842 partite; vince il Bianco 44.5%, patta 6.3%, vince il Nero 49.2%
- Mosse più giocate: Nc6 51.3%, Bb4 27.0%, d6 12.3%, a6 5.6%, Bc5 1.1%
- Fine della linea: copertura

## Posizione 173: 1. e4 c5 2. Nf3 g6 3. d4 cxd4 4. Nxd4 Bg7 5. c4

- FEN: `rnbqk1nr/pp1pppbp/6p1/8/2PNP3/8/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.37: Nc6 Be3 Qb6 Nb3 Qd8 Qd2 Nf6 Nc3 Ng4 Bg5
  - +0.38: d6 Be2 Nc6 Be3 Bxd4 Bxd4 Nxd4 Qxd4 Nf6 Nc3
  - +0.42: Qa5+ Nc3 Nc6 Be3 d6 Be2 Nxd4 Bxd4 Bxd4 Qxd4
  - +0.48: Nf6 Nc3 Nc6 Be3 O-O Be2 d6 O-O a6 h3
  - +0.52: a6 Nc3 Nc6 Be3 Nf6 Be2 d6 O-O O-O h3
- Fascia: 7561 partite; vince il Bianco 52.1%, patta 7.3%, vince il Nero 40.6%
- Mosse più giocate: Nc6 74.8%, d6 8.7%, Qb6 5.6%, Nf6 5.3%, e6 2.3%
- Avversario: **Nc6** (74.8%, 5658 partite, solida)
  - Base (mossa): Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Accelerated Dragon, Maróczy Bind» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Accelerated Dragon, Maróczy Bind» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d7d6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b8c6]] compare nel 74,8% delle partite [[f:7]]. Aspettati [[l:Q:c1e3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'89,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqk1nr/pp1pppbp/6p1/8/2PNP3/8/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqk1nr/pp1pppbp/6p1/8/2PNP3/8/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"openingId":"8f9a34c138","pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/8/PP3PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/8/PP3PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk1nr/pp1pppbp/6p1/8/2PNP3/8/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"d7d6","distacco":"minimo","pos":"rnbqk1nr/pp1pppbp/6p1/8/2PNP3/8/PP3PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":74.8313715117048,"pos":"rnbqk1nr/pp1pppbp/6p1/8/2PNP3/8/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":4,"percent":89.30998100865162,"pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/8/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [9] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/8/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"}

## Posizione 174: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4

- FEN: `rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.43: Be7 Nf3 c5 a3 O-O Be3 Nc6 dxc5 Nxc5 Be2
  - +0.44: c5 Nf3 Nc6 Be3 a6 Ne2 Qb6 Qc1 cxd4 Nexd4
  - +0.46: a6 Nce2 c5 c3 Be7 Nf3 Nc6 Be3 O-O Qc2
- Fascia: 34441 partite; vince il Bianco 49.5%, patta 5.8%, vince il Nero 44.8%
- Mosse più giocate: c5 87.7%, a6 4.8%, Be7 2.0%, Bb4 1.4%, g6 1.3%
- Avversario: **c5** (87.7%, 30210 partite, solida)
  - Base (mossa): Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Nel centro il pedone in c5 contesta quello avversario in d4 [[f:1]]. Lasciando c7, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. La prima scelta dell'analisi è [[l:P:f8e7]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c7c5]] compare nell'87,7% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:g1f3]]: la trovi nell'82,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c1e3]] [[f:8]], che difende il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c7c5","distacco":"minimo","pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":87.71522313521675,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [7] {"level":4,"percent":82.17968548594999,"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1e3"} [9] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 175: 1. e4 e6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Nxf6+

- FEN: `rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.55: gxf6 Nf3 Nc6 Bc4 Na5 Bd3 b6 Qe2 Bb7 Bf4
  - +0.68: Qxf6 Nf3 h6 Bd3 Bd6 Qe2 Bd7 O-O Nc6 c3
  - +5.30: Ke7 Ne4 Ke8 Nf3 c5 Nxc5 Bxc5 dxc5 Qxd1+ Kxd1
- Fascia: 12520 partite; vince il Bianco 58.9%, patta 6.4%, vince il Nero 34.7%
- Mosse più giocate: Qxf6 91.7%, gxf6 8.2%, Ke7 0.0%
- Avversario: **Qxf6** (91.7%, 11487 partite, solida)
  - Base (mossa): Il Nero prende in f6 un cavallo con la donna e il materiale dei due colori torna uguale: da lì la donna controlla la casa e5 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero prende in f6 un cavallo con la donna e il materiale dei due colori torna uguale: da lì la donna controlla la casa e5 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:g7f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d8f6]] compare nel 91,7% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:g1f3]], compare nell'83,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d8f6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f6","pezzo":"q"},"pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d8f6"} [3] {"kind":"para-scacco","params":{"a":"f6","modo":"prende","pezzo":"q"},"pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d8f6"} [4] {"pos":"rnb1kb1r/ppp2ppp/4pq2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g7f6"} [6] {"a":"g7f6","b":"d8f6","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":91.74920127795528,"pos":"rnbqkb1r/ppp2ppp/4pN2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d8f6"} [8] {"level":4,"percent":83.21142459073494,"pos":"rnb1kb1r/ppp2ppp/4pq2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnb1kb1r/ppp2ppp/4pq2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 176: 1. e4 e6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7 5. Bd3

- FEN: `r1bqkbnr/pppn1ppp/4p3/8/3PN3/3B4/PPP2PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.25: Ngf6 c3 c5 Nf3 Nxe4 Bxe4 Nf6 Bc2 cxd4 Nxd4
  - +0.27: c5 Be3 Qa5+ c3 cxd4 Bxd4 e5 Be3 Ngf6 Nf3
  - +0.38: Be7 Qe2 Ngf6 Nf3 Nxe4 Qxe4 Nf6 Qe2 O-O a3
  - +0.39: Ndf6 f3 Ne7 c3 Ng6 h4 Nxe4 fxe4 Nxh4 Nf3
  - +0.41: b6 Nf3 Ngf6 Qe2 Bb7 Nxf6+ Nxf6 Ne5 a6 Be3
- Fascia: 3759 partite; vince il Bianco 48.5%, patta 7.8%, vince il Nero 43.7%
- Mosse più giocate: Ngf6 92.0%, Be7 4.8%, b6 0.9%, h6 0.8%, Ndf6 0.6%
- Avversario: **Ngf6** (92.0%, 3460 partite, solida)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c5]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 92% delle partite [[f:6]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 36,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/3B4/PPP2PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/3B4/PPP2PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B4/PPP2PPP/R1BQK1NR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/3B4/PPP2PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"c7c5","distacco":"minimo","pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/3B4/PPP2PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":92.04575685022613,"pos":"r1bqkbnr/pppn1ppp/4p3/8/3PN3/3B4/PPP2PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"level":4,"percent":36.69577205882353,"pos":"r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B4/PPP2PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B4/PPP2PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 177: 1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. a3

- FEN: `rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.35: Ba5 b4 cxd4 Nb5 Bc7 Nxc7+ Qxc7 f4 Bd7 Bb2
  - +0.45: Bxc3+ bxc3 Ne7 Qg4 Nf5 Bd3 h5 Qf4 Qh4 Qxh4
  - +0.94: cxd4 axb4 dxc3 Qg4 cxb2 Bxb2 Qe7 Bd3 f5 Qf4
- Fascia: 16448 partite; vince il Bianco 51.7%, patta 5.5%, vince il Nero 42.8%
- Mosse più giocate: Bxc3+ 60.1%, cxd4 26.0%, Ba5 13.0%, Qa5 0.9%, c4 0.0%
- Avversario: **Bxc3+** (60.1%, 9880 partite, solida)
  - Base (mossa): Il Nero prende in c3 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero prende in c3 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:b4a5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b4c3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 60,1% delle partite [[f:6]]. Aspettati [[l:Q:b2c3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 100% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b4c3"} [2] {"kind":"scacco","params":{"da":"c3","pezzo":"b"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b4c3"} [3] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b4a5"} [5] {"a":"b4a5","b":"b4c3","distacco":"minimo","pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":60.068093385214006,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/P1N5/1PP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"b4c3"} [7] {"level":4,"percent":100,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [8] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"}

## Posizione 178: 1. e4 e6 2. d4 d5 3. Nc3 c5 4. exd5 exd5 5. dxc5

- FEN: `rnbqkbnr/pp3ppp/8/2Pp4/8/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +1.11: Bxc5 Qxd5 Qe7+ Qe4 Nf6 Bb5+ Nbd7 Qxe7+ Kxe7 Bf4
  - +1.14: Nf6 Be3 Nc6 Bb5 Be7 Nge2 O-O Qd2 a6 Bxc6
  - +1.22: Be6 Be3 Nh6 Nf3 Nf5 Bg5 Be7 Qd2 O-O O-O-O
  - +1.27: Nc6 Qxd5 Be6 Qxd8+ Rxd8 Be3 Nh6 Nb5 Rd7 Nd6+
  - +1.37: d4 Bb5+ Nc6 Qe2+ Be6 Ne4 Qd5 Nh3 Nf6 Nxf6+
- Fascia: 5780 partite; vince il Bianco 57.8%, patta 5.4%, vince il Nero 36.7%
- Mosse più giocate: Bxc5 50.4%, d4 28.8%, Nf6 16.1%, Be6 3.6%, Nc6 0.7%
- Fine della linea: copertura

## Posizione 179: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+

- FEN: `rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: exf6 c3 Bd6 Bd3 O-O Qc2 h6 Ne2 Re8 O-O
  - +0.84: gxf6 Nf3 Bf5 Be2 Nd7 Be3 Qc7 O-O Bg7 a4
- Fascia: 89938 partite; vince il Bianco 47.7%, patta 7.4%, vince il Nero 44.9%
- Mosse più giocate: exf6 95.5%, gxf6 4.5%
- Avversario: **exf6** (95.5%, 85898 partite, solida)
  - Base (mossa): Il Nero prende in f6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]].
  - Approfondita: Il Nero prende in f6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:4]]. Questa mossa porta alla posizione chiamata «Caro-Kann Tartakower» [[f:5]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:g7f6]], la differenza è sensibile [[f:7]][[f:8]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e7f6]] compare nel 96,7% delle partite [[f:9]]. Aspettati soprattutto [[l:Q:g1f3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 50,8% delle partite [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7f6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7f6"} [3] {"kind":"para-scacco","params":{"a":"f6","modo":"prende","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7f6"} [4] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7f6"} [5] {"openingId":"a72d5c3f51","pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [6] {"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7f6"} [8] {"a":"e7f6","b":"g7f6","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [9] {"level":3,"percent":96.73391232989127,"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7f6"} [10] {"level":3,"percent":50.81037506364202,"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"}

## Posizione 180: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3

- FEN: `rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.14: Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3
  - +0.61: Be6 Be2 g6 Nf3 Bg4 c3 Nd7 O-O Ngf6 Bc4
  - +0.82: Nd7 Nxf5 Qa5+ c3 Qxf5 Nf3 Ngf6 a4 a5 Bd3
  - +0.83: Bc8 Bc4 e6 Qe2 Be7 Nf3 Nf6 O-O O-O Re1
  - +0.84: Nf6 Nxf5 Qa5+ c3 Qxf5 Nf3 Qc8 Bf4 e6 h4
- Fascia: 84081 partite; vince il Bianco 51.0%, patta 7.0%, vince il Nero 42.1%
- Mosse più giocate: Bg6 97.8%, e6 0.8%, Nf6 0.6%, Bd7 0.2%, Be6 0.2%
- Avversario: **Bg6** (97.8%, 82247 partite, solida)
  - Base (mossa): Così l'alfiere si toglie dall'attacco del cavallo in g3 e in g6 è al sicuro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Così l'alfiere si toglie dall'attacco del cavallo in g3 e in g6 è al sicuro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:f5e6]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f5g6]] compare nel 92,5% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:g1f3]], compare nel 61,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"g6","attaccante":"g3","con":"n","da":"f5","pezzo":"b"},"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f5g6"} [2] {"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f5g6"} [4] {"a":"f5g6","b":"f5e6","distacco":"piccolo","pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":92.49390846229832,"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f5g6"} [6] {"level":3,"percent":61.20359426398758,"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 181: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nd7 5. c3

- FEN: `r1bqkbnr/pp1npppp/2p5/8/3PN3/2P5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.31: Ngf6 Nxf6+ Nxf6 Nf3 Bg4 h3 Bxf3 Qxf3 Qd5 Be2
  - +0.42: Qc7 Nf3 Ngf6 Nxf6+ Nxf6 Ne5 Bf5 Bf4 Nd5 Bc4
  - +0.50: a5 Bd3 Ngf6 Nxf6+ Nxf6 h3 g6 Nf3 a4 O-O
  - +0.53: Ndf6 Ng3 h5 Be2 h4 Nf1 h3 g3 e6 Be3
  - +0.63: g6 Bc4 Nb6 Bb3 Nf6 Nc5 e5 Qe2 Bxc5 dxc5
- Fascia: 929 partite; vince il Bianco 54.4%, patta 7.1%, vince il Nero 38.5%
- Mosse più giocate: Ngf6 93.3%, Ndf6 4.6%, e6 1.4%, h6 0.2%, Qc7 0.1%
- Avversario: **Ngf6** (93.3%, 867 partite, solida)
  - Base (mossa): Il cavallo in f6 attacca il cavallo in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il cavallo in f6 attacca il cavallo in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d8c7]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 93,3% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e4f6]], compare nel 38,9% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"r1bqkb1r/pp1npppp/2p2n2/8/3PN3/2P5/PP3PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d8c7","distacco":"minimo","pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/2P5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":93.32615715823465,"pos":"r1bqkbnr/pp1npppp/2p5/8/3PN3/2P5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":4,"percent":38.86966551326413,"pos":"r1bqkb1r/pp1npppp/2p2n2/8/3PN3/2P5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4f6"} [9] {"pos":"r1bqkb1r/pp1npppp/2p2n2/8/3PN3/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4f6"}

## Posizione 182: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. Nf3 Nf6 5. d4

- FEN: `rnb1kb1r/ppp1pppp/5n2/q7/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.50: c6 Bc4 Bf5 Ne5 e6 g4 Bg6 h4 Nbd7 Nxd7
  - +0.57: Bf5 Ne5 c6 Bc4 e6 g4 Bg6 h4 Nbd7 Nxd7
  - +0.60: a6 Be2 g6 O-O Bg7 Re1 O-O Ne5 Be6 Bf3
  - +0.67: g6 Bc4 Bg7 O-O O-O Bd2 Qb6 h3 a6 a4
  - +0.80: Bg4 h3 Bxf3 Qxf3 c6 Bd2 Nbd7 a3 Qb6 O-O-O
- Fascia: 30608 partite; vince il Bianco 48.2%, patta 5.7%, vince il Nero 46.1%
- Mosse più giocate: Bg4 49.9%, c6 23.6%, Bf5 18.8%, Nc6 4.0%, e6 1.4%
- Fine della linea: copertura

## Posizione 183: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. Nf3 Bg4 5. h3

- FEN: `rn2kbnr/ppp1pppp/8/q7/6b1/2N2N1P/PPPP1PP1/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +1.29: Bxf3 Qxf3 c6 d4 Nd7 Bd2 e6 O-O-O Ngf6 a3
  - +1.34: Bh5 b4 Qb6 g4 Bg6 Bg2 e6 Rb1 Bd6 O-O
  - +1.38: Bf5 b4 Qb6 a4 a6 g4 Bg6 Bg2 Nf6 O-O
  - +1.90: Bd7 d4 Nf6 Bd2 e6 Bc4 Qb6 Qe2 Bb4 O-O-O
  - +2.00: Be6 d4 Nf6 Bd2 Qb6 Bd3 g6 O-O Bg7 Na4
- Fascia: 3547 partite; vince il Bianco 49.5%, patta 6.0%, vince il Nero 44.5%
- Mosse più giocate: Bh5 70.7%, Bxf3 15.0%, Qh5 12.4%, Bf5 1.6%, Nf6 0.1%
- Fine della linea: copertura

## Posizione 184: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qd8 4. d4 Nf6 5. Nf3

- FEN: `rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.69: e6 Bc4 a6 a4 Nc6 O-O h6 Re1 Bb4 Re3
  - +0.83: g6 Bf4 c6 h3 Bg7 Be2 Be6 O-O Nbd7 Re1
  - +0.84: Bg4 h3 Bxf3 Qxf3 c6 Be3 e6 a3 Nd5 h4
  - +0.84: a6 Ne5 Be6 Bf4 c6 h4 g6 Bc4 Bxc4 Nxc4
- Fascia: 28327 partite; vince il Bianco 50.8%, patta 7.0%, vince il Nero 42.2%
- Mosse più giocate: Bg4 37.1%, e6 22.9%, Bf5 14.3%, g6 9.8%, c6 7.2%
- Fine della linea: copertura

## Posizione 185: 1. e4 d5 2. exd5 Nf6 3. d4 Nxd5 4. Nf3 Bg4 5. Be2

- FEN: `rn1qkb1r/ppp1pppp/8/3n4/3P2b1/5N2/PPP1BPPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +0.55: e6 O-O Nb6 h3 Bh5 Ne5 Bxe2 Qxe2 Be7 Rd1
  - +0.56: Nb6 h3 Bh5 c4 e6 Nc3 Nc6 c5 Nd5 Qa4
  - +0.59: Nc6 c4 Nb6 O-O e6 Nc3 Be7 d5 exd5 cxd5
- Fascia: 9921 partite; vince il Bianco 52.8%, patta 6.8%, vince il Nero 40.4%
- Mosse più giocate: e6 57.1%, Nc6 30.3%, c6 5.0%, g6 2.0%, Bxf3 1.4%
- Fine della linea: copertura

## Posizione 186: 1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. f3 Bf5 5. g4

- FEN: `rn1qkb1r/ppp1pppp/5n2/3P1b2/3P2P1/5P2/PPP4P/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.93: Bg6 c4 e6 Nc3 c5 Be3 exd5 g5 Nfd7 cxd5
  - +1.07: Bd7 c4 e6 dxe6 fxe6 g5 Bb4+ Nc3 Ng8 Ne2
  - +1.23: Bc8 c4 g6 Nc3 Bg7 h4 O-O h5 c6 Bg5
- Fascia: 1685 partite; vince il Bianco 54.0%, patta 4.3%, vince il Nero 41.7%
- Mosse più giocate: Bg6 94.1%, Bc8 2.7%, Bd7 2.4%, Nxg4 0.7%, Bxg4 0.1%
- Avversario: **Bg6** (94.1%, 1585 partite, solida)
  - Base (mossa): Così l'alfiere si toglie dall'attacco del pedone in g4 e in g6 è al sicuro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Così l'alfiere si toglie dall'attacco del pedone in g4 e in g6 è al sicuro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:f5d7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:f5g6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 94,1% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c2c4]], compare nel 71,8% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"g6","attaccante":"g4","con":"p","da":"f5","pezzo":"b"},"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P2P1/5P2/PPP4P/RNBQKBNR b KQkq -","type":"effetto","uci":"f5g6"} [2] {"pos":"rn1qkb1r/ppp1pppp/5nb1/3P4/3P2P1/5P2/PPP4P/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P2P1/5P2/PPP4P/RNBQKBNR b KQkq -","type":"migliore","uci":"f5g6"} [4] {"a":"f5g6","b":"f5d7","distacco":"minimo","pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P2P1/5P2/PPP4P/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":94.06528189910979,"pos":"rn1qkb1r/ppp1pppp/5n2/3P1b2/3P2P1/5P2/PPP4P/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f5g6"} [6] {"level":4,"percent":71.84226740603819,"pos":"rn1qkb1r/ppp1pppp/5nb1/3P4/3P2P1/5P2/PPP4P/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c4"} [7] {"pos":"rn1qkb1r/ppp1pppp/5nb1/3P4/3P2P1/5P2/PPP4P/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"}

## Posizione 187: 1. e4 d6 2. d4 Nf6 3. Bd3 g6 4. Nf3 Bg7 5. O-O

- FEN: `rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.46: Nbd7 e5 dxe5 dxe5 Nd5 Re1 c6 Bc4 O-O Bxd5
  - +0.47: Nc6 c3 e5 h3 O-O Re1 a5 a4 h6 Na3
  - +0.48: O-O Re1 a5 h3 Nc6 c3 e5 a4 Re8 d5
  - +0.60: c5 c3 cxd4 cxd4 Bg4 Nbd2 Nc6 h3 Bxf3 Nxf3
  - +0.62: a5 e5 dxe5 dxe5 Nd5 Qe2 c6 Rd1 Qc7 Bc4
- Fascia: 6609 partite; vince il Bianco 49.1%, patta 6.1%, vince il Nero 44.8%
- Mosse più giocate: O-O 81.6%, Bg4 6.7%, Nc6 4.1%, Nbd7 2.6%, c6 2.2%
- Avversario: **O-O** (81.6%, 5393 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:b8d7]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'81,6% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:c2c3]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 21,7% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:f1e1]] [[f:7]], che difende il pedone in e4 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 w - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"b8d7"} [4] {"a":"b8d7","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":81.6008473293993,"pos":"rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":21.715721464465183,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 w - -","top":true,"type":"frequenza","uci":"c2c3"} [7] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 w - -","type":"migliore","uci":"f1e1"} [8] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"f1e1"}

## Posizione 188: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6

- FEN: `r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.18: O-O O-O Re1 a5 Bg5 h6 Bh4 Ba7 Na3 g5
  - +0.17: h3 a5 O-O O-O Re1 h6 Bb5 Ba7 Nbd2 Nh7
  - +0.15: Nbd2 a5 h3 O-O O-O h6 Bb5 Nh7 Re1 Ba7
  - +0.04: a4 a5
  - +0.02: a3 h6 O-O O-O h3 a5 Re1 Ba7 a4 Be6
- Fascia: 41014 partite; vince il Bianco 48.2%, patta 5.7%, vince il Nero 46.1%
- Mosse più giocate: O-O 25.8%, h3 23.5%, b4 11.1%, Bb3 9.9%, a4 9.8%
- La tua mossa: **O-O** (regola: identita)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:e1g1]] si gioca nel 22,5% dei casi [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:c8g4]], che compare nel 36,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:a7a5]] [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"openingId":"21a32ceaa9","pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"nome"} [3] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [5] {"a":"e1g1","b":"h2h3","distacco":"minimo","pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":22.504101018578567,"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"e1g1"} [7] {"level":3,"percent":36.57282935315514,"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"a7a5"}

## Posizione 189: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 O-O

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.24: O-O d6 h3 a5 Re1 h6 Bb5 Ba7 a4 Bd7
  - +0.22: Nbd2 d5 exd5 Nxd5 Ne4 Be7 O-O Nb6 Bb3 Bf5
  - +0.17: a4 a5 O-O d6 Re1 Be6 Bxe6 fxe6 Be3 Bxe3
  - +0.12: Bg5 h6 Bh4 g5 Bg3 d6 O-O a5 Re1 Ba7
- Fascia: 21846 partite; vince il Bianco 50.1%, patta 5.2%, vince il Nero 44.6%
- Mosse più giocate: O-O 46.9%, b4 12.9%, Bg5 10.4%, Nbd2 7.6%, Bb3 6.9%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Anche il Bianco arrocca corto, con il re in g1 e la torre in f1 [[f:1]]. Le due parti sono in equilibrio [[f:2]].
  - Approfondita: Arrocco corto anche per il Bianco: re in g1, torre in f1 [[f:1]]. È la prima scelta dell'analisi [[f:3]]. Anche [[l:P:b1d2]] è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:d7d6]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"b1d2","distacco":"minimo","pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","secondo":true,"type":"confronto"} [5] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","type":"migliore","uci":"d7d6"}

## Posizione 190: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 h6

- FEN: `r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.21: O-O Bb6 a4 d6 b4 a5 b5 Ne7 Re1 O-O
  - +0.21: Nbd2 O-O O-O d6 h3 a6 Re1 Ba7 a4 Re8
  - +0.19: b4 Be7 Qb3 O-O a4 d6 O-O Nb8 Re1 c6
- Fascia: 30570 partite; vince il Bianco 50.3%, patta 5.6%, vince il Nero 44.1%
- Mosse più giocate: O-O 40.1%, b4 17.1%, Nbd2 10.7%, h3 9.1%, a4 8.1%
- La tua mossa: **O-O** (regola: identita)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b1d2]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 35,4% delle partite [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:d7d6]]: la trovi nel 39,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c5b6]] [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"openingId":"aa2ca47cad","pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"nome"} [3] {"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [5] {"a":"e1g1","b":"b1d2","distacco":"minimo","pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":35.39858121918961,"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"level":3,"percent":39.358392741412835,"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c5b6"}

## Posizione 191: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 d6 5. d4 exd4

- FEN: `r1bqk1nr/ppp2ppp/2np4/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.44: cxd4 Bb6 d5 Ne5 Nxe5 dxe5 O-O Nf6 Nc3 O-O
  - 0.00: Bg5 f6 cxd4 fxg5 dxc5 g4 Nd4 Ne5 cxd6 Qxd6
  - -0.24: O-O Bg4 Qb3 Bxf3 Bxf7+ Kf8 gxf3 Nf6 Kh1 dxc3
- Fascia: 39957 partite; vince il Bianco 52.1%, patta 5.0%, vince il Nero 42.9%
- Mosse più giocate: cxd4 95.6%, O-O 2.1%, b4 0.5%, Qb3 0.5%, Nxd4 0.5%
- La tua mossa: **cxd4** (regola: migliore)
  - Base (mossa): Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone attacca l'alfiere in c5, che vale più del pedone [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Bianco prende in d4 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone attacca l'alfiere in c5, che vale più del pedone [[f:1]][[f:2]]. Il pedone in d4 tiene d'occhio la casa e5 al centro [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:c1g5]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:c3d4]] compare nel 92,6% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c5b4]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 57,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c5b6]] [[f:9]], che mette al sicuro l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c3d4"} [2] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c3d4"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"c3d4"} [4] {"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"c3d4"} [6] {"a":"c3d4","b":"c1g5","distacco":"piccolo","pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":92.62495675682601,"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"c3d4"} [8] {"level":3,"percent":57.75984943885529,"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c5b4"} [9] {"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c5b6"} [10] {"kind":"mette-in-salvo","params":{"a":"b6","attaccante":"d4","con":"p","da":"c5","pezzo":"b"},"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c5b6"}

## Posizione 192: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 d6

- FEN: `r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.18: O-O O-O Re1 a5 Bg5 h6 Bh4 Ba7 Na3 g5
  - +0.17: h3 a5 O-O O-O Re1 h6 Bb5 Ba7 Nbd2 Nh7
  - +0.15: Nbd2 a5 h3 O-O O-O h6 Bb5 Nh7 Re1 Ba7
  - +0.04: a4 a5
  - +0.02: a3 h6 O-O O-O h3 a5 Re1 Ba7 a4 Be6
- Fascia: 41014 partite; vince il Bianco 48.2%, patta 5.7%, vince il Nero 46.1%
- Mosse più giocate: O-O 25.8%, h3 23.5%, b4 11.1%, Bb3 9.9%, a4 9.8%
- La tua mossa: **O-O** (regola: identita)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:e1g1]] si gioca nel 22,5% dei casi [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:c8g4]], che compare nel 36,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:a7a5]] [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"openingId":"21a32ceaa9","pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"nome"} [3] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [5] {"a":"e1g1","b":"h2h3","distacco":"minimo","pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":22.504101018578567,"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"e1g1"} [7] {"level":3,"percent":36.57282935315514,"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"a7a5"}

## Posizione 193: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 O-O

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.24: O-O d6 h3 a5 Re1 h6 Bb5 Ba7 a4 Bd7
  - +0.22: Nbd2 d5 exd5 Nxd5 Ne4 Be7 O-O Nb6 Bb3 Bf5
  - +0.17: a4 a5 O-O d6 Re1 Be6 Bxe6 fxe6 Be3 Bxe3
  - +0.12: Bg5 h6 Bh4 g5 Bg3 d6 O-O a5 Re1 Ba7
- Fascia: 21846 partite; vince il Bianco 50.1%, patta 5.2%, vince il Nero 44.6%
- Mosse più giocate: O-O 46.9%, b4 12.9%, Bg5 10.4%, Nbd2 7.6%, Bb3 6.9%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Anche il Bianco arrocca corto, con il re in g1 e la torre in f1 [[f:1]]. Le due parti sono in equilibrio [[f:2]].
  - Approfondita: Arrocco corto anche per il Bianco: re in g1, torre in f1 [[f:1]]. È la prima scelta dell'analisi [[f:3]]. Anche [[l:P:b1d2]] è quasi allo stesso livello [[f:4]]. La posizione è in equilibrio [[f:2]]. Una possibile continuazione per il Nero è [[l:Q:d7d6]] [[f:5]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"b1d2","distacco":"minimo","pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQ -","secondo":true,"type":"confronto"} [5] {"pos":"r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -","type":"migliore","uci":"d7d6"}

## Posizione 194: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 h6

- FEN: `r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.21: O-O Bb6 a4 d6 b4 a5 b5 Ne7 Re1 O-O
  - +0.21: Nbd2 O-O O-O d6 h3 a6 Re1 Ba7 a4 Re8
  - +0.19: b4 Be7 Qb3 O-O a4 d6 O-O Nb8 Re1 c6
- Fascia: 30570 partite; vince il Bianco 50.3%, patta 5.6%, vince il Nero 44.1%
- Mosse più giocate: O-O 40.1%, b4 17.1%, Nbd2 10.7%, h3 9.1%, a4 8.1%
- La tua mossa: **O-O** (regola: identita)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Classical Variation, Giuoco Pianissimo» [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b1d2]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 35,4% delle partite [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:d7d6]]: la trovi nel 39,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c5b6]] [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"openingId":"aa2ca47cad","pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"nome"} [3] {"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [5] {"a":"e1g1","b":"b1d2","distacco":"minimo","pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":35.39858121918961,"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"level":3,"percent":39.358392741412835,"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c5b6"}

## Posizione 195: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Be7 5. O-O O-O

- FEN: `r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.29: Re1 d6 a4 Be6 Bxe6 fxe6 a5 a6 c3 h6
  - +0.22: Nc3 d6 a4 Na5 Ba2 c5 Bg5 Nc6 Bxf6 Bxf6
  - +0.21: h3 d6 a4 Be6 Bxe6 fxe6 a5 a6 Re1 Qe8
  - +0.20: Nbd2 d6 a4 Be6 Re1 a5 b3 h6 Bb2 Nh7
  - +0.16: Bb3 a5 Nc3 d6 a4 Kh8 h3 Be6 d4 Nxd4
- Fascia: 14863 partite; vince il Bianco 47.6%, patta 6.8%, vince il Nero 45.6%
- Mosse più giocate: c3 35.5%, Nc3 18.5%, h3 14.2%, Re1 9.5%, a3 6.4%
- La tua mossa: **Re1** (regola: migliore)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa della torre in e1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa della torre in e1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b1c3]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1800 a 2199 [[l:P:f1e1]] si vede nel 9,5% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:d7d6]], compare nel 75% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"f1e1"} [2] {"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"migliore","uci":"f1e1"} [4] {"a":"f1e1","b":"b1c3","distacco":"minimo","pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":9.466460337751464,"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w - -","type":"frequenza","uci":"f1e1"} [6] {"level":4,"percent":74.97034400948992,"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 b - -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 b - -","type":"migliore","uci":"d7d6"}

## Posizione 196: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 d5 5. exd5 Nxd5

- FEN: `r1bqkb1r/ppp2ppp/2n5/3np3/2B5/3P1N2/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.30: O-O Be7 Re1 f6 c3 Bg4 h3 Bh5 a4 a6
  - +0.11: Qe2 f6 O-O Nb6 Bb5 Bd6 a4 a5 Be3 O-O
  - +0.05: a4 Be7 O-O O-O Re1 Bg4 h3 Bh5 g4 Bg6
  - 0.00: Nc3 Be6 Ng5 Nxc3 Nxe6 Nxd1 Nxd8 Rxd8 Kxd1 Na5
  - 0.00: h3 Bf5 O-O Qd7 Nxe5 Nxe5 Qe2 f6 d4 O-O-O
- Fascia: 16690 partite; vince il Bianco 51.0%, patta 5.0%, vince il Nero 44.0%
- Mosse più giocate: O-O 53.0%, h3 11.1%, c3 8.4%, Nc3 5.6%, Bxd5 4.1%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:d1e2]], resta poco indietro [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 33% delle partite [[f:5]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:c8g4]]: la trovi nel 24,7% delle partite [[f:6]]. L'analisi risponde con [[l:Q:f8e7]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkb1r/ppp2ppp/2n5/3np3/2B5/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqkb1r/ppp2ppp/2n5/3np3/2B5/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/ppp2ppp/2n5/3np3/2B5/3P1N2/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d1e2","distacco":"piccolo","pos":"r1bqkb1r/ppp2ppp/2n5/3np3/2B5/3P1N2/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":33.03887987500751,"pos":"r1bqkb1r/ppp2ppp/2n5/3np3/2B5/3P1N2/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":2,"percent":24.68533886583679,"pos":"r1bqkb1r/ppp2ppp/2n5/3np3/2B5/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c8g4"} [7] {"pos":"r1bqkb1r/ppp2ppp/2n5/3np3/2B5/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f8e7"} [8] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2n5/3np3/2B5/3P1N2/PPP2PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"f8e7"}

## Posizione 197: 1. e4 e5 2. Nf3 Nc6 3. Bc4 h6 4. d4 exd4 5. Nxd4 Nxd4

- FEN: `r1bqkbnr/pppp1pp1/7p/8/2BnP3/8/PPP2PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +1.23: Qxd4 d6 Nc3 Nf6 e5 Nd7 exd6 Bxd6 Qxg7 Qe7+
  - -2.99: Nc3 Nc6 O-O d6 f4 Nf6 b3 Be7 Bb2 O-O
  - -3.15: O-O Nc6 Nc3 d6 f4 Nf6 b3 Be7 Bb2 O-O
  - -3.18: Be3 Nc6 Qe2 Bb4+ c3 Ba5 Na3 d6 O-O-O Bb6
  - -3.48: Bxf7+ Kxf7 Qxd4 Qf6 e5 Qc6 Qf4+ Ke8 Nc3 d6
- Fascia: 12515 partite; vince il Bianco 60.0%, patta 6.2%, vince il Nero 33.8%
- Mosse più giocate: Qxd4 99.8%, Bxf7+ 0.1%, Qd2 0.0%, Nc3 0.0%, Qd3 0.0%
- La tua mossa: **Qxd4** (regola: punizione)
  - Base (mossa): Il Bianco prende in d4 un cavallo con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un cavallo con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d5 ed e5 al centro [[f:1]][[f:2]]. Da d4 la donna protegge l'alfiere in c4, che prima era senza protezione [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b1c3]], la differenza è sensibile [[f:5]][[f:6]]. [[l:P:d1d4]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 99,4% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 29,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d6]] [[f:9]], che controlla la casa e5 al centro [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkbnr/pppp1pp1/7p/8/2BnP3/8/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"r1bqkbnr/pppp1pp1/7p/8/2BnP3/8/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"difende","params":{"attaccante":"","casa":"c4","chi":"","con":"q","da":"d4","pezzo":"b","stato":"scoperto"},"pos":"r1bqkbnr/pppp1pp1/7p/8/2BnP3/8/PPP2PPP/RNBQK2R w KQkq -","type":"effetto","uci":"d1d4"} [4] {"pos":"r1bqkbnr/pppp1pp1/7p/8/2BQP3/8/PPP2PPP/RNB1K2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1pp1/7p/8/2BnP3/8/PPP2PPP/RNBQK2R w KQkq -","type":"migliore","uci":"d1d4"} [6] {"a":"d1d4","b":"b1c3","distacco":"sensibile","pos":"r1bqkbnr/pppp1pp1/7p/8/2BnP3/8/PPP2PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":99.39104477611941,"pos":"r1bqkbnr/pppp1pp1/7p/8/2BnP3/8/PPP2PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [8] {"level":2,"percent":29.41209354327774,"pos":"r1bqkbnr/pppp1pp1/7p/8/2BQP3/8/PPP2PPP/RNB1K2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"r1bqkbnr/pppp1pp1/7p/8/2BQP3/8/PPP2PPP/RNB1K2R b KQkq -","type":"migliore","uci":"d7d6"} [10] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"r1bqkbnr/pppp1pp1/7p/8/2BQP3/8/PPP2PPP/RNB1K2R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 198: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Be7

- FEN: `rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.66: Bf4 Nc6 Qd2 Nxd4 Qxd4 O-O O-O-O Be6 Be2 a6
  - +0.51: g3 O-O Bg2 a5 O-O Re8 Re1 Bf8 h3 c6
  - +0.35: Be2 O-O Bf4 Nc6 O-O Bd7 Qd2 Re8 Rad1 Bf8
  - +0.32: h3 O-O Bd3 Re8 O-O a6 Re1 h6 Bd2 Nbd7
  - +0.30: Bd3 O-O h3 Re8 O-O Nbd7 Re1 Nc5 Bf4 c6
- Fascia: 53349 partite; vince il Bianco 52.1%, patta 6.1%, vince il Nero 41.9%
- Mosse più giocate: Bc4 29.2%, Bd3 15.6%, Bf4 13.1%, Be2 12.0%, Be3 10.0%
- La tua mossa: **Bf4** (regola: migliore)
  - Base (mossa): L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g2g3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c1f4]] si gioca nel 13,1% dei casi [[f:7]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 74,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [6] {"a":"c1f4","b":"g2g3","distacco":"minimo","pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":13.10989896717839,"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c1f4"} [8] {"level":4,"percent":74.39488713625238,"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 199: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Be7 5. Nc3 Nf6

- FEN: `rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.66: Bf4 Nc6 Qd2 Nxd4 Qxd4 O-O O-O-O Be6 Be2 a6
  - +0.51: g3 O-O Bg2 a5 O-O Re8 Re1 Bf8 h3 c6
  - +0.35: Be2 O-O Bf4 Nc6 O-O Bd7 Qd2 Re8 Rad1 Bf8
  - +0.32: h3 O-O Bd3 Re8 O-O a6 Re1 h6 Bd2 Nbd7
  - +0.30: Bd3 O-O h3 Re8 O-O Nbd7 Re1 Nc5 Bf4 c6
- Fascia: 53349 partite; vince il Bianco 52.1%, patta 6.1%, vince il Nero 41.9%
- Mosse più giocate: Bc4 29.2%, Bd3 15.6%, Bf4 13.1%, Be2 12.0%, Be3 10.0%
- La tua mossa: **Bf4** (regola: migliore)
  - Base (mossa): L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g2g3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c1f4]] si gioca nel 13,1% dei casi [[f:7]]. Aspettati [[l:Q:e8g8]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 74,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1f4"} [6] {"a":"c1f4","b":"g2g3","distacco":"minimo","pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":13.10989896717839,"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c1f4"} [8] {"level":4,"percent":74.39488713625238,"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 200: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nf3 Nxe4 5. d4 d5

- FEN: `rnbqkb1r/ppp2ppp/8/3p4/3Pn3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.20: Bd3 Nc6 O-O Be7 Nbd2 Nxd2 Bxd2 Bg4 h3 Bh5
  - 0.00: Bb5+ c6 Bd3 Bd6 O-O O-O c4 Re8 Nc3 Bg4
  - 0.00: Be2 Bd6 O-O O-O c4 c6 Qb3 h6 Re1 Re8
  - 0.00: Nbd2 Bd6 Bd3 O-O Nxe4 dxe4 Bxe4 Re8 Ne5 Qh4
  - 0.00: h3 Bb4+ c3 Bd6 Bd3 O-O O-O Re8 c4 dxc4
- Fascia: 18268 partite; vince il Bianco 49.8%, patta 8.0%, vince il Nero 42.3%
- Mosse più giocate: Bd3 85.2%, c4 4.9%, Be2 2.4%, Nc3 2.2%, Nbd2 1.6%
- La tua mossa: **Bd3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la preferisce alla mossa [[l:P:f1b5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:f1d3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'85,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:f8d6]], che compare nel 38,2% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f8e7]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"pos":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1d3"} [6] {"a":"f1d3","b":"f1b5","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":85.19268666520692,"pos":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"level":4,"percent":38.22319362303934,"pos":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [9] {"pos":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"migliore","uci":"f8e7"} [10] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/8/3p4/3Pn3/3B1N2/PPP2PPP/RNBQK2R b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 201: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6 5. Nc3 Bc5

- FEN: `r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +1.45: h3 O-O d3 b5 Be2 Qd6 Bf3 Nd7 Bg4 Bb7
  - +1.08: Qf3 Ng4 Nd1 O-O h3 Ne5 Qg3 Nd7 Be2 f5
  - +1.05: f3 O-O a4 Re8 Bc4 Qd6 d3 Nd5 Qe2 Nf4
  - +1.02: Qe2 O-O g3 Ng4 Nd1 Ne5 Ne3 Bxe3 Qxe3 f5
  - +0.16: Be2 Qd4 O-O Nxe4 Bf3 Ng5 d3 Nxf3+ Qxf3 Qg4
- Fascia: 17098 partite; vince il Bianco 44.5%, patta 4.0%, vince il Nero 51.6%
- Mosse più giocate: h3 29.4%, Bc4 23.1%, Be2 22.9%, d3 15.3%, d4 2.5%
- La tua mossa: **h3** (regola: migliore)
  - Base (mossa): Dopo questa mossa il vantaggio del Bianco è chiaro [[f:1]].
  - Approfondita: Dopo questa mossa il vantaggio del Bianco è chiaro [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:d1f3]], resta poco indietro [[f:2]][[f:3]]. La mossa [[l:P:h2h3]] compare nel 21,3% delle partite tra giocatori da 1400 a 1799 [[f:4]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:d8d4]], che compare nel 32,1% delle partite [[f:5]]. L'analisi risponde con [[l:Q:c8e6]] [[f:6]], che porta in gioco l'alfiere [[f:7]].
  - Fatti: [1] {"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N4P/PPPP1PP1/R1BQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [2] {"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [3] {"a":"h2h3","b":"d1f3","distacco":"piccolo","pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [4] {"level":3,"percent":21.28394664952595,"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"h2h3"} [5] {"level":3,"percent":32.115756583841694,"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N4P/PPPP1PP1/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8d4"} [6] {"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N4P/PPPP1PP1/R1BQKB1R b KQkq -","type":"migliore","uci":"c8e6"} [7] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N4P/PPPP1PP1/R1BQKB1R b KQkq -","type":"effetto","uci":"c8e6"}

## Posizione 202: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6 4. Bxc6 bxc6 5. O-O Bg7

- FEN: `r1bqk1nr/p2pppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.23: Re1 Qc7 Na3 d5 d3 Nf6 h3 Nd7 c3 Bb7
  - +0.07: d3 d6 e5 Bg4 exd6 exd6 Re1+ Ne7 Nbd2 O-O
  - +0.06: c3 Nf6 Re1 O-O d4 cxd4 cxd4 d6 h3 c5
  - 0.00: a3 a5 Re1 Nh6 d3 O-O e5 f6 exf6 Rxf6
  - 0.00: h3 e5 c3 Ne7 d4 cxd4 cxd4 exd4 Nxd4 d5
- Fascia: 4846 partite; vince il Bianco 53.8%, patta 6.7%, vince il Nero 39.5%
- Mosse più giocate: Re1 27.4%, c3 26.0%, d3 17.5%, e5 9.2%, Nc3 7.9%
- La tua mossa: **Re1** (regola: migliore)
  - Base (mossa): La torre in e1 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: La torre in e1 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. È la prima scelta dell'analisi: la seconda, [[l:P:d2d3]], resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f1e1]] compare nel 27,4% delle partite [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:d7d6]]: la trovi nel 27,2% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g8h6]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"r","da":"e1","pezzo":"p","stato":"scoperto"},"pos":"r1bqk1nr/p2pppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [2] {"pos":"r1bqk1nr/p2pppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/p2pppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [4] {"a":"f1e1","b":"d2d3","distacco":"piccolo","pos":"r1bqk1nr/p2pppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":27.404044572843585,"pos":"r1bqk1nr/p2pppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"f1e1"} [6] {"level":4,"percent":27.245283018867923,"pos":"r1bqk1nr/p2pppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"pos":"r1bqk1nr/p2pppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"g8h6"} [8] {"kind":"sviluppa","params":{"a":"h6","da":"g8","pezzo":"n"},"pos":"r1bqk1nr/p2pppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"effetto","uci":"g8h6"}

## Posizione 203: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6 4. Bxc6 dxc6 5. O-O Bg7

- FEN: `r1bqk1nr/pp2ppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.32: Re1 Nf6 d3 O-O a4 a5 h3 Ne8 e5 Nc7
  - +0.30: h3 Nf6 d3 O-O Nc3 Ne8 Be3 b6 Qd2 e5
  - +0.29: d3 Nf6 h3 O-O Nc3 Ne8 a4 Nc7 Be3 Ne6
  - +0.28: a4 Nf6 d3 O-O h3 Ne8 Nc3 Nc7 Be3 Ne6
  - +0.21: Qe1 Nf6 d3 O-O Nc3 b6 Be3 Nh5 h3 e5
- Fascia: 2917 partite; vince il Bianco 47.8%, patta 7.4%, vince il Nero 44.8%
- Mosse più giocate: d3 32.4%, c3 22.6%, Re1 12.7%, Nc3 9.4%, h3 8.6%
- La tua mossa: **Re1** (regola: migliore)
  - Base (mossa): La torre in e1 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: La torre in e1 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:h2h3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:f1e1]] compare nel 12,7% delle partite tra giocatori da 1800 a 2199 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e5]], compare nel 43,8% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"r","da":"e1","pezzo":"p","stato":"scoperto"},"pos":"r1bqk1nr/pp2ppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"f1e1"} [2] {"pos":"r1bqk1nr/pp2ppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pp2ppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"f1e1"} [4] {"a":"f1e1","b":"h2h3","distacco":"minimo","pos":"r1bqk1nr/pp2ppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":12.718546451834076,"pos":"r1bqk1nr/pp2ppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq -","type":"frequenza","uci":"f1e1"} [6] {"level":4,"percent":43.78378378378379,"pos":"r1bqk1nr/pp2ppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","top":true,"type":"frequenza","uci":"e7e5"} [7] {"pos":"r1bqk1nr/pp2ppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -","type":"migliore","uci":"e7e5"}

## Posizione 204: 1. e4 c5 2. Nf3 Nc6 3. Bb5 e6 4. O-O Nge7 5. Re1 a6

- FEN: `r1bqkb1r/1p1pnppp/p1n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.42: Bf1 d5 exd5 Nxd5 d4 Nf6 Be3 Be7 c4 cxd4
  - +0.22: Bxc6 Nxc6 d4 cxd4 Nxd4 d6 Nxc6 bxc6 b3 Be7
  - +0.07: Be2 Nd4 Nxd4 cxd4 c3 Nc6 Na3 Bd6 Nc2 Be5
  - -0.01: Bc4 d5 exd5 Nxd5 d4 Nb6 Bd3 cxd4 a3 Be7
  - -0.12: Bd3 g6 c3 Bg7 Bc2 e5 a3 O-O b4 c4
- Fascia: 1248 partite; vince il Bianco 52.7%, patta 7.4%, vince il Nero 39.9%
- Mosse più giocate: Bf1 87.4%, Bxc6 9.9%, Bc4 1.2%, Be2 0.8%, Bd3 0.4%
- La tua mossa: **Bf1** (regola: migliore)
  - Base (mossa): L'alfiere era sotto il tiro del pedone in a6: in f1 si mette al sicuro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: L'alfiere era sotto il tiro del pedone in a6: in f1 si mette al sicuro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:b5c6]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b5f1]] compare nell'87,4% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:d7d5]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 39,2% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b7b6]] [[f:7]], che difende il pedone in c5 [[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"f1","attaccante":"a6","con":"p","da":"b5","pezzo":"b"},"pos":"r1bqkb1r/1p1pnppp/p1n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"effetto","uci":"b5f1"} [2] {"pos":"r1bqkb1r/1p1pnppp/p1n1p3/2p5/4P3/5N2/PPPP1PPP/RNBQRBK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/1p1pnppp/p1n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -","type":"migliore","uci":"b5f1"} [4] {"a":"b5f1","b":"b5c6","distacco":"piccolo","pos":"r1bqkb1r/1p1pnppp/p1n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":87.4198717948718,"pos":"r1bqkb1r/1p1pnppp/p1n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1 w kq -","top":true,"type":"frequenza","uci":"b5f1"} [6] {"level":4,"percent":39.24977127172918,"pos":"r1bqkb1r/1p1pnppp/p1n1p3/2p5/4P3/5N2/PPPP1PPP/RNBQRBK1 b kq -","top":true,"type":"frequenza","uci":"d7d5"} [7] {"pos":"r1bqkb1r/1p1pnppp/p1n1p3/2p5/4P3/5N2/PPPP1PPP/RNBQRBK1 b kq -","type":"migliore","uci":"b7b6"} [8] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"b6","pezzo":"p","stato":"scoperto"},"pos":"r1bqkb1r/1p1pnppp/p1n1p3/2p5/4P3/5N2/PPPP1PPP/RNBQRBK1 b kq -","type":"effetto","uci":"b7b6"}

## Posizione 205: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Be3 Ng4 Bg5 h6 Bh4 g5 Bg3 Bg7 h3 Ne5
  - +0.24: Be2 e5 Nb3 Be7 Be3 Be6 Nd5 Nxd5 exd5 Bf5
  - +0.23: h3 e6 g4 d5 exd5 Nxd5 Nde2 h5 Nxd5 exd5
- Fascia: 207417 partite; vince il Bianco 47.4%, patta 5.8%, vince il Nero 46.8%
- Mosse più giocate: Bg5 20.0%, Be3 19.4%, Be2 13.7%, Bc4 13.4%, f3 9.4%
- La tua mossa: **Be3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e3 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e3 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Najdorf Variation, English Attack» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c1e3]] compare nel 19,4% delle partite tra giocatori da 1800 a 2199 [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e7e5]]: la trovi nel 53% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:e7e6]] [[f:9]], che controlla la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"openingId":"aa8479a2db","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"f1e2","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":19.353765602626595,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c1e3"} [8] {"level":4,"percent":53.00695148801425,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [9] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 206: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 g6

- FEN: `rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.41: Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5 exd5 Nxd5
  - +0.36: f3 Bg7 Be3 O-O Qd2 Nc6 O-O-O d5 exd5 Nxd5
  - +0.21: Bc4 Bg7 f3 Qb6 Bb5+ Bd7 Be3 Qc7 Qd2 a6
  - +0.12: Bb5+ Nbd7 Be3 Bg7 f3 a6 Be2 d5 Nxd5 Nxd5
  - +0.07: g3 Bg7 Bg2 O-O h3 Nc6 Be3 Bd7 O-O Qc8
- Fascia: 74099 partite; vince il Bianco 45.8%, patta 6.1%, vince il Nero 48.1%
- Mosse più giocate: Be3 38.1%, Bc4 15.1%, f3 11.0%, Be2 10.0%, Bg5 8.7%
- La tua mossa: **Be3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e3 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e3 [[f:1]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Siciliana Dragone» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f2f3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c1e3]] compare nel 38,1% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:f8g7]]: la trovi nel 93,9% delle partite [[f:8]]. L'analisi risponde con [[l:Q:a7a6]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"openingId":"171638b465","pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"f2f3","distacco":"minimo","pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":38.143564690481654,"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [8] {"level":4,"percent":93.91328908346279,"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [9] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 207: 1. e4 c5 2. Nf3 d6 3. Nc3 Nc6 4. d4 cxd4 5. Nxd4 Nf6

- FEN: `r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: Bc4 Qb6 Nb3 e6 Bf4 Ne5 Be2 Bd7 Qd2 Be7
  - +0.29: Bg5 Bd7 Qd2 a6 O-O-O e6 f4 Be7 Nf3 b5
  - +0.23: Bb5 Bd7 Be3 Ng4 Nxc6 Nxe3 Nxd8 Nxd1 Nxf7 Nxc3
  - +0.13: f3 e5 Nb3 Be6 Be3 d5 exd5 Nxd5 Nxd5 Qxd5
  - +0.12: a3 g6 f3 Bg7 Be3 O-O Qd2 d5 O-O-O dxe4
- Fascia: 56204 partite; vince il Bianco 47.3%, patta 6.2%, vince il Nero 46.6%
- Mosse più giocate: Be3 23.4%, Bg5 14.9%, Bc4 13.5%, Bb5 13.0%, Be2 12.2%
- La tua mossa: **Bc4** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Classical Variation, Sozin Attack» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c1g5]], che però è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:f1c4]] compare nel 13,5% delle partite tra giocatori da 1800 a 2199 [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:g7g6]], che compare nel 31,3% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1c4"} [4] {"openingId":"cd9b3c92b9","pos":"r1bqkb1r/pp2pppp/2np1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pp2pppp/2np1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1c4"} [7] {"a":"f1c4","b":"c1g5","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":13.488363817521885,"pos":"r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1c4"} [9] {"level":4,"percent":31.330949543106872,"pos":"r1bqkb1r/pp2pppp/2np1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"}

## Posizione 208: 1. e4 c5 2. Nf3 g6 3. d4 cxd4 4. Nxd4 Bg7 5. c4 Nc6

- FEN: `r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/8/PP3PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.31: Be3 Qb6 Nb3 Qd8 Qd2 Nf6 f3 d6 Be2 Be6
  - +0.16: Nc2 d6 Be2 Be6 Ne3 Rc8 O-O Nf6 Nc3 Na5
  - 0.00: Nb3 d6 Be2 a5 a4 b6 Nc3 Bb7 Be3 Nf6
- Fascia: 23695 partite; vince il Bianco 52.6%, patta 7.5%, vince il Nero 39.9%
- Mosse più giocate: Be3 89.3%, Nxc6 5.7%, Nc2 2.4%, Nb3 0.9%, Nc3 0.9%
- La tua mossa: **Be3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e3: da lì difende il cavallo in d4, che il cavallo in c6 attacca [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Accelerated Dragon, Maróczy Bind» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e3: da lì difende il cavallo in d4, che il cavallo in c6 attacca [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Accelerated Dragon, Maróczy Bind» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4c2]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1e3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'89,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 58,5% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d8b6]] [[f:9]], che attacca il pedone in b2 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/8/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"difende","params":{"attaccante":"c6","casa":"d4","chi":"n","con":"b","da":"e3","pezzo":"n","stato":"attaccato"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/8/PP3PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"openingId":"d03210d84d","pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/4B3/PP3PPP/RN1QKB1R b KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/4B3/PP3PPP/RN1QKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/8/PP3PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"d4c2","distacco":"minimo","pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/8/PP3PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":89.30998100865162,"pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/8/PP3PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [8] {"level":4,"percent":58.458983436038636,"pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/4B3/PP3PPP/RN1QKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/4B3/PP3PPP/RN1QKB1R b KQkq -","type":"migliore","uci":"d8b6"} [10] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/4B3/PP3PPP/RN1QKB1R b KQkq -","type":"effetto","uci":"d8b6"}

## Posizione 209: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5

- FEN: `rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.27: Be3 cxd4 Qxd4 Bc5 Qd2 Nc6 Bxc5 Nxc5 Nf3 Bd7
  - +0.26: Nf3 Nc6 Be3 a6 Ne2 Be7 h4 cxd4 Nexd4 Nc5
  - 0.00: Nce2 Be7 Nf3 O-O c3 Nc6 Be3 f6 g3 Qb6
- Fascia: 31032 partite; vince il Bianco 48.7%, patta 5.9%, vince il Nero 45.4%
- Mosse più giocate: Nf3 82.2%, Be3 10.9%, Nce2 3.2%, dxc5 1.8%, Bb5 0.9%
- La tua mossa: **Be3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e3: da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e3: da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Lasciando c1, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c1e3]] si gioca nel 10,9% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:b8c6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 57,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c5d4]] [[f:9]], che prende il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"b","da":"e3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1e3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"effetto","uci":"c1e3"} [4] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":10.882315029646817,"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N5/PPP3PP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c1e3"} [8] {"level":4,"percent":57.165395740205106,"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"migliore","uci":"c5d4"} [10] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"effetto","uci":"c5d4"}

## Posizione 210: 1. e4 e6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Nxf6+ Qxf6

- FEN: `rnb1kb1r/ppp2ppp/4pq2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.57: Nf3 h6 Bd3 Bd6 Qe2 Nc6 c3 Bd7 O-O O-O
  - +0.55: Bd3 h6 Nf3 Bd6 Qe2 Nc6 c3 Bd7 O-O O-O
  - +0.40: c3 h6 Nf3 Bd6 Bd3 Bd7 Nd2 O-O Ne4 Qh4
  - +0.33: Be3 Nc6 Qd2 Bd7 O-O-O h6 a3 Bd6 f4 Ne7
  - +0.15: h4 Nc6 c3 e5 d5 Bc5 Qe2 Nb8 Nf3 O-O
- Fascia: 11484 partite; vince il Bianco 59.4%, patta 6.4%, vince il Nero 34.1%
- Mosse più giocate: Nf3 83.2%, Bd3 7.4%, c3 5.9%, Be3 2.0%, Bc4 0.3%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo in f3 difende il pedone in d4, che la donna in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il cavallo in f3 difende il pedone in d4, che la donna in f6 attacca [[f:1]]. Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:f1d3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g1f3]] compare nell'83,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:h7h6]], compare nel 49,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnb1kb1r/ppp2ppp/4pq2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnb1kb1r/ppp2ppp/4pq2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnb1kb1r/ppp2ppp/4pq2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rnb1kb1r/ppp2ppp/4pq2/8/3P4/5N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kb1r/ppp2ppp/4pq2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"f1d3","distacco":"minimo","pos":"rnb1kb1r/ppp2ppp/4pq2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":83.21142459073494,"pos":"rnb1kb1r/ppp2ppp/4pq2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":49.115319640793096,"pos":"rnb1kb1r/ppp2ppp/4pq2/8/3P4/5N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [9] {"pos":"rnb1kb1r/ppp2ppp/4pq2/8/3P4/5N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"h7h6"}

## Posizione 211: 1. e4 e6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7 5. Bd3 Ngf6

- FEN: `r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B4/PPP2PPP/R1BQK1NR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.36: Nf3 Nxe4 Bxe4 Nf6 Bd3 c5 Be3 Qc7 Qe2 Bd7
  - +0.23: Nxf6+ Nxf6 Nf3 c5 Be3 Qc7 Qe2 a6 O-O b6
  - +0.13: c3 c5 Nf3 Nxe4 Bxe4 cxd4 Nxd4 Bc5 Nb3 O-O
  - +0.12: Qe2 Nxe4 Bxe4 c5 Nf3 Nf6 O-O Nxe4 Qxe4 Qd5
  - +0.01: Be3 Nxe4 Bxe4 Nf6 Bd3 Nd5 Bd2 c5 Nf3 cxd4
- Fascia: 4352 partite; vince il Bianco 49.2%, patta 8.1%, vince il Nero 42.7%
- Mosse più giocate: Nf3 36.7%, Bg5 16.8%, Nxf6+ 12.5%, c3 9.4%, Qe2 8.7%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Da f3 il cavallo protegge il pedone in d4, che prima era senza protezione [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:e4f6]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g1f3]] compare nel 36,7% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f6e4]], compare nel 54,8% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B4/PPP2PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B4/PPP2PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B4/PPP2PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"kind":"difende","params":{"attaccante":"","casa":"d4","chi":"","con":"n","da":"f3","pezzo":"p","stato":"scoperto"},"pos":"r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B4/PPP2PPP/R1BQK1NR w KQkq -","type":"effetto","uci":"g1f3"} [5] {"pos":"r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B1N2/PPP2PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B4/PPP2PPP/R1BQK1NR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"e4f6","distacco":"minimo","pos":"r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B4/PPP2PPP/R1BQK1NR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":36.69577205882353,"pos":"r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B4/PPP2PPP/R1BQK1NR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"level":4,"percent":54.791834851804865,"pos":"r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B1N2/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [10] {"pos":"r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B1N2/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"f6e4"}

## Posizione 212: 1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+

- FEN: `rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.45: bxc3 Ne7 Qg4 cxd4 Bd3 Qc7 Ne2 dxc3 Qxg7 Rg8
  - -4.36: Bd2 Bxd2+ Qxd2 Nc6 Nf3 Bd7 b4 cxd4 b5 Na5
  - -5.40: Ke2 Bxd4 Nf3 Nc6 Nxd4 Nxd4+ Ke1 Qh4 Be3 Qe4
  - -6.73: Qd2 Bxd2+ Bxd2 Nc6 O-O-O cxd4 Nf3 Qc7 Re1 Bd7
- Fascia: 9879 partite; vince il Bianco 51.2%, patta 5.8%, vince il Nero 43.0%
- Mosse più giocate: bxc3 100.0%
- La tua mossa: **bxc3** (regola: migliore)
  - Base (mossa): Il Bianco prende in c3 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il Bianco prende in c3 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. L'analisi la preferisce alla mossa [[l:P:c1d2]], che resta più indietro [[f:6]][[f:7]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b2c3]] compare nel 100% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g8e7]], compare nel 34,3% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c3","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [3] {"kind":"para-scacco","params":{"a":"c3","modo":"prende","pezzo":"p"},"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"b2c3"} [4] {"openingId":"05e24d4549","pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"b2c3"} [7] {"a":"b2c3","b":"c1d2","distacco":"sensibile","pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":100,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b2c3"} [9] {"level":4,"percent":34.25602078545019,"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8e7"} [10] {"pos":"rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8e7"}

## Posizione 213: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6

- FEN: `rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.22: c3 Bd6 Bd3 O-O Ne2 Re8 Qc2 h6 O-O Nd7
  - +0.18: Bc4 Bd6 Qe2+ Qe7 Qxe7+ Bxe7 Bd3 Na6 Bxa6 bxa6
  - +0.18: Be3 Bd6 Bd3 Nd7 Ne2 f5 O-O Nf6 g3 O-O
  - +0.09: Nf3 Bd6 c4 O-O Be2 Re8 O-O Na6 Re1 Nc7
- Fascia: 85904 partite; vince il Bianco 47.8%, patta 7.4%, vince il Nero 44.8%
- Mosse più giocate: Nf3 43.1%, c3 28.1%, Bc4 11.7%, Be3 5.2%, Bf4 4.0%
- La tua mossa: **c3** (regola: migliore)
  - Base (mossa): Il pedone in c3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in c3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Ora l'alfiere in f8 non ha più libera la casa b4, controllata dal pedone in c3 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1c4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:c2c3]] si vede nel 12,4% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:f8d6]], compare nel 69,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"f8","da":"c3","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [4] {"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c2c3"} [6] {"a":"c2c3","b":"f1c4","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":12.418679640210444,"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c2c3"} [8] {"level":3,"percent":69.12736386420598,"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [9] {"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8d6"}

## Posizione 214: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6

- FEN: `rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.28: Nf3 Nd7 h4 h6 h5 Bh7 Bd3 Bxd3 Qxd3 e6
  - +0.24: h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6
  - +0.15: Bf4 e6 h4 h6 Nf3 Nd7 Bd3 Bxd3 Qxd3 Ngf6
  - +0.14: N1e2 Nf6 c3 Nbd7 h4 h6 Nf4 Bh7 Bd3 Bxd3
  - +0.13: Be3 Qb6 Nf3 e6 Bd3 Nf6 O-O Qc7 c4 Be7
- Fascia: 82308 partite; vince il Bianco 50.8%, patta 7.0%, vince il Nero 42.2%
- Mosse più giocate: Nf3 54.6%, h4 29.0%, c3 4.3%, Bc4 3.0%, f4 2.5%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo in f3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in f3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:h2h4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:g1f3]] compare nel 61,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e7e6]], compare nel 34,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"h2h4","distacco":"minimo","pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":61.20359426398758,"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":34.139254012576906,"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 215: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nd7 5. c3 Ngf6

- FEN: `r1bqkb1r/pp1npppp/2p2n2/8/3PN3/2P5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.36: Nxf6+ Nxf6 Nf3 Bg4 h3 Bxf3 Qxf3 Qd5 Be2 e6
  - +0.26: Bd3 Nxe4 Bxe4 Nf6 Bd3 Qd5 Nf3 Bg4 Be2 e6
  - +0.14: Qe2 Nxe4 Qxe4 Nf6 Qe5 Qd5 Nf3 Bg4 Qxd5 Nxd5
  - +0.13: Qd3 Nxe4 Qxe4 Nf6 Qe5 Qd5 Nf3 Bf5 Nh4 Bc2
  - +0.12: Qc2 Nxe4 Qxe4 Nf6 Qe5 Qd5 Nf3 Bg4 Qxd5 Nxd5
- Fascia: 867 partite; vince il Bianco 54.0%, patta 7.2%, vince il Nero 38.9%
- Mosse più giocate: Nxf6+ 38.9%, Bd3 31.9%, Ng3 20.5%, f3 3.3%, Ng5 3.1%
- La tua mossa: **Nxf6+** (regola: migliore)
  - Base (mossa): Il Bianco prende in f6 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in f6 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:f1d3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e4f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 38,9% delle partite [[f:6]]. Aspettati [[l:Q:d7f6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 99,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqkb1r/pp1npppp/2p2n2/8/3PN3/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4f6"} [2] {"kind":"scacco","params":{"da":"f6","pezzo":"n"},"pos":"r1bqkb1r/pp1npppp/2p2n2/8/3PN3/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4f6"} [3] {"pos":"r1bqkb1r/pp1npppp/2p2N2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp1npppp/2p2n2/8/3PN3/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4f6"} [5] {"a":"e4f6","b":"f1d3","distacco":"minimo","pos":"r1bqkb1r/pp1npppp/2p2n2/8/3PN3/2P5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":38.86966551326413,"pos":"r1bqkb1r/pp1npppp/2p2n2/8/3PN3/2P5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4f6"} [7] {"level":4,"percent":99.10979228486647,"pos":"r1bqkb1r/pp1npppp/2p2N2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7f6"} [8] {"pos":"r1bqkb1r/pp1npppp/2p2N2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7f6"}

## Posizione 216: 1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. f3 Bf5 5. g4 Bg6

- FEN: `rn1qkb1r/ppp1pppp/5nb1/3P4/3P2P1/5P2/PPP4P/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.96: c4 c5 g5 Nfd7 h4 cxd4 h5 Bf5 Ne2 e5
  - +0.38: h4 h5 c4 hxg4 fxg4 e6 Nc3 exd5 cxd5 Qe7+
  - 0.00: Nc3 Nxd5 f4 e6 Bg2 Bb4 Bd2 Bxc3 bxc3 Nc6
  - 0.00: Bg2 Nxd5 f4 e6 Nc3 Bb4 Bd2 Bxc3 bxc3 Nc6
- Fascia: 1623 partite; vince il Bianco 53.0%, patta 4.3%, vince il Nero 42.7%
- Mosse più giocate: c4 71.8%, h4 18.6%, Bb5+ 3.2%, Nc3 1.8%, f4 1.4%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): Il pedone in d5, sotto il tiro della donna in d8, riceve la difesa del pedone in c4 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in d5, sotto il tiro della donna in d8, riceve la difesa del pedone in c4 [[f:1]]. La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:h2h4]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:c2c4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 71,8% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:e7e6]], compare nel 79% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d5","chi":"q","con":"p","da":"c4","pezzo":"p","stato":"attaccato"},"pos":"rn1qkb1r/ppp1pppp/5nb1/3P4/3P2P1/5P2/PPP4P/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rn1qkb1r/ppp1pppp/5nb1/3P4/3P2P1/5P2/PPP4P/RNBQKBNR w KQkq -","type":"effetto","uci":"c2c4"} [3] {"pos":"rn1qkb1r/ppp1pppp/5nb1/3P4/2PP2P1/5P2/PP5P/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkb1r/ppp1pppp/5nb1/3P4/3P2P1/5P2/PPP4P/RNBQKBNR w KQkq -","type":"migliore","uci":"c2c4"} [5] {"a":"c2c4","b":"h2h4","distacco":"sensibile","pos":"rn1qkb1r/ppp1pppp/5nb1/3P4/3P2P1/5P2/PPP4P/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":71.84226740603819,"pos":"rn1qkb1r/ppp1pppp/5nb1/3P4/3P2P1/5P2/PPP4P/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c2c4"} [7] {"level":4,"percent":78.95637296834902,"pos":"rn1qkb1r/ppp1pppp/5nb1/3P4/2PP2P1/5P2/PP5P/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"rn1qkb1r/ppp1pppp/5nb1/3P4/2PP2P1/5P2/PP5P/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 217: 1. e4 d6 2. d4 Nf6 3. Bd3 g6 4. Nf3 Bg7 5. O-O O-O

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.47: Re1 Nc6 h3 a5 c3 e5 a4 b6 Na3 exd4
  - +0.43: c3 Nbd7 Be3 b6 Nbd2 e5 a4 a5 h3 Qe7
  - +0.42: a4 Nc6 Re1 e5 dxe5 dxe5 c3 Be6 Qc2 Nh5
  - +0.40: h3 Nbd7 c4 e5 Nc3 exd4 Nxd4 Re8 Re1 Ne5
  - +0.30: Be3 e5 c3 Nc6 d5 Ne7 c4 Nd7 Nc3 f5
- Fascia: 5572 partite; vince il Bianco 49.2%, patta 6.1%, vince il Nero 44.7%
- Mosse più giocate: c3 21.7%, h3 21.4%, Re1 17.8%, c4 12.5%, Bg5 6.4%
- La tua mossa: **Re1** (regola: migliore)
  - Base (mossa): La torre in e1 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: La torre in e1 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c3]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:f1e1]] si gioca nel 17,8% dei casi [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:c8g4]]: la trovi nel 29,3% delle partite [[f:6]]. L'analisi risponde con [[l:Q:a7a5]] [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"r","da":"e1","pezzo":"p","stato":"attaccato"},"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 w - -","type":"effetto","uci":"f1e1"} [2] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQR1K1 b - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 w - -","type":"migliore","uci":"f1e1"} [4] {"a":"f1e1","b":"c2c3","distacco":"minimo","pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 w - -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":17.821249102656136,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1 w - -","type":"frequenza","uci":"f1e1"} [6] {"level":4,"percent":29.305135951661633,"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQR1K1 b - -","top":true,"type":"frequenza","uci":"c8g4"} [7] {"pos":"rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQR1K1 b - -","type":"migliore","uci":"a7a5"}

## Posizione 218: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O

- FEN: `r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: a5 Re1 O-O h3 h6 Bb5 Ba7 Nbd2 Ne7 d4
  - +0.14: O-O Re1 a5 h3 h6 Bb3 Be6 Ba4 Ba7 d4
  - +0.26: h6 b4 Bb6 Nbd2 O-O Re1 Ne7 Bb3 c6 a4
- Fascia: 22195 partite; vince il Bianco 48.9%, patta 5.5%, vince il Nero 45.6%
- Mosse più giocate: Bg4 27.4%, h6 20.5%, O-O 19.1%, a6 12.6%, Be6 6.6%
- Avversario: **Bg4** (27.4%, 6079 partite, solida)
  - Base (mossa): L'alfiere esce in g4 e da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: L'alfiere esce in g4 e da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. Lasciando c8, la mossa dà più spazio alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:a7a5]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c8g4]] compare nel 27,4% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:b1d2]]: la trovi nel 28,7% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:h2h3]] [[f:9]], che attacca l'alfiere in g4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8g4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8g4"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8g4"} [4] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"a7a5"} [6] {"a":"a7a5","b":"c8g4","distacco":"piccolo","pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","secondo":false,"type":"confronto"} [7] {"level":4,"percent":27.38905158819554,"pos":"r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"level":4,"percent":28.70954182429592,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"b1d2"} [9] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"h2h3"} [10] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"h3","perche":"vale-di-piu","pezzo":"b"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"h2h3"}

## Posizione 219: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 O-O 6. O-O

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.15: d6 Re1 a5 Nbd2 Ng4 Re2 Kh8 h3 f5 exf5
  - +0.16: d5 exd5 Nxd5 a4 a5 Re1 Bg4 Nbd2 Nb6 Bb5
  - +0.23: Bb6 Bg5 d6 Nbd2 Kh8 a4 a5 Ba2 h6 Bh4
  - +0.23: h6 b4 Bb6 a4 a6 Nbd2 d6 h3 Be6 Re1
  - +0.32: a5 d4 Bb6 dxe5 Ng4 Bf4 Qe8 Qd5 Ne7 Qd2
- Fascia: 19140 partite; vince il Bianco 50.8%, patta 5.4%, vince il Nero 43.8%
- Mosse più giocate: d6 37.0%, h6 21.7%, d5 20.8%, a6 9.6%, Bb6 2.4%
- Fine della linea: copertura

## Posizione 220: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 h6 6. O-O

- FEN: `r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.14: Bb6 b4 d6 a4 a5 b5 Ne7 Nbd2 O-O d4
  - +0.16: d6 b4 Bb6 a4 a5 b5 Ne7 Nbd2 O-O d4
  - +0.26: O-O b4 Bb6 a4 a6 Re1 d6 h3 Be6 Bxe6
  - +0.39: Be7 d4 d6 Bd3 O-O d5 Nb8 c4 a5 Nc3
  - +0.63: Qe7 b4 Bb6 a4 a6 d4 d6 d5 Nb8 a5
- Fascia: 27072 partite; vince il Bianco 50.2%, patta 5.5%, vince il Nero 44.3%
- Mosse più giocate: d6 46.5%, O-O 35.3%, a6 6.8%, Bb6 3.9%, d5 3.5%
- Fine della linea: copertura

## Posizione 221: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 d6 5. d4 exd4 6. cxd4

- FEN: `r1bqk1nr/ppp2ppp/2np4/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.47: Bb6 h3 Nf6 O-O O-O Re1 Nxe4 Rxe4 d5 Bxd5
  - +1.02: Bb4+ Nc3 Nf6 O-O O-O Nd5 h6 Qa4 Ba5 b4
  - +3.52: Nxd4 Nxd4 Nf6 O-O O-O Nc3 c6 h3 Re8 Be3
  - +3.63: d5 exd5 Bb4+ Nc3 Bxc3+ bxc3 Nce7 Qe2 Qd6 O-O
- Fascia: 38200 partite; vince il Bianco 52.4%, patta 5.0%, vince il Nero 42.6%
- Mosse più giocate: Bb6 51.2%, Bb4+ 48.4%, Nxd4 0.1%, Bg4 0.1%, Nb4 0.1%
- Avversario: **Bb6** (51.2%, 19546 partite, solida)
  - Base (mossa): Così l'alfiere si toglie dall'attacco del pedone in d4 e in b6 è al sicuro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Classical Variation, La Bourdonnais Variation» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Così l'alfiere si toglie dall'attacco del pedone in d4 e in b6 è al sicuro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Italian Game: Classical Variation, La Bourdonnais Variation» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c5b4]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:c5b6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 51,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:e1g1]], compare nel 34,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b6","attaccante":"d4","con":"p","da":"c5","pezzo":"b"},"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq -","type":"effetto","uci":"c5b6"} [2] {"openingId":"43c96b2582","pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQK2R w KQkq -","type":"nome"} [3] {"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq -","type":"migliore","uci":"c5b6"} [5] {"a":"c5b6","b":"c5b4","distacco":"sensibile","pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":51.167539267015705,"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"c5b6"} [7] {"level":4,"percent":34.189986674281364,"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [8] {"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}
- Avversario: **Bb4+** (48.4%, 18498 partite, errore-utile: vantaggio)
  - Base (errore-avversario): La mossa [[l:P:c5b4]] è un errore [[f:1]]. La risposta migliore è [[l:Q:b1c3]] [[f:2]], che porta in gioco il cavallo [[f:3]]. Dopo [[l:P:c5b4]] il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: La mossa [[l:P:c5b4]] è un errore [[f:1]]. La risposta migliore è [[l:Q:b1c3]] [[f:2]], che porta in gioco il cavallo [[f:3]]. Dopo [[l:P:c5b4]] il vantaggio del Bianco è chiaro [[f:4]]. Tra giocatori da 1400 a 1799 [[l:P:c5b4]] si vede nel 57,8% delle partite [[f:5]].
  - Fatti: [1] {"minCp":55,"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq -","type":"perdita","uci":"c5b4"} [2] {"pos":"r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/5N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1c3"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/5N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/5N2/PP3PPP/RNBQK2R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"level":3,"percent":57.75984943885529,"pos":"r1bqk1nr/ppp2ppp/2np4/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"c5b4"}

## Posizione 222: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 d6 6. O-O

- FEN: `r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.13: a5 Re1 O-O h3 h6 Bb5 Ba7 Nbd2 Ne7 d4
  - +0.14: O-O Re1 a5 h3 h6 Bb3 Be6 Ba4 Ba7 d4
  - +0.26: h6 b4 Bb6 Nbd2 O-O Re1 Ne7 Bb3 c6 a4
- Fascia: 22195 partite; vince il Bianco 48.9%, patta 5.5%, vince il Nero 45.6%
- Mosse più giocate: Bg4 27.4%, h6 20.5%, O-O 19.1%, a6 12.6%, Be6 6.6%
- Fine della linea: copertura

## Posizione 223: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 O-O 6. O-O

- FEN: `r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.15: d6 Re1 a5 Nbd2 Ng4 Re2 Kh8 h3 f5 exf5
  - +0.16: d5 exd5 Nxd5 a4 a5 Re1 Bg4 Nbd2 Nb6 Bb5
  - +0.23: Bb6 Bg5 d6 Nbd2 Kh8 a4 a5 Ba2 h6 Bh4
  - +0.23: h6 b4 Bb6 a4 a6 Nbd2 d6 h3 Be6 Re1
  - +0.32: a5 d4 Bb6 dxe5 Ng4 Bf4 Qe8 Qd5 Ne7 Qd2
- Fascia: 19140 partite; vince il Bianco 50.8%, patta 5.4%, vince il Nero 43.8%
- Mosse più giocate: d6 37.0%, h6 21.7%, d5 20.8%, a6 9.6%, Bb6 2.4%
- Fine della linea: copertura

## Posizione 224: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Bc5 5. c3 h6 6. O-O

- FEN: `r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.14: Bb6 b4 d6 a4 a5 b5 Ne7 Nbd2 O-O d4
  - +0.16: d6 b4 Bb6 a4 a5 b5 Ne7 Nbd2 O-O d4
  - +0.26: O-O b4 Bb6 a4 a6 Re1 d6 h3 Be6 Bxe6
  - +0.39: Be7 d4 d6 Bd3 O-O d5 Nb8 c4 a5 Nc3
  - +0.63: Qe7 b4 Bb6 a4 a6 d4 d6 d5 Nb8 a5
- Fascia: 27072 partite; vince il Bianco 50.2%, patta 5.5%, vince il Nero 44.3%
- Mosse più giocate: d6 46.5%, O-O 35.3%, a6 6.8%, Bb6 3.9%, d5 3.5%
- Fine della linea: copertura

## Posizione 225: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Be7 5. O-O O-O 6. Re1

- FEN: `r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 b - -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.29: d6 a4 Na5 Ba2 c5 c3 Nc6 Na3 h6 Nc2
  - +0.31: a5 a4 d6 Nc3 Bg4 h3 Bh5 Be3 Kh8 Nd5
  - +0.31: a6 a4 d6 c3 Na5 Ba2 c5 h3 Bd7 Na3
  - +0.39: h6 c3 d6 a4 a6 h3 Be6 Bxe6 fxe6 Nbd2
  - +0.46: Bc5 c3 Bb6 Bg5 h6 Bh4 d6 Nbd2 g5 Bg3
- Fascia: 1686 partite; vince il Bianco 51.4%, patta 6.4%, vince il Nero 42.2%
- Mosse più giocate: d6 75.0%, h6 9.2%, d5 5.8%, a6 4.9%, Na5 1.8%
- Avversario: **d6** (75.0%, 1264 partite, solida)
  - Base (mossa): Il pedone in e5, sotto il tiro del cavallo in f3, riceve la difesa del pedone in d6 [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il pedone in e5, sotto il tiro del cavallo in f3, riceve la difesa del pedone in d6 [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a7a5]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:d7d6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 75% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:c2c3]]: la trovi nel 36,2% delle partite [[f:7]]. L'analisi risponde con [[l:Q:a2a4]] [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 b - -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 b - -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bq1rk1/ppp1bppp/2np1n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 w - -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 b - -","type":"migliore","uci":"d7d6"} [5] {"a":"d7d6","b":"a7a5","distacco":"minimo","pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 b - -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":74.97034400948992,"pos":"r1bq1rk1/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 b - -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"level":4,"percent":36.1574382921948,"pos":"r1bq1rk1/ppp1bppp/2np1n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 w - -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"pos":"r1bq1rk1/ppp1bppp/2np1n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 w - -","type":"migliore","uci":"a2a4"}

## Posizione 226: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 d5 5. exd5 Nxd5 6. O-O

- FEN: `r1bqkb1r/ppp2ppp/2n5/3np3/2B5/3P1N2/PPP2PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.30: Be7 Re1 f6 h3 Bf5 Nc3 Be6 Bb3 Nxc3 bxc3
  - +0.46: Bg4 Re1 Be7 h3 Bh5 g4 Bg6 Nxe5 Nxe5 Rxe5
  - +0.52: Nb6 Bb5 Bd6 Nxe5 Bxe5 Bxc6+ bxc6 Re1 Qe7 Kh1
  - +0.63: f6 d4 Nb6 Bb5 Bg4 a4 a5 h3 Bh5 Nc3
  - +0.66: Bc5 Re1 O-O Nxe5 Nxe5 Rxe5 c6 Qf3 Be6 Nd2
- Fascia: 8939 partite; vince il Bianco 52.8%, patta 4.8%, vince il Nero 42.4%
- Mosse più giocate: Bg4 24.2%, Bc5 18.9%, Be6 17.5%, Be7 15.8%, Nb6 14.2%
- Fine della linea: copertura

## Posizione 227: 1. e4 e5 2. Nf3 Nc6 3. Bc4 h6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4

- FEN: `r1bqkbnr/pppp1pp1/7p/8/2BQP3/8/PPP2PPP/RNB1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.95: d6 O-O Ne7 Qc3 Be6 Bxe6 fxe6 Qb3 g5 Bd2
  - +1.09: Ne7 Bd2 d5 exd5 Nf5 Qe4+ Be7 Bb5+ Bd7 Qxf5
  - +1.37: Qf6 e5 Qf5 Bd3 Qe6 Nc3 Ne7 Qe4 Nc6 O-O
  - +1.44: a6 Nc3 d6 O-O c5 Qd3 b5 Bd5 Ra7 a4
  - +1.58: d5 Bxd5 Qf6 e5 Qb6 Qf4 Qb4+ Nc3 Qxf4 Bxf4
- Fascia: 12984 partite; vince il Bianco 60.0%, patta 6.3%, vince il Nero 33.8%
- Mosse più giocate: d6 38.8%, Qf6 23.7%, Nf6 12.9%, c5 10.4%, Qe7 3.6%
- Fine della linea: copertura

## Posizione 228: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Be7 6. Bf4

- FEN: `rnbqk2r/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.58: O-O Qd2 Nc6 O-O-O Nxd4 Qxd4 Be6 f3 c5 Qe3
  - +0.61: Nc6 Qd2 Nxd4 Qxd4 O-O O-O-O Be6 f3 a6 g4
  - +0.75: c6 Qd2 O-O O-O-O a5 f3 a4 a3 b5 Kb1
- Fascia: 7354 partite; vince il Bianco 61.9%, patta 4.7%, vince il Nero 33.4%
- Mosse più giocate: O-O 74.4%, a6 7.0%, Bd7 3.4%, Nbd7 2.8%, c6 2.8%
- Avversario: **O-O** (74.4%, 5471 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 74,4% delle partite [[f:5]]. Aspettati [[l:Q:d1d2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 71,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"b8c6","distacco":"minimo","pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":74.39488713625238,"pos":"rnbqk2r/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":71.8595721338453,"pos":"rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R w KQ -","top":true,"type":"frequenza","uci":"d1d2"} [7] {"pos":"rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R w KQ -","type":"migliore","uci":"d1d2"}

## Posizione 229: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Be7 5. Nc3 Nf6 6. Bf4

- FEN: `rnbqk2r/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.58: O-O Qd2 Nc6 O-O-O Nxd4 Qxd4 Be6 f3 c5 Qe3
  - +0.61: Nc6 Qd2 Nxd4 Qxd4 O-O O-O-O Be6 f3 a6 g4
  - +0.75: c6 Qd2 O-O O-O-O a5 f3 a4 a3 b5 Kb1
- Fascia: 7354 partite; vince il Bianco 61.9%, patta 4.7%, vince il Nero 33.4%
- Mosse più giocate: O-O 74.4%, a6 7.0%, Bd7 3.4%, Nbd7 2.8%, c6 2.8%
- Fine della linea: copertura

## Posizione 230: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nf3 Nxe4 5. d4 d5 6. Bd3

- FEN: `rnbqkb1r/ppp2ppp/8/3p4/3Pn3/3B1N2/PPP2PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.26: Be7 O-O Nc6 Nbd2 Nxd2 Bxd2 Bg4 c3 O-O h3
  - +0.27: Nc6 O-O Be7 Nbd2 Nxd2 Bxd2 Bg4 c3 O-O h3
  - +0.29: Bd6 O-O O-O c4 c6 Re1 Bf5 Qb3 Qd7 c5
- Fascia: 15556 partite; vince il Bianco 50.8%, patta 8.0%, vince il Nero 41.2%
- Mosse più giocate: Bd6 38.2%, Be7 18.2%, Nc6 13.1%, Bf5 11.8%, Bg4 7.9%
- Fine della linea: copertura

## Posizione 231: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6 5. Nc3 Bc5 6. h3

- FEN: `r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N4P/PPPP1PP1/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +1.46: Be6 d3 Qd7 f4 O-O-O Qf3 Qd4 Be2 g6 a3
  - +1.47: b5 a3 a5 g3 Ba6 Bg2 O-O d3 b4 axb4
  - +1.55: Qe7 d3 Be6 g3 Bd4 Bg2 O-O-O Ne2 Bb6 a4
- Fascia: 5076 partite; vince il Bianco 55.9%, patta 4.0%, vince il Nero 40.2%
- Mosse più giocate: Qd4 29.1%, h5 27.4%, O-O 21.1%, Be6 11.3%, Qd6 3.1%
- Fine della linea: copertura

## Posizione 232: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6 4. Bxc6 bxc6 5. O-O Bg7 6. Re1

- FEN: `r1bqk1nr/p2pppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - +0.27: Nh6 c3 O-O d4 cxd4 cxd4 d5 e5 f6 exf6
  - +0.30: Qc7 d3 e5 c3 Nf6 d4 cxd4 cxd4 exd4 Qxd4
  - +0.31: Rb8 h3 Qc7 c3 d6 d4 cxd4 cxd4 Nf6 Nc3
  - +0.39: Nf6 e5 Nd5 c4 Nc7 Nc3 Ne6 d4 cxd4 Nxd4
  - +0.47: d6 e5 Nh6 exd6 Qxd6 d3 c4 dxc4 Qxd1 Rxd1
- Fascia: 1325 partite; vince il Bianco 62.2%, patta 7.6%, vince il Nero 30.2%
- Mosse più giocate: d6 27.2%, Nf6 21.4%, e6 14.0%, e5 13.7%, d5 10.1%
- Fine della linea: copertura

## Posizione 233: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6 4. Bxc6 dxc6 5. O-O Bg7 6. Re1

- FEN: `r1bqk1nr/pp2ppbp/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQR1K1 b kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.21: e5 d3 Qe7 Na3 f6 Nc4 Nh6 a4 Nf7 a5
  - +0.24: Nf6 d3 O-O h3 Ne8 e5 Nc7 Be3 Ne6 a4
  - +0.25: a5 d3 Nf6 h3 Nd7 e5 Nf8 Be3 Ne6 Qd2
  - +0.31: Bg4 h3 Bxf3 Qxf3 Nf6 d3 Nd7 Nd2 Qc7 a4
  - +0.44: Nh6 d3 O-O a4 e5 Be3 Qd6 Na3 f6 Nc4
- Fascia: 370 partite; vince il Bianco 47.0%, patta 8.6%, vince il Nero 44.3%
- Mosse più giocate: e5 43.8%, Nf6 34.9%, Bg4 11.9%, e6 4.6%, Qc7 2.2%
- Fine della linea: copertura

## Posizione 234: 1. e4 c5 2. Nf3 Nc6 3. Bb5 e6 4. O-O Nge7 5. Re1 a6 6. Bf1

- FEN: `r1bqkb1r/1p1pnppp/p1n1p3/2p5/4P3/5N2/PPPP1PPP/RNBQRBK1 b kq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.32: b6 d4 cxd4 Nxd4 Nxd4 Qxd4 Nc6 Qd1 Bc5 Nc3
  - +0.33: d5 exd5 Nxd5 d4 Nf6 Be3 Be7 c4 O-O Nc3
  - +0.41: d6 d4 Nxd4 Nxd4 cxd4 Qxd4 Nc6 Qd1 Be7 c4
  - +0.44: b5 d3 Ng6 a4 b4 c3 Be7 d4 bxc3 Nxc3
  - +0.48: Nd4 c3 Nxf3+ Qxf3 d5 Na3 dxe4 Qxe4 Nd5 d4
- Fascia: 1093 partite; vince il Bianco 54.1%, patta 7.5%, vince il Nero 38.4%
- Mosse più giocate: d5 39.2%, Ng6 25.8%, g6 15.6%, b5 10.8%, d6 4.2%
- Fine della linea: copertura

## Posizione 235: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3

- FEN: `rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.35: e6 Be2 Be7 Qd2 O-O g4 d5 e5 Ne4 Nxe4
  - +0.36: e5 Nb3 Be6 f3 Nbd7 g4 Be7 Qd2 b5 O-O-O
  - +0.39: Ng4 Bc1 Nf6 f3 e6 Be3 h5 Bd3 Be7 O-O
  - +0.39: Nc6 h3 e5 Nb3 Be6 Qf3 Rc8 O-O-O Na5 Nd5
  - +0.48: Qc7 Qd2 e5 Nb3 Be6 f3 h5 O-O-O Nbd7 Kb1
- Fascia: 40423 partite; vince il Bianco 48.8%, patta 5.7%, vince il Nero 45.4%
- Mosse più giocate: e5 53.0%, e6 22.3%, Ng4 6.2%, g6 5.8%, b5 4.8%
- Avversario: **e5** (53.0%, 21427 partite, solida)
  - Base (mossa): Il pedone in e5 attacca il cavallo in d4, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il pedone in e5 attacca il cavallo in d4, che vale più del pedone, e occupa il centro [[f:1]][[f:2]]. Ora l'alfiere in e3 non ha più libera la casa f4, controllata dal pedone in e5 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:e7e6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e5]] compare nel 53% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:d4b3]], compare nel 70,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"controlla-casa","params":{"casa":"f4","chi":"e3","da":"e5","pezzo":"b"},"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"e7e5"} [4] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"e7e6"} [6] {"a":"e7e6","b":"e7e5","distacco":"minimo","pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":53.00695148801425,"pos":"rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [8] {"level":4,"percent":70.74309185959672,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4b3"} [9] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"d4b3"}

## Posizione 236: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 g6 6. Be3

- FEN: `rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.49: a6 Qd2 Nbd7 f3 h5 Be2 Bg7 h3 b6 O-O-O
  - +0.50: Nc6 f3 Bg7 Qd2 O-O O-O-O d5 exd5 Nxd5 Nxc6
  - +0.51: Bg7 f3 Nc6 Qd2 O-O O-O-O d5 exd5 Nxd5 Nxc6
  - +0.52: Nbd7 f3 h5 a4 Bg7 Be2 a6 O-O O-O Qd2
  - +0.54: e5 Bb5+ Nbd7 Bg5 a6 Bxd7+ Bxd7 Qd3 Be7 Nb3
- Fascia: 28324 partite; vince il Bianco 48.1%, patta 6.1%, vince il Nero 45.8%
- Mosse più giocate: Bg7 93.9%, Nc6 2.8%, a6 1.7%, Ng4 1.1%, h5 0.3%
- Avversario: **Bg7** (93.9%, 26600 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in g7 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:a7a6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. [[l:P:f8g7]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 93,9% delle partite [[f:6]]. Aspettati [[l:Q:f2f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 56,2% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8g7"} [3] {"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"f8g7","distacco":"minimo","pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":93.91328908346279,"pos":"rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"level":4,"percent":56.15642458100558,"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f2f3"} [8] {"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"f2f3"}

## Posizione 237: 1. e4 c5 2. Nf3 d6 3. Nc3 Nc6 4. d4 cxd4 5. Nxd4 Nf6 6. Bc4

- FEN: `r1bqkb1r/pp2pppp/2np1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.26: e5 Nde2 Be6 Bb3 Be7 O-O O-O Qd3 Na5 Bg5
  - +0.30: e6 Be3 a6 Bb3 Na5 f4 Qc7 g4 d5 e5
  - +0.37: Bd7 Bb3 g6 Be3 Bg7 f3 Na5 Qd2 h5 O-O-O
- Fascia: 12585 partite; vince il Bianco 47.3%, patta 6.3%, vince il Nero 46.5%
- Mosse più giocate: g6 31.3%, e6 29.4%, a6 11.1%, e5 8.4%, Bd7 7.0%
- Fine della linea: copertura

## Posizione 238: 1. e4 c5 2. Nf3 g6 3. d4 cxd4 4. Nxd4 Bg7 5. c4 Nc6 6. Be3

- FEN: `r1bqk1nr/pp1pppbp/2n3p1/8/2PNP3/4B3/PP3PPP/RN1QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 61, fonte `lichess-eval-archive`:
  - +0.38: Qb6 Nb5 Qa5+ Bd2 Qd8 N5c3 Nf6 Be2 O-O O-O
  - +0.40: d6 Be2 Nxd4 Bxd4 Bxd4 Qxd4 Qa5+ Nc3 Nf6 f4
  - +0.44: Qa5+ Nc3 d6 Be2 Nxd4 Bxd4 Bxd4 Qxd4 Nf6 O-O
  - +0.49: Nf6 Nc3 O-O Be2 d6 O-O Nxd4 Bxd4 Bd7 b3
  - +0.52: a6 Nc3 d6 Be2 Nf6 O-O O-O h3 Nxd4 Bxd4
- Fascia: 22881 partite; vince il Bianco 53.4%, patta 7.6%, vince il Nero 39.0%
- Mosse più giocate: Nf6 58.5%, d6 20.2%, e6 7.3%, Qb6 6.9%, Qa5+ 2.4%
- Fine della linea: copertura

## Posizione 239: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3

- FEN: `rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-eval-archive`:
  - +0.31: cxd4 Qxd4 Nc6 Qd2 f6 exf6 Nxf6 Nf3 Bb4 Bd3
  - +0.31: Nc6 Nf3 a6 Ne2 Be7 c3 cxd4 Nexd4 Nc5 Be2
  - +0.33: a6 Nf3 Nc6 Ne2 Be7 c3 cxd4 Nexd4 Nc5 Be2
  - +0.39: Be7 Nf3 Nc6 Qd2 a6 Bd3 b5 Qf2 c4 Be2
  - +0.43: Qb6 Nf3 a6 Na4 Qc7 dxc5 Nxc5 Nxc5 Bxc5 Bxc5
- Fascia: 3803 partite; vince il Bianco 46.6%, patta 5.6%, vince il Nero 47.8%
- Mosse più giocate: Nc6 57.2%, cxd4 27.3%, Qb6 10.7%, a6 2.3%, c4 0.8%
- Avversario: **Nc6** (57.2%, 2174 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:c5d4]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b8c6]] compare nel 57,2% delle partite [[f:6]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'81,4% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"migliore","uci":"c5d4"} [5] {"a":"c5d4","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":57.165395740205106,"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [7] {"level":4,"percent":81.42726440988106,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"migliore","uci":"g1f3"}
- Avversario: **cxd4** (27.3%, 1039 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando c5, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando c5, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b8c6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:c5d4]] si vede nel 27,3% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:e3d4]], che compare nell'85,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d1d4]] [[f:8]], che prende il pedone in d4 senza che si possa riprendere [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"effetto","uci":"c5d4"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"effetto","uci":"c5d4"} [3] {"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"migliore","uci":"c5d4"} [5] {"a":"c5d4","b":"b8c6","distacco":"minimo","pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":27.320536418616882,"pos":"rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR b KQkq -","type":"frequenza","uci":"c5d4"} [7] {"level":4,"percent":85.35645472061657,"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"e3d4"} [8] {"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"migliore","uci":"d1d4"} [9] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"d1d4"}

## Posizione 240: 1. e4 e6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Nxf6+ Qxf6 6. Nf3

- FEN: `rnb1kb1r/ppp2ppp/4pq2/8/3P4/5N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.72: h6 Bd3 Bd6 Qe2 a6 O-O Nd7 Re1 b6 Be4
  - +0.79: Nc6 Bg5 Qg6 Bd3 Qh5 Be2 f6 Be3 Qf7 O-O
  - +0.85: Qd8 Bc4 c5 d5 Be7 Bf4 O-O d6 Bf6 c3
  - +0.90: Bd7 Bd3 h6 O-O Bd6 Qe2 Nc6 c3 O-O Re1
  - +1.08: Bd6 Bg5 Qg6 Bd3 Qh5 h3 f6 Bd2 O-O c4
- Fascia: 11247 partite; vince il Bianco 59.1%, patta 6.4%, vince il Nero 34.5%
- Mosse più giocate: h6 49.1%, Bd6 14.4%, Nc6 11.3%, Qd8 9.0%, c5 5.8%
- Fine della linea: copertura

## Posizione 241: 1. e4 e6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7 5. Bd3 Ngf6 6. Nf3

- FEN: `r1bqkb1r/pppn1ppp/4pn2/8/3PN3/3B1N2/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.19: Nxe4 Bxe4 Nf6 Bd3 c5 Be3 Qc7 Qe2 a6 O-O
  - +0.22: c5 Nxf6+ Nxf6 Be3 Qc7 Qe2 a6 O-O b6 Rfd1
  - +0.35: b6 Qe2 Bb7 Nxf6+ Nxf6 Ne5 a6 Be3 Nd5 O-O-O
- Fascia: 8671 partite; vince il Bianco 47.5%, patta 8.8%, vince il Nero 43.7%
- Mosse più giocate: Nxe4 54.8%, Be7 24.9%, b6 9.1%, c5 9.0%, h6 0.9%
- Fine della linea: copertura

## Posizione 242: 1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+ 6. bxc3

- FEN: `rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.40: Ne7 Qg4 Qc7 Qxg7 Rg8 Qxh7 cxd4 Ne2 dxc3 f4
  - +0.42: Qc7 Qg4 Ne7 Qxg7 Rg8 Qxh7 cxd4 Ne2 dxc3 f4
  - +0.59: Qa5 Bd2 Qa4 Qg4 Kf8 h4 Nc6 h5 h6 Qf4
- Fascia: 10007 partite; vince il Bianco 51.2%, patta 5.8%, vince il Nero 43.0%
- Mosse più giocate: Ne7 34.3%, Nc6 18.4%, Qc7 16.3%, Qa5 11.9%, c4 9.2%
- Fine della linea: copertura

## Posizione 243: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3

- FEN: `rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.29: Bd6 Bd3 O-O Ne2 Re8 Qc2 h6 O-O Nd7 h3
  - +0.40: g6 Bd3 Bg7 Ne2 O-O O-O Re8 Nf4 Nd7 a4
  - +0.43: Bf5 Ne2 Nd7 Ng3 Be6 Bd3 g6 Ne2 Bg7 Nf4
  - +0.43: Nd7 Bd3 Bd6 Qe2+ Qe7 Qxe7+ Bxe7 Ne2 Nb6 h4
  - +0.45: Na6 Bxa6 bxa6 Ne2 Be7 O-O O-O Qa4 Qb6 Qc2
- Fascia: 24136 partite; vince il Bianco 52.9%, patta 7.5%, vince il Nero 39.7%
- Mosse più giocate: Bd6 84.1%, Bf5 5.8%, Be7 4.2%, Be6 3.5%, c5 1.1%
- Avversario: **Bd6** (84.1%, 20288 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in d6, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in d6, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:g7g6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8d6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 69,1% delle partite [[f:7]]. Aspettati [[l:Q:f1d3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 67,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8d6"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8d6"} [4] {"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8d6"} [6] {"a":"f8d6","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":69.12736386420598,"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [8] {"level":3,"percent":67.52390372568414,"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 244: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3

- FEN: `rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.20: e6 h4 h6 Ne5 Bh7 Bd3 Bxd3 Qxd3 Nd7 Qe2
  - +0.20: Nd7 h4 h6 Bd3 Bxd3 Qxd3 e6 Bf4 Ngf6 O-O-O
  - +0.43: Nf6 h4 Nh5 Nxh5 Bxh5 Bf4 e6 Be2 Nd7 Qd2
  - +1.05: Qd6 h4 h6 Ne5 Nd7 Nc4 Qd5 Be2 Ngf6 O-O
  - +1.85: Qa5+ Bd2 Qb6 h4 Nf6 Bc4 e6 Qe2 Nbd7 h5
- Fascia: 46222 partite; vince il Bianco 49.8%, patta 7.2%, vince il Nero 43.0%
- Mosse più giocate: Nd7 43.3%, e6 24.7%, Nf6 22.5%, h6 8.1%, h5 0.7%
- Avversario: **Nd7** (43.3%, 20005 partite, solida)
  - Base (mossa): Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo esce in d7 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:e7e6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b8d7]] compare nel 43,3% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f1d3]]: la trovi nel 31,6% delle partite [[f:7]]. L'analisi risponde con [[l:Q:h2h4]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8d7"} [3] {"pos":"r2qkbnr/pp1npppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"b8d7","distacco":"minimo","pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":43.280256155077666,"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8d7"} [7] {"level":4,"percent":31.57657882894145,"pos":"r2qkbnr/pp1npppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"pos":"r2qkbnr/pp1npppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h4"}
- Avversario: **e6** (24.7%, 11403 partite, solida)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8d7]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e7e6]] compare nel 34,1% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:f1d3]], che compare nel 30% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:h2h4]] [[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"rn1qkbnr/pp3ppp/2p1p1b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"b8d7","distacco":"minimo","pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":34.139254012576906,"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":30.045021186440678,"pos":"rn1qkbnr/pp3ppp/2p1p1b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"pos":"rn1qkbnr/pp3ppp/2p1p1b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h4"}
- Avversario: **Nf6** (22.5%, 10387 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:e7e6]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:g8f6]] si gioca nel 22,5% dei casi [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f1d3]]: la trovi nel 27,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:h2h4]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rn1qkb1r/pp2pppp/2p2nb1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"} [5] {"a":"e7e6","b":"g8f6","distacco":"piccolo","pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":22.471983038379992,"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"level":4,"percent":27.439373687225512,"pos":"rn1qkb1r/pp2pppp/2p2nb1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"pos":"rn1qkb1r/pp2pppp/2p2nb1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h4"}

## Posizione 245: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nd7 5. c3 Ngf6 6. Nxf6+

- FEN: `r1bqkb1r/pp1npppp/2p2N2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.29: Nxf6 Nf3 Bg4 h3 Bxf3 Qxf3 Qd5 Be2 e6 a4
  - +0.38: exf6 Bd3 Bd6 Ne2 O-O Qc2 h6 O-O Re8 Be3
  - +0.85: gxf6 a4 a5 Bd3 Nb6 Ne2 h5 Nf4 Bg4 Qc2
- Fascia: 337 partite; vince il Bianco 64.1%, patta 7.1%, vince il Nero 28.8%
- Mosse più giocate: Nxf6 99.1%, exf6 0.9%
- Avversario: **Nxf6** (99.1%, 334 partite, solida)
  - Base (mossa): Il Nero prende in f6 un cavallo con un suo cavallo e il materiale dei due colori torna uguale: da lì il cavallo controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il Nero prende in f6 un cavallo con un suo cavallo e il materiale dei due colori torna uguale: da lì il cavallo controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 e alla donna in d8 [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7f6]], è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:d7f6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 99,1% delle partite [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199 è [[l:Q:g1f3]], che compare nel 45,9% delle partite [[f:9]]. L'analisi risponde con [[l:Q:f1c4]] [[f:10]], che porta in gioco l'alfiere [[f:11]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"uguale","pezzo":"n","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pp1npppp/2p2N2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkb1r/pp1npppp/2p2N2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7f6"} [3] {"kind":"para-scacco","params":{"a":"f6","modo":"prende","pezzo":"n"},"pos":"r1bqkb1r/pp1npppp/2p2N2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7f6"} [4] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/pp1npppp/2p2N2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d7f6"} [5] {"pos":"r1bqkb1r/pp2pppp/2p2n2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pp1npppp/2p2N2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d7f6"} [7] {"a":"d7f6","b":"e7f6","distacco":"minimo","pos":"r1bqkb1r/pp1npppp/2p2N2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":99.10979228486647,"pos":"r1bqkb1r/pp1npppp/2p2N2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d7f6"} [9] {"level":4,"percent":45.90643274853801,"pos":"r1bqkb1r/pp2pppp/2p2n2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [10] {"pos":"r1bqkb1r/pp2pppp/2p2n2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1c4"} [11] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2p2n2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"}

## Posizione 246: 1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. f3 Bf5 5. g4 Bg6 6. c4

- FEN: `rn1qkb1r/ppp1pppp/5nb1/3P4/2PP2P1/5P2/PP5P/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 33, fonte `lichess-cloud-eval`:
  - +0.98: e6 Nc3 c5 Be3 exd5 g5 Nfd7 cxd5 Be7 h4
  - +1.06: c5 h4 h5 g5 Nfd7 Nh3 cxd4 Nf4 Bf5 Bd3
  - +1.13: c6 Nc3 cxd5 g5 Nfd7 cxd5 e6 Qb3 Be7 Qxb7
  - +1.30: h6 Nc3 e6 dxe6 fxe6 Bd3 Bf7 Nge2 Be7 Be3
  - +1.50: Na6 h4 h6 Nc3 e6 Qa4+ Qd7 Qxd7+ Nxd7 h5
- Fascia: 1169 partite; vince il Bianco 57.3%, patta 4.4%, vince il Nero 38.3%
- Mosse più giocate: e6 79.0%, c6 15.2%, h6 2.9%, c5 0.7%, e5 0.7%
- Fine della linea: copertura

## Posizione 247: 1. e4 d6 2. d4 Nf6 3. Bd3 g6 4. Nf3 Bg7 5. O-O O-O 6. Re1

- FEN: `rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/3B1N2/PPP2PPP/RNBQR1K1 b - -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.47: a5 h3 Nc6 c3 e5 a4 Bd7 Bc4 Bc8 Bf1
  - +0.49: Nc6 h3 e5 c3 a5 a4 Bd7 Be3 b6 Bc2
  - +0.51: c5 c3 cxd4 cxd4 Bg4 Nbd2 Bxf3 Nxf3 e6 h3
  - +0.51: Bg4 Nbd2 c5 c3 cxd4 cxd4 Nc6 h3 Bxf3 Nxf3
  - +0.54: Nbd7 e5 Nd5 c4 Nb4 exd6 exd6 Bf1 Nf6 a3
- Fascia: 993 partite; vince il Bianco 54.1%, patta 5.5%, vince il Nero 40.4%
- Mosse più giocate: Bg4 29.3%, Nc6 24.7%, Nbd7 17.0%, c5 10.2%, c6 5.8%
- Fine della linea: copertura

## Posizione 248: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4

- FEN: `r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.41: h3 Be6 Bxe6 fxe6 b4 Bb6 Nbd2 a6 a4 O-O
  - +0.30: a4 a6 h3 Be6 Bxe6 fxe6 b4 Ba7 Be3 Bxe3
  - +0.29: Nbd2 a5 h3 Be6 Re1 O-O Bb5 Qb8 Nf1 Qa7
  - +0.24: Re1 O-O h3 Be6 Bxe6 fxe6 b4 Bb6 a4 a6
- Fascia: 7137 partite; vince il Bianco 51.4%, patta 4.8%, vince il Nero 43.8%
- Mosse più giocate: Nbd2 28.7%, h3 28.2%, Bg5 8.9%, Be3 7.9%, a4 7.5%
- La tua mossa: **h3** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in h3 mette sotto tiro l'alfiere in g4, che vale più del pedone [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con questa mossa il pedone in h3 mette sotto tiro l'alfiere in g4, che vale più del pedone [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:a2a4]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:h2h3]] si gioca nel 28,2% dei casi [[f:5]]. Aspettati [[l:Q:g4h5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'80,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g4","con":"p","da":"h3","perche":"vale-di-piu","pezzo":"b"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"h2h3"} [2] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"h2h3"} [4] {"a":"h2h3","b":"a2a4","distacco":"minimo","pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":28.205128205128204,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w kq -","type":"frequenza","uci":"h2h3"} [6] {"level":4,"percent":80.60666335156638,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g4h5"} [7] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","type":"migliore","uci":"g4h5"}

## Posizione 249: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 d6 5. d4 exd4 6. cxd4 Bb6

- FEN: `r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.44: O-O Nf6 h3 O-O Re1 Nxe4 Rxe4 d5 Bxd5 Qxd5
  - +0.32: h3 Nf6 O-O Nxe4 Re1 O-O Rxe4 d5 Bxd5 Qxd5
  - +0.32: Bb5 Bd7 Nc3 Nge7 O-O O-O h3 h6 Be3 f5
- Fascia: 21012 partite; vince il Bianco 48.3%, patta 4.8%, vince il Nero 47.0%
- Mosse più giocate: O-O 34.2%, Nc3 19.9%, h3 15.9%, d5 10.0%, Ng5 5.7%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:h2h3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 34,2% delle partite [[f:5]]. Aspettati [[l:Q:c8g4]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 45,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"h2h3","distacco":"minimo","pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":34.189986674281364,"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":45.82332532692821,"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c8g4"} [7] {"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c8g4"}

## Posizione 250: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 d6 5. d4 exd4 6. cxd4 Bb4+

- FEN: `r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/5N2/PP3PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +1.45: Nc3 Nf6 O-O O-O Nd5 h6 Qa4 Ba5 b4 Bb6
  - +1.02: Nbd2 Nf6 d5 Bxd2+ Qxd2 Ne7 O-O Nxe4 Qd4 Nf6
  - +0.93: Kf1 Ba5 Qb3 Qd7 Be3 Bb6 Qd3 Nf6 Nc3 O-O
  - +0.54: Bd2 Bxd2+ Nbxd2 Nf6 O-O O-O Bb5 a6 Ba4 Bg4
- Fascia: 18496 partite; vince il Bianco 56.7%, patta 5.2%, vince il Nero 38.1%
- Mosse più giocate: Nc3 72.0%, Bd2 25.1%, Kf1 1.7%, Nbd2 1.2%, Qd2 0.0%
- La tua mossa: **Nc3** (regola: punizione)
  - Base (mossa): Il cavallo esce in c3 e da lì ferma lo scacco [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il cavallo esce in c3 e da lì ferma lo scacco [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. L'analisi la preferisce alla mossa [[l:P:b1d2]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 67% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:c8g4]], che compare nel 46,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:8]], che attacca il pedone in e4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/5N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"para-scacco","params":{"a":"c3","modo":"in-mezzo","pezzo":"n"},"pos":"r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/5N2/PP3PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/2N2N2/PP3PPP/R1BQK2R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/5N2/PP3PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"b1d2","distacco":"piccolo","pos":"r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/5N2/PP3PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":67.01974693251533,"pos":"r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/5N2/PP3PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":3,"percent":46.29018245004344,"pos":"r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/2N2N2/PP3PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"pos":"r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"migliore","uci":"g8f6"} [9] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"non-ripresa","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/2N2N2/PP3PPP/R1BQK2R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 251: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Be7 5. O-O O-O 6. Re1 d6

- FEN: `r1bq1rk1/ppp1bppp/2np1n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 w - -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.28: a4 Be6 Bxe6 fxe6 c3 a5 Be3 h6 Nbd2 Qd7
  - +0.22: a3 Be6 Bxe6 fxe6 b4 h6 c3 Qe8 Be3 a6
  - +0.11: c3 Na5 Bb5 a6 Ba4 c5 Nbd2 Be6 h3 Nc6
  - +0.10: Bb3 Na5 Ba4 c5 c3 a6 Nbd2 Be6 h3 Nc6
  - +0.07: Bb5 a6 Bxc6 bxc6 d4 Nd7 Nbd2 exd4 Nxd4 Ne5
- Fascia: 1499 partite; vince il Bianco 50.6%, patta 6.9%, vince il Nero 42.4%
- Mosse più giocate: c3 36.2%, h3 28.0%, a4 11.9%, Nbd2 8.6%, Nc3 4.3%
- La tua mossa: **a4** (regola: migliore)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:a2a3]], che però è quasi allo stesso livello [[f:2]][[f:3]]. Tra giocatori da 1800 a 2199 [[l:P:a2a4]] si vede nell'11,9% delle partite [[f:4]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:c8g4]]: la trovi nel 41,5% delle partite [[f:5]]. L'analisi risponde con [[l:Q:c6a5]] [[f:6]].
  - Fatti: [1] {"pos":"r1bq1rk1/ppp1bppp/2np1n2/4p3/P1B1P3/3P1N2/1PP2PPP/RNBQR1K1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r1bq1rk1/ppp1bppp/2np1n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 w - -","type":"migliore","uci":"a2a4"} [3] {"a":"a2a4","b":"a2a3","distacco":"minimo","pos":"r1bq1rk1/ppp1bppp/2np1n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 w - -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":11.941294196130753,"pos":"r1bq1rk1/ppp1bppp/2np1n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQR1K1 w - -","type":"frequenza","uci":"a2a4"} [5] {"level":4,"percent":41.517857142857146,"pos":"r1bq1rk1/ppp1bppp/2np1n2/4p3/P1B1P3/3P1N2/1PP2PPP/RNBQR1K1 b - -","top":true,"type":"frequenza","uci":"c8g4"} [6] {"pos":"r1bq1rk1/ppp1bppp/2np1n2/4p3/P1B1P3/3P1N2/1PP2PPP/RNBQR1K1 b - -","type":"migliore","uci":"c6a5"}

## Posizione 252: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Be7 6. Bf4 O-O

- FEN: `rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R w KQ -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-cloud-eval`:
  - +0.56: Qd2 d5 O-O-O Nxe4 Nxe4 dxe4 Bc4 Bc5 Nb5 Qxd2+
  - +0.38: Be2 Nc6 Qd2 Nxd4 Qxd4 c6 Rd1 Qa5 b4 Qb6
  - +0.37: Qe2 Re8 O-O-O c6 Kb1 a6 f3 d5 g4 Bb4
  - +0.30: Bd3 Nc6 Nxc6 bxc6 O-O a5 Qd2 Nd7 Be3 a4
  - +0.23: a3 Nc6 Be2 Re8 Qd2 Bf8 Nxc6 bxc6 O-O a5
- Fascia: 5469 partite; vince il Bianco 61.4%, patta 4.6%, vince il Nero 34.0%
- Mosse più giocate: Qd2 71.9%, Bc4 7.4%, Bd3 6.3%, Be2 6.0%, f3 4.5%
- La tua mossa: **Qd2** (regola: migliore)
  - Base (mossa): Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Da d2 la donna protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Da d2 la donna protegge l'alfiere in f4, che prima era senza protezione [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f1e2]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:d1d2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 71,9% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:a7a6]]: la trovi nel 26% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b8c6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R w KQ -","type":"effetto","uci":"d1d2"} [2] {"kind":"difende","params":{"attaccante":"","casa":"f4","chi":"","con":"q","da":"d2","pezzo":"b","stato":"scoperto"},"pos":"rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R w KQ -","type":"effetto","uci":"d1d2"} [3] {"pos":"rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPPQ1PPP/R3KB1R b KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R w KQ -","type":"migliore","uci":"d1d2"} [5] {"a":"d1d2","b":"f1e2","distacco":"piccolo","pos":"rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R w KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":71.8595721338453,"pos":"rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPP2PPP/R2QKB1R w KQ -","top":true,"type":"frequenza","uci":"d1d2"} [7] {"level":4,"percent":25.986256044795113,"pos":"rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPPQ1PPP/R3KB1R b KQ -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPPQ1PPP/R3KB1R b KQ -","type":"migliore","uci":"b8c6"} [9] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPPQ1PPP/R3KB1R b KQ -","type":"effetto","uci":"b8c6"}

## Posizione 253: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5

- FEN: `rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.15: Nb3 Be6 Qd3 Be7 Be2 O-O O-O Nbd7 a4 Rc8
  - +0.15: Nf3 Nc6 g3 Be7 Bg2 b5 O-O O-O Nd5 Nxd5
  - 0.00: Nde2 Be6 g3 Ng4 Nd5 Nxe3 Nxe3 Nd7 c4 Rc8
  - -0.39: Nf5 d5 Bg5 d4 Bxf6 Qxf6 Nd5 Qc6 Ng3 h5
  - -2.41: f3 exd4 Qxd4 Be6 O-O-O Nc6 Qd2 Rc8 Kb1 Be7
- Fascia: 21424 partite; vince il Bianco 47.3%, patta 6.1%, vince il Nero 46.6%
- Mosse più giocate: Nb3 70.7%, Nf3 23.0%, Nf5 3.7%, Nde2 2.0%, f3 0.3%
- La tua mossa: **Nb3** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in b3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. La casa d4 si libera e si allunga la linea davanti all'alfiere in e3 e alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in b3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. La casa d4 si libera e si allunga la linea davanti all'alfiere in e3 e alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4f3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d4b3]] compare nel 70,7% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:c8e6]]: la trovi nel 65,7% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f8e7]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b3","attaccante":"e5","con":"p","da":"d4","pezzo":"n"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d4b3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"b3","pezzo":"n"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d4b3"} [3] {"kind":"apre","params":{"pezzi":"be3 qd1"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d4b3"} [4] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"d4b3"} [6] {"a":"d4b3","b":"d4f3","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":70.74309185959672,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4b3"} [8] {"level":4,"percent":65.68825252196551,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [9] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"f8e7"} [10] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 254: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 g6 6. Be3 Bg7

- FEN: `rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.52: f3 O-O Qd2 Nc6 O-O-O d5 exd5 Nxd5 Nxc6 bxc6
  - +0.23: Be2 Nc6 Qd2 O-O O-O-O d5 Bf3 dxe4 Nxc6 Qxd2+
  - +0.20: Qd2 Ng4 Bg5 Nc6 Nb3 Be6 h3 Nge5 Bh6 Bxh6
  - +0.19: Bb5+ Bd7 Be2 Nc6 f3 O-O Qd2 Nxd4 Bxd4 Qa5
  - +0.12: h3 O-O Be2 Nc6 O-O d5 exd5 Nxd5 Nxd5 Nxd4
- Fascia: 31325 partite; vince il Bianco 48.6%, patta 6.0%, vince il Nero 45.4%
- Mosse più giocate: f3 56.2%, Qd2 13.5%, Be2 10.6%, Bc4 10.4%, Bd3 4.0%
- La tua mossa: **f3** (regola: migliore)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in f3 [[f:1]]. La casa f2 si libera e si allunga la linea davanti all'alfiere in e3 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del pedone in f3 [[f:1]]. La casa f2 si libera e si allunga la linea davanti all'alfiere in e3 [[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Dragon Variation, Yugoslav Attack, Early Deviations» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:f1e2]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f2f3]] compare nel 56,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:e8g8]], che compare nel 75,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:b8c6]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"p","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"f2f3"} [2] {"kind":"apre","params":{"pezzi":"be3"},"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"f2f3"} [3] {"openingId":"cedec0ef13","pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"f2f3"} [6] {"a":"f2f3","b":"f1e2","distacco":"piccolo","pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":56.15642458100558,"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f2f3"} [8] {"level":4,"percent":75.21846202732762,"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"b8c6"} [10] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"b8c6"}

## Posizione 255: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 Nc6

- FEN: `r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-eval-archive`:
  - +0.19: Nf3 cxd4 Nxd4 Qb6 Qd2 Qxb2 Rb1 Qa3 Bb5 Nxd4
  - 0.00: Nge2 Be7 dxc5 Bxc5 Qd2 Bxe3 Qxe3 Ndxe5 fxe5 d4
  - -0.18: dxc5 Bxc5 Bxc5 Nxc5 a3 O-O b4 Ne4 Nxe4 dxe4
- Fascia: 2186 partite; vince il Bianco 45.3%, patta 5.5%, vince il Nero 49.2%
- Mosse più giocate: Nf3 81.4%, Bb5 9.0%, dxc5 5.0%, Nce2 1.2%, Qd2 0.8%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo esce in f3 e da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «French Defense: Steinitz Variation, Boleslavsky Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in f3 e da lì difende il pedone in d4, che il pedone in c5 attacca [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «French Defense: Steinitz Variation, Boleslavsky Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:g1e2]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g1f3]] compare nell'81,4% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:d8b6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 36,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c5d4]] [[f:9]], che attacca insieme il cavallo in c3, che vale più del pedone, e l'alfiere in e3, che nessun pezzo protegge [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"p","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"58f3adb8de","pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"g1e2","distacco":"piccolo","pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":81.42726440988106,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":4,"percent":36.82897862232779,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8b6"} [9] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"c5d4"} [10] {"kind":"doppio-attacco","params":{"casa1":"c3","casa2":"e3","chi":"","chiPezzo":"","con":"p","da":"d4","perche1":"vale-di-piu","perche2":"senza-difesa","pezzo1":"n","pezzo2":"b","scacco":"no"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"c5d4"}

## Posizione 256: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 cxd4

- FEN: `rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.14: Qxd4 Bc5 Qd2 Nc6 Bxc5 Nxc5 O-O-O Bd7 Nf3 Qb6
  - -0.16: Bxd4 Nc6 Nf3 Nxd4 Qxd4 Bc5 Qd2 a6 O-O-O Nb6
  - -3.86: Nxd5 dxe3 Nxe3 Nb6 Qf3 Bc5 a3 Qd4 Nd1 g5
- Fascia: 1038 partite; vince il Bianco 47.6%, patta 5.7%, vince il Nero 46.7%
- Mosse più giocate: Bxd4 85.4%, Qxd4 14.5%, Nf3 0.2%
- La tua mossa: **Qxd4** (regola: migliore)
  - Base (mossa): Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e5, che il cavallo in d7 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco prende in d4 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e5, che il cavallo in d7 attacca [[f:1]][[f:2]]. La donna in d4 tiene d'occhio le case d5 ed e4 al centro [[f:3]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:e3d4]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. La mossa [[l:P:d1d4]] compare nel 14,5% delle partite tra giocatori da 1800 a 2199 [[f:8]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 79,7% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"difende","params":{"attaccante":"d7","casa":"e5","chi":"n","con":"q","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"d4","pezzo":"q"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"d1d4"} [4] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"effetto","uci":"d1d4"} [5] {"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"migliore","uci":"d1d4"} [7] {"a":"d1d4","b":"e3d4","distacco":"piccolo","pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":14.450867052023122,"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3p1P2/2N1B3/PPP3PP/R2QKBNR w KQkq -","type":"frequenza","uci":"d1d4"} [9] {"level":4,"percent":79.74683544303798,"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 257: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6

- FEN: `rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.30: Bd3 O-O Qc2 Re8+ Ne2 h6 O-O Nd7 Ng3 Nb6
  - +0.18: Be3 Na6 Bxa6 bxa6 Ne2 O-O O-O Re8 Re1 Be6
  - 0.00: Nf3 O-O Bd3 Re8+ Be3 Bf4 O-O Bxe3 fxe3 Rxe3
  - 0.00: Qc2 Qe7+ Be3 Bf4 Qe2 Bd6 Qc2
  - -0.02: Bc4 O-O Ne2 Re8 O-O Qc7 Ng3 Be6 Re1 Nd7
- Fascia: 20280 partite; vince il Bianco 52.2%, patta 7.4%, vince il Nero 40.4%
- Mosse più giocate: Bd3 84.6%, Nf3 8.5%, Bc4 1.9%, Be3 1.4%, h3 1.0%
- La tua mossa: **Bd3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c1e3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f1d3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 67,5% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e8g8]], compare nell'88,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1d3"} [3] {"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1d3"} [5] {"a":"f1d3","b":"c1e3","distacco":"minimo","pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":67.52390372568414,"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"level":3,"percent":88.92531023179583,"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 258: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 Nd7

- FEN: `r2qkbnr/pp1npppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.23: h4 h6 Bf4 e6 Bd3 Bxd3 Qxd3 Qa5+ c3 Ngf6
  - +0.21: Bf4 e6 h4 h6 Bd3 Bxd3 Qxd3 Qa5+ Bd2 Bb4
  - +0.08: Bd3 Ngf6 Bg5 e6 Bxg6 hxg6 Qd2 a5 Qe2 Qc7
  - +0.04: c4 e6 Bd3 Ngf6 O-O Be7 Re1 O-O Bf4 Re8
  - 0.00: Bg5 Qc7 Bd3 h6 Bc1 Bxd3 Qxd3 Ngf6 O-O e6
- Fascia: 19999 partite; vince il Bianco 46.1%, patta 7.9%, vince il Nero 46.1%
- Mosse più giocate: Bd3 31.6%, h4 28.8%, Bc4 18.2%, c3 7.0%, Nh4 5.1%
- La tua mossa: **h4** (regola: migliore)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c1f4]], che però è quasi allo stesso livello [[f:2]][[f:3]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:h2h4]] si gioca nel 28,8% dei casi [[f:4]]. Aspettati [[l:Q:h7h6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 91,3% delle partite) e l'analisi la sceglie anche lei [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"r2qkbnr/pp1npppp/2p3b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r2qkbnr/pp1npppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h4"} [3] {"a":"h2h4","b":"c1f4","distacco":"minimo","pos":"r2qkbnr/pp1npppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":28.7864393219661,"pos":"r2qkbnr/pp1npppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"h2h4"} [5] {"level":4,"percent":91.2606207733657,"pos":"r2qkbnr/pp1npppp/2p3b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [6] {"pos":"r2qkbnr/pp1npppp/2p3b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","type":"migliore","uci":"h7h6"}

## Posizione 259: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 e6

- FEN: `rn1qkbnr/pp3ppp/2p1p1b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.23: h4 h6 Ne5 Bh7 Bd3 Bxd3 Qxd3 Nd7 Qe2 Ngf6
  - +0.11: Bf4 Nd7 h4 h6 Bd3 Bxd3 Qxd3 Ngf6 O-O Be7
  - +0.07: Bd3 Nf6 O-O Be7 Bxg6 hxg6 Qe2 O-O Ne4 Nbd7
  - +0.07: Be3 Nd7 Bd3 Ngf6 Bxg6 hxg6 Qe2 Qa5+ Bd2 Qb5
  - 0.00: Bc4 Nd7 Qe2 Ngf6 O-O Be7 Rd1 O-O Nh4 Qc7
- Fascia: 11485 partite; vince il Bianco 51.1%, patta 6.8%, vince il Nero 42.1%
- Mosse più giocate: Bd3 31.0%, h4 21.9%, Ne5 17.6%, c3 10.0%, Bc4 7.3%
- La tua mossa: **h4** (regola: migliore)
  - Base (mossa): Dopo questa mossa la posizione è in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa la posizione è in equilibrio [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c1f4]], che però è quasi allo stesso livello [[f:2]][[f:3]]. Tra giocatori da 1800 a 2199 [[l:P:h2h4]] si vede nel 21,9% delle partite [[f:4]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:h7h6]], compare nel 76,3% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rn1qkbnr/pp3ppp/2p1p1b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rn1qkbnr/pp3ppp/2p1p1b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h4"} [3] {"a":"h2h4","b":"c1f4","distacco":"minimo","pos":"rn1qkbnr/pp3ppp/2p1p1b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":21.898127993034393,"pos":"rn1qkbnr/pp3ppp/2p1p1b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"h2h4"} [5] {"level":4,"percent":76.32411067193677,"pos":"rn1qkbnr/pp3ppp/2p1p1b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [6] {"pos":"rn1qkbnr/pp3ppp/2p1p1b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","type":"migliore","uci":"h7h6"}

## Posizione 260: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 Nf6

- FEN: `rn1qkb1r/pp2pppp/2p2nb1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.42: h4 Nh5 Nxh5 Bxh5 Be2 e6 Bf4 Nd7 Qd2 Nb6
  - +0.16: Be3 e6 h4 h6 Ne5 Bh7 Bd3 Bxd3 Qxd3 Nbd7
  - +0.05: Bf4 Qb6 Bd3 e6 a4 Nd5 Bc1 Bxd3 Qxd3 c5
  - +0.01: Bc4 Nbd7 O-O e6 Re1 Be7 Ne2 O-O Nf4 Bf5
  - 0.00: Bd3 e6 O-O Be7 Bxg6 hxg6 Qe2 O-O Ne4 Nxe4
- Fascia: 10474 partite; vince il Bianco 52.3%, patta 6.5%, vince il Nero 41.2%
- Mosse più giocate: Bd3 27.4%, h4 20.8%, Bc4 16.4%, Ne5 15.7%, c3 8.2%
- La tua mossa: **h4** (regola: migliore)
  - Base (mossa): Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]].
  - Approfondita: Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:c1e3]], resta poco indietro [[f:2]][[f:3]]. Tra giocatori da 1800 a 2199 [[l:P:h2h4]] si vede nel 20,8% delle partite [[f:4]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:h7h6]]: la trovi nel 65,6% delle partite [[f:5]]. L'analisi risponde con [[l:Q:f6h5]] [[f:6]].
  - Fatti: [1] {"pos":"rn1qkb1r/pp2pppp/2p2nb1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"rn1qkb1r/pp2pppp/2p2nb1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h4"} [3] {"a":"h2h4","b":"c1e3","distacco":"piccolo","pos":"rn1qkb1r/pp2pppp/2p2nb1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":20.756158105785754,"pos":"rn1qkb1r/pp2pppp/2p2nb1/8/3P4/5NN1/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"h2h4"} [5] {"level":4,"percent":65.55455365193869,"pos":"rn1qkb1r/pp2pppp/2p2nb1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [6] {"pos":"rn1qkb1r/pp2pppp/2p2nb1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","type":"migliore","uci":"f6h5"}

## Posizione 261: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nd7 5. c3 Ngf6 6. Nxf6+ Nxf6

- FEN: `r1bqkb1r/pp2pppp/2p2n2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.42: Bc4 Qc7 Qf3 e6 Ne2 Bd6 Bg5 Nd5 Ng3 f5
  - +0.40: Nf3 Bg4 h3 Bxf3 Qxf3 Qd5 Be2 h5 Qd3 e5
  - +0.37: Bd3 Qd5 Nf3 Bg4 Be2 e6 O-O Bd6 h3 Bf5
  - +0.31: Qc2 Qd5 Nf3 Bf5 Qb3 Qxb3 axb3 e6 b4 Bd6
  - +0.22: Be2 Bf5 Nf3 e6 O-O Bd6 Re1 O-O Bg5 h6
- Fascia: 342 partite; vince il Bianco 64.0%, patta 7.0%, vince il Nero 28.9%
- Mosse più giocate: Nf3 45.9%, Bd3 40.4%, Bc4 7.9%, h3 2.6%, Bg5 1.5%
- La tua mossa: **Bc4** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da c4 controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:f1c4]] si vede nel 7,9% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:c8f5]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 40% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d8c7]] [[f:8]], che controlla la casa e5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c4","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2p2n2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c4","pezzo":"b"},"pos":"r1bqkb1r/pp2pppp/2p2n2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1c4"} [3] {"pos":"r1bqkb1r/pp2pppp/2p2n2/8/2BP4/2P5/PP3PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp2pppp/2p2n2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1c4"} [5] {"a":"f1c4","b":"g1f3","distacco":"minimo","pos":"r1bqkb1r/pp2pppp/2p2n2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":7.894736842105263,"pos":"r1bqkb1r/pp2pppp/2p2n2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f1c4"} [7] {"level":4,"percent":40,"pos":"r1bqkb1r/pp2pppp/2p2n2/8/2BP4/2P5/PP3PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [8] {"pos":"r1bqkb1r/pp2pppp/2p2n2/8/2BP4/2P5/PP3PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"d8c7"} [9] {"kind":"controlla-centro","params":{"case":"e5","da":"c7","pezzo":"q"},"pos":"r1bqkb1r/pp2pppp/2p2n2/8/2BP4/2P5/PP3PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"d8c7"}

## Posizione 262: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3

- FEN: `r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.32: Bh5 Nbd2 a6 a4 Ba7 b4 O-O Re1 Kh8 Ra2
  - +0.35: Be6 Bxe6 fxe6 b4 Bb6 a4 a6 Nbd2 O-O Ba3
  - +0.52: Bc8 b4 Bb6 a4 a6 Nbd2 O-O Re1 h6 Bb3
  - +0.60: Bxf3 Qxf3 a5 a4 O-O Bg5 h6 Bh4 g5 Bg3
  - +0.71: Bd7 d4 Bb6 Re1 O-O a4 a6 Be3 h6 Nbd2
- Fascia: 2011 partite; vince il Bianco 51.3%, patta 5.3%, vince il Nero 43.4%
- Mosse più giocate: Bh5 80.6%, Bxf3 6.0%, Be6 5.6%, h5 5.2%, Bd7 2.3%
- Avversario: **Bh5** (80.6%, 1621 partite, solida)
  - Base (mossa): L'alfiere si toglie dall'attacco del pedone in h3: in h5 è al sicuro, e da lì difende il pedone in f7, che l'alfiere in c4 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere si toglie dall'attacco del pedone in h3: in h5 è al sicuro, e da lì difende il pedone in f7, che l'alfiere in c4 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:g4e6]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g4h5]] compare nell'80,6% delle partite [[f:6]]. Aspettati [[l:Q:b1d2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 30,1% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h5","attaccante":"h3","con":"p","da":"g4","pezzo":"b"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","type":"effetto","uci":"g4h5"} [2] {"kind":"difende","params":{"attaccante":"c4","casa":"f7","chi":"b","con":"b","da":"h5","pezzo":"p","stato":"attaccato"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","type":"effetto","uci":"g4h5"} [3] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","type":"migliore","uci":"g4h5"} [5] {"a":"g4h5","b":"g4e6","distacco":"minimo","pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":80.60666335156638,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N1P/PP3PP1/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g4h5"} [7] {"level":4,"percent":30.148823811809887,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"b1d2"} [8] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","type":"migliore","uci":"b1d2"}

## Posizione 263: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 d6 5. d4 exd4 6. cxd4 Bb6 7. O-O

- FEN: `r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.35: Bg4 Bb5 Bxf3 gxf3 Kf8 Bxc6 bxc6 Nc3 Qf6 Be3
  - +0.38: Nf6 h3 Nxe4 Re1 O-O Rxe4 d5 Bxd5 Qxd5 Nc3
  - +0.77: h6 Nc3 Nf6 h3 O-O Re1 Ne7 a4 Ba5 Bd2
- Fascia: 7494 partite; vince il Bianco 47.6%, patta 4.8%, vince il Nero 47.6%
- Mosse più giocate: Bg4 45.8%, h6 25.2%, Nf6 14.5%, Nge7 10.1%, a6 1.5%
- Avversario: **Bg4** (45.8%, 3434 partite, solida)
  - Base (mossa): L'alfiere esce in g4 e da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. La casa c8 si libera e si allunga la linea davanti alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: L'alfiere esce in g4 e da lì inchioda il cavallo in f3 alla donna [[f:1]][[f:2]]. La casa c8 si libera e si allunga la linea davanti alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c8g4]] compare nel 45,8% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c1e3]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 23,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c4b5]] [[f:9]], che inchioda il cavallo in c6 al re [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"g4","da":"c8","pezzo":"b"},"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8g4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"q","da":"g4","dietro":"d1","pezzo":"n","su":"f3"},"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8g4"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"c8g4"} [4] {"pos":"r2qk1nr/ppp2ppp/1bnp4/8/2BPP1b1/5N2/PP3PPP/RNBQ1RK1 w kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c8g4"} [6] {"a":"c8g4","b":"g8f6","distacco":"minimo","pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQ1RK1 b kq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":45.82332532692821,"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"level":4,"percent":23.43530732528768,"pos":"r2qk1nr/ppp2ppp/1bnp4/8/2BPP1b1/5N2/PP3PPP/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"c1e3"} [9] {"pos":"r2qk1nr/ppp2ppp/1bnp4/8/2BPP1b1/5N2/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"c4b5"} [10] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b5","dietro":"e8","pezzo":"n","su":"c6"},"pos":"r2qk1nr/ppp2ppp/1bnp4/8/2BPP1b1/5N2/PP3PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"c4b5"}

## Posizione 264: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 d6 5. d4 exd4 6. cxd4 Bb4+ 7. Nc3

- FEN: `r1bqk1nr/ppp2ppp/2np4/8/1bBPP3/2N2N2/PP3PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +1.64: Nf6 O-O O-O Nd5 h6 Qa4 Ba5 b4 Bb6 Nxb6
  - +1.98: Bxc3+ bxc3 Nf6 O-O Nxe4 Re1 d5 Ba3 Be6 Qb1
  - +2.15: Ba5 Qb3 Bxc3+ bxc3 Qd7 Ng5 Nh6 Bd3 f6 Nh3
  - +2.15: Bg4 O-O Bxf3 Qxf3 Qf6 Qh5 Nge7 Be3 Qg6 Qf3
  - +2.35: h6 O-O Bxc3 bxc3 Nge7 Nh4 O-O f4 d5 Bb3
- Fascia: 13650 partite; vince il Bianco 56.8%, patta 5.0%, vince il Nero 38.3%
- Mosse più giocate: Bg4 37.7%, Nf6 27.8%, Bxc3+ 14.8%, h6 7.6%, Nge7 7.3%
- Fine della linea: copertura

## Posizione 265: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Be7 5. O-O O-O 6. Re1 d6 7. a4

- FEN: `r1bq1rk1/ppp1bppp/2np1n2/4p3/P1B1P3/3P1N2/1PP2PPP/RNBQR1K1 b - -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.23: Na5 Ba2 c5 c3 Nc6 Na3 h6 h3 a6 Bd2
  - +0.27: Be6 Bxe6 fxe6 c3 a5 Be3 h6 Nbd2 b6 h3
  - +0.31: a5 Nc3 Re8 Ng5 Rf8 h3 Nb4 f4 exf4 Bxf4
  - +0.31: a6 c3 Na5 Ba2 c5 d4 exd4 cxd4 Bg4 Nc3
  - +0.35: h6 c3 Be6 Bxe6 fxe6 Nbd2 a5 Nf1 Qd7 Bd2
- Fascia: 224 partite; vince il Bianco 58.9%, patta 7.6%, vince il Nero 33.5%
- Mosse più giocate: Bg4 41.5%, Be6 15.2%, Na5 12.5%, h6 12.1%, a6 9.4%
- Fine della linea: copertura

## Posizione 266: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Be7 6. Bf4 O-O 7. Qd2

- FEN: `rnbq1rk1/ppp1bppp/3p1n2/8/3NPB2/2N5/PPPQ1PPP/R3KB1R b KQ -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-cloud-eval`:
  - +0.50: Nc6 O-O-O Nxd4 Qxd4 Be6 Be2 a6 Qe3 Qc8 Qg3
  - +0.67: a6 O-O-O Re8 h4 b5 f3 c5 Nb3 Nc6 Bxd6
  - +0.70: c6 O-O-O d5 exd5 Nxd5 Nxd5 Qxd5 c4 Qd8 Bd3
  - +0.71: d5 Ndb5 Bb4 O-O-O c6 Nc7 Nxe4 Qd4 Bxc3 bxc3
  - +0.72: Re8 O-O-O Nc6 f3 Nxd4 Qxd4 a6 g4 b5 Kb1
- Fascia: 3929 partite; vince il Bianco 64.3%, patta 4.4%, vince il Nero 31.3%
- Mosse più giocate: a6 26.0%, Nc6 18.2%, c5 17.0%, Nbd7 8.5%, c6 6.9%
- Fine della linea: copertura

## Posizione 267: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5 7. Nb3

- FEN: `rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.25: Be7 Be2 Be6 O-O O-O Nd5 Nxd5 exd5 Bf5 Qd2
  - +0.26: Be6 Qd2 Be7 f3 h5 Be2 Nbd7 Nd5 Bxd5 exd5
  - +0.48: Qc7 Be2 Nbd7 a4 Be7 O-O O-O f3 b6 Nb1
- Fascia: 15365 partite; vince il Bianco 48.5%, patta 5.9%, vince il Nero 45.7%
- Mosse più giocate: Be6 65.7%, Be7 28.0%, Nc6 2.5%, b5 2.0%, Ng4 0.8%
- Avversario: **Be6** (65.7%, 10093 partite, solida)
  - Base (mossa): Il Nero porta in gioco l'alfiere: da e6 controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco l'alfiere: da e6 controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:f8e7]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c8e6]] compare nel 65,7% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Bianco è [[l:Q:f2f3]]: la trovi nel 46,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d1d2]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"c8e6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"b"},"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","type":"effetto","uci":"c8e6"} [3] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c8e6","distacco":"minimo","pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":65.68825252196551,"pos":"rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8e6"} [7] {"level":4,"percent":46.8661108386464,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f2f3"} [8] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"}

## Posizione 268: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 g6 6. Be3 Bg7 7. f3

- FEN: `rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.49: Nc6 Qd2 O-O O-O-O d5 exd5 Nxd5 Nxc6 bxc6 Bd4
  - +0.50: O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rb8 Bb3 Na5 h4
  - +0.71: a6 Qd2 h5 Be2 Nc6 O-O-O Bd7 Nd5 Rc8 Nxc6
- Fascia: 25176 partite; vince il Bianco 51.0%, patta 6.0%, vince il Nero 43.0%
- Mosse più giocate: O-O 75.2%, Nc6 16.5%, a6 4.9%, Bd7 1.3%, h5 0.7%
- Avversario: **O-O** (75.2%, 18937 partite, solida)
  - Base (mossa): Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Dragon Variation, Yugoslav Attack» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Dragon Variation, Yugoslav Attack» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. La prima scelta dell'analisi è [[l:P:b8c6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e8g8]] compare nel 75,2% delle partite [[f:6]]. Aspettati [[l:Q:d1d2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nell'81,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"openingId":"d3d78aa69e","pos":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R w KQ -","type":"nome"} [3] {"pos":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"b8c6"} [5] {"a":"b8c6","b":"e8g8","distacco":"minimo","pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":75.21846202732762,"pos":"rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [7] {"level":4,"percent":81.60168598524763,"pos":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R w KQ -","top":true,"type":"frequenza","uci":"d1d2"} [8] {"pos":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R w KQ -","type":"migliore","uci":"d1d2"}

## Posizione 269: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 Nc6 7. Nf3

- FEN: `r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.21: cxd4 Nxd4 Qb6 Qd2 Qxb2 Rb1 Qa3 Bb5 Nxd4 Bxd4
  - +0.29: Qc7 Qd2 a6 a3 b5 Bd3 Be7 O-O O-O Kh1
  - +0.31: Be7 Qd2 a6 Bd3 b5 Qf2 c4 Be2 b4 Na4
  - +0.32: a6 Ne2 Be7 h4 Qb6 Qc1 cxd4 Nexd4 Nc5 h5
  - +0.41: Rb8 Bd3 Nxd4 Nxd4 cxd4 Bxd4 Bc5 Be2 Qb6 Bxc5
- Fascia: 16840 partite; vince il Bianco 50.0%, patta 6.1%, vince il Nero 44.0%
- Mosse più giocate: Qb6 36.8%, cxd4 31.5%, a6 14.4%, Be7 11.0%, c4 1.5%
- Avversario: **Qb6** (36.8%, 6202 partite, solida)
  - Base (mossa): La donna in b6 attacca il pedone in b2, che nessun pezzo protegge [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: La donna in b6 attacca il pedone in b2, che nessun pezzo protegge [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. La prima scelta dell'analisi è [[l:P:c5d4]], con una differenza piccola rispetto a questa [[f:3]][[f:4]]. [[l:P:d8b6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 36,8% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c3a4]], compare nel 60,5% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b2","con":"q","da":"b6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"d8b6"} [2] {"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"d8b6","distacco":"piccolo","pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":36.82897862232779,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8b6"} [6] {"level":4,"percent":60.48258229466283,"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c3a4"} [7] {"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"c3a4"}
- Avversario: **cxd4** (31.5%, 5311 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca insieme il cavallo in c3, che vale più del pedone, e l'alfiere in e3, che nessun pezzo protegge [[f:1]][[f:2]]. Lasciando c5, la mossa apre la strada all'alfiere in f8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca insieme il cavallo in c3, che vale più del pedone, e l'alfiere in e3, che nessun pezzo protegge [[f:1]][[f:2]]. Lasciando c5, la mossa apre la strada all'alfiere in f8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d8c7]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:c5d4]] si vede nel 31,5% delle partite [[f:7]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 95,1% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"kind":"doppio-attacco","params":{"casa1":"c3","casa2":"e3","chi":"","chiPezzo":"","con":"p","da":"d4","perche1":"vale-di-piu","perche2":"senza-difesa","pezzo1":"n","pezzo2":"b","scacco":"no"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"c5d4"} [3] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"c5d4"} [4] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3p1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"c5d4"} [6] {"a":"c5d4","b":"d8c7","distacco":"minimo","pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":31.538004750593824,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R b KQkq -","type":"frequenza","uci":"c5d4"} [8] {"level":4,"percent":95.07055503292568,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3p1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [9] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3p1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 270: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 cxd4 7. Qxd4

- FEN: `rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.15: Nc6 Qd2 Bc5 Nf3 Qb6 Bxc5 Nxc5 O-O-O Bd7 a3
  - +0.15: Bc5 Qd2 Nc6 Nf3 Qb6 Bxc5 Nxc5 O-O-O Bd7 a3
  - +0.32: Qa5 Nf3 Nc6 Qd2 Bb4 a3 Nc5 Rb1 Bxc3 Qxc3
  - +0.34: Be7 Nf3 Nc6 Qd2 Qa5 h4 f6 Nb5 Qxd2+ Kxd2
  - +0.39: a6 Qd2 Nc6 Nf3 Bc5 O-O-O Qa5 Kb1 Qb6 Bxc5
- Fascia: 158 partite; vince il Bianco 67.7%, patta 5.7%, vince il Nero 26.6%
- Mosse più giocate: Nc6 79.7%, Bc5 17.1%, a6 1.3%, Be7 1.3%, f6 0.6%
- Avversario: **Nc6** (79.7%, 126 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in c6 mette sotto tiro la donna in d4, che vale più del cavallo [[f:1]]. Il pedone in a7, sotto il tiro della donna in d4, riceve la difesa del cavallo in c6 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in c6 mette sotto tiro la donna in d4, che vale più del cavallo [[f:1]]. Il pedone in a7, sotto il tiro della donna in d4, riceve la difesa del cavallo in c6 [[f:2]]. Il cavallo esce in c6 e tiene d'occhio la casa e5 al centro [[f:3]][[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:f8c5]], che però è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 79,7% delle partite [[f:8]]. Aspettati [[l:Q:d4d2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 96,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"n","da":"c6","perche":"vale-di-piu","pezzo":"q"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"difende","params":{"attaccante":"d4","casa":"a7","chi":"q","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -","type":"effetto","uci":"b8c6"} [4] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -","type":"effetto","uci":"b8c6"} [5] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"f8c5","distacco":"minimo","pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":4,"percent":79.74683544303798,"pos":"rnbqkb1r/pp1n1ppp/4p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"level":4,"percent":96.82539682539682,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR w KQkq -","top":true,"type":"frequenza","uci":"d4d2"} [10] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR w KQkq -","type":"migliore","uci":"d4d2"}

## Posizione 271: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3

- FEN: `rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.25: O-O Ne2 Na6 Qc2 g6 h4 h5 Bh6 Re8 O-O-O
  - +0.32: c5 Qe2+ Qe7 Qxe7+ Kxe7 Ne2 Nc6 Be3 cxd4 Nxd4
  - +0.35: Na6 Qc2 h5 Ne2 O-O O-O Nc7 c4 Ne6 b3
  - +0.37: Nd7 Ne2 O-O Qc2 h6 O-O Re8 Ng3 Nb6 Bd2
  - +0.44: Qc7 Qc2 h6 Ne2 O-O h3 Re8 O-O Nd7 Re1
- Fascia: 17502 partite; vince il Bianco 53.2%, patta 7.2%, vince il Nero 39.5%
- Mosse più giocate: O-O 90.1%, Be6 4.1%, Nd7 1.6%, Na6 1.5%, Qc7 0.9%
- Avversario: **O-O** (90.1%, 15774 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c6c5]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'88,9% delle partite [[f:5]]. Aspettati [[l:Q:d1c2]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 45,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c6c5","distacco":"minimo","pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":88.92531023179583,"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":3,"percent":45.91675447839832,"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -","top":true,"type":"frequenza","uci":"d1c2"} [7] {"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -","type":"migliore","uci":"d1c2"}

## Posizione 272: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 Nd7 7. h4

- FEN: `r2qkbnr/pp1npppp/2p3b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.21: h6 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bf4 Bb4+ c3
  - +0.53: h5 Bd3 Bxd3 Qxd3 g6 Ne4 Bg7 Neg5 Qa5+ Bd2
  - +1.30: Ngf6 h5 Be4 Nxe4 Nxe4 Bd3 Nef6 Bd2 e6 Qe2
  - +1.40: Bf5 Nxf5 Qa5+ Bd2 Qxf5 Bd3 Qe6+ Kf1 Qd6 g3
  - +1.70: Ndf6 h5 Be4 Ne5 h6 Nxe4 Nxe4 c3 e6 Bd3
- Fascia: 5767 partite; vince il Bianco 50.5%, patta 7.1%, vince il Nero 42.3%
- Mosse più giocate: h6 91.3%, h5 8.1%, Ngf6 0.3%, e6 0.1%, f6 0.1%
- Avversario: **h6** (91.3%, 5263 partite, solida)
  - Base (mossa): Ora l'alfiere in c1 non ha più libera la casa g5, controllata dal pedone in h6 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Caro-Kann Classica» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Ora l'alfiere in c1 non ha più libera la casa g5, controllata dal pedone in h6 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Caro-Kann Classica» [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:h7h5]], resta poco indietro [[f:4]][[f:5]]. [[l:P:h7h6]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 91,3% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:h4h5]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 64,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f1d3]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g5","chi":"c1","da":"h6","pezzo":"b"},"pos":"r2qkbnr/pp1npppp/2p3b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","type":"effetto","uci":"h7h6"} [2] {"openingId":"efbfdcd529","pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkbnr/pp1npppp/2p3b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","type":"migliore","uci":"h7h6"} [5] {"a":"h7h6","b":"h7h5","distacco":"piccolo","pos":"r2qkbnr/pp1npppp/2p3b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":91.2606207733657,"pos":"r2qkbnr/pp1npppp/2p3b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [7] {"level":4,"percent":64.31985294117646,"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"h4h5"} [8] {"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"migliore","uci":"f1d3"} [9] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"}

## Posizione 273: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 e6 7. h4

- FEN: `rn1qkbnr/pp3ppp/2p1p1b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.28: h6 Ne5 Bh7 Bd3 Bxd3 Qxd3 Nd7 Bf4 Nxe5 Bxe5
  - +1.21: h5 Ne5 Ne7 c3 Nd7 Nxg6 Nxg6 Nxh5 Qa5 Be2
  - +1.43: Ne7 h5 Bf5 Nxf5 Nxf5 g4 Ne7 Bd2 h6 Qe2
  - +1.58: Nf6 h5 Be4 Ng5 Bf5 Nxf5 Qa5+ Bd2 Qxf5 Bd3
  - +1.68: f6 Bc4 Bf7 Qe2 Bd6 O-O Ne7 Bxe6 Bxe6 Qxe6
- Fascia: 2530 partite; vince il Bianco 58.1%, patta 5.6%, vince il Nero 36.3%
- Mosse più giocate: h6 76.3%, h5 17.5%, Bd6 2.1%, Nf6 1.7%, f6 1.0%
- Avversario: **h6** (76.3%, 1931 partite, solida)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. L'analisi la preferisce alla mossa [[l:P:h7h5]], che resta più indietro [[f:2]][[f:3]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:h7h6]] compare nel 76,3% delle partite [[f:4]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:h4h5]], compare nel 44,8% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rn1qkbnr/pp3pp1/2p1p1bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rn1qkbnr/pp3ppp/2p1p1b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","type":"migliore","uci":"h7h6"} [3] {"a":"h7h6","b":"h7h5","distacco":"sensibile","pos":"rn1qkbnr/pp3ppp/2p1p1b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":76.32411067193677,"pos":"rn1qkbnr/pp3ppp/2p1p1b1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"h7h6"} [5] {"level":4,"percent":44.789410348977135,"pos":"rn1qkbnr/pp3pp1/2p1p1bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"h4h5"} [6] {"pos":"rn1qkbnr/pp3pp1/2p1p1bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"migliore","uci":"h4h5"}

## Posizione 274: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 Nf6 7. h4

- FEN: `rn1qkb1r/pp2pppp/2p2nb1/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.38: Nh5 Nxh5 Bxh5 Bf4 e6 Be2 Nd7 Qd2 Nb6 O-O-O
  - +0.47: h6 Ne5 Bh7 Bd3 Bxd3 Qxd3 e6 Bd2 Nbd7 f4
  - +1.13: Qa5+ Bd2 Qb6 h5 Be4 Nxe4 Nxe4 Bc1 h6 Bd3
  - +1.25: Bh5 Nxh5 Nxh5 g4 Nf6 Bh3 Nbd7 Qe2 e6 g5
  - +1.28: Nbd7 h5 Be4 Nxe4 Nxe4 Bd3 Nef6 Qe2 e6 Bd2
- Fascia: 2218 partite; vince il Bianco 60.4%, patta 5.6%, vince il Nero 34.0%
- Mosse più giocate: h6 65.6%, h5 24.8%, e6 3.8%, Nh5 3.1%, Be4 1.0%
- Fine della linea: copertura

## Posizione 275: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nd7 5. c3 Ngf6 6. Nxf6+ Nxf6 7. Bc4

- FEN: `r1bqkb1r/pp2pppp/2p2n2/8/2BP4/2P5/PP3PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.23: Qc7 Qf3 Bg4 Qg3 Qxg3 hxg3 e6 f3 Bf5 g4
  - +0.39: b5 Bd3 Bg4 Ne2 e6 Qc2 Bh5 Nf4 Bg6 Nxg6
  - +0.39: e5 Qe2 e4 Bg5 Qe7 O-O-O Bg4 f3 exf3 Nxf3
- Fascia: 65 partite; vince il Bianco 56.9%, patta 7.7%, vince il Nero 35.4%
- Mosse più giocate: Bf5 40.0%, Bg4 29.2%, e6 13.8%, b5 9.2%, Qc7 3.1%
- Fine della linea: copertura

## Posizione 276: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3 Bh5

- FEN: `r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.71: Nbd2 a6 a4 Ba7 a5 Qc8 Qb3 O-O Re1 Ne7
  - +0.67: Re1 a6 a4 Ba7 Nbd2 g5 d4 Rg8 Nf1 g4
  - +0.51: b4 Bb6 Nbd2 Qe7 Bb3 a5 b5 Nd8 Nc4 Nd7
  - +0.49: a4 a5 Nbd2 h6 Re1 O-O Nf1 Bg6 Ba2 Bb6
  - +0.37: Qe2 a5 a4 h6 Be3 Bxe3 fxe3 Ne7 Nbd2 c6
- Fascia: 2083 partite; vince il Bianco 50.2%, patta 5.6%, vince il Nero 44.2%
- Mosse più giocate: Nbd2 30.1%, Bg5 16.1%, Re1 15.2%, Be3 14.5%, b4 7.4%
- La tua mossa: **Nbd2** (regola: migliore)
  - Base (mossa): Il cavallo esce in d2 e da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il cavallo esce in d2 e da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e1]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:b1d2]] compare nel 30,1% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nel 40,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:a7a5]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","type":"effetto","uci":"b1d2"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"d2","pezzo":"p","stato":"attaccato"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","type":"effetto","uci":"b1d2"} [3] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","type":"migliore","uci":"b1d2"} [5] {"a":"b1d2","b":"f1e1","distacco":"minimo","pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":30.148823811809887,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 w kq -","top":true,"type":"frequenza","uci":"b1d2"} [7] {"level":4,"percent":40.316205533596836,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","type":"migliore","uci":"a7a5"}

## Posizione 277: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 d6 5. d4 exd4 6. cxd4 Bb6 7. O-O Bg4

- FEN: `r2qk1nr/ppp2ppp/1bnp4/8/2BPP1b1/5N2/PP3PPP/RNBQ1RK1 w kq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.37: Bb5 Bxf3 gxf3 Kf8 Bxc6 bxc6 Nc3 Qf6 d5 Ne7
  - +0.23: a4 Nf6 d5 Ne5 Be2 Bxf3 gxf3 a5 Kh1 O-O
  - +0.18: Be3 Nf6 Nc3 O-O Be2 Rb8 Qd2 Re8 h3 Bh5
  - +0.14: Qb3 Qd7 Nbd2 Na5 Qd3 Nxc4 Nxc4 Bxf3 Qxf3 Ne7
- Fascia: 3563 partite; vince il Bianco 45.2%, patta 4.7%, vince il Nero 50.1%
- Mosse più giocate: Be3 23.4%, h3 19.2%, Qb3 15.7%, d5 13.6%, Bxf7+ 11.0%
- La tua mossa: **Bb5** (regola: migliore)
  - Base (mossa): L'alfiere in b5 inchioda il cavallo in c6: se si spostasse, lascerebbe il re sotto scacco [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: L'alfiere in b5 inchioda il cavallo in c6: se si spostasse, lascerebbe il re sotto scacco [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:a2a4]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:c4b5]] si gioca nel 5% dei casi [[f:5]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:a7a6]]: la trovi nel 34,6% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:g4f3]] [[f:7]], che prende il cavallo in f3 [[f:8]].
  - Fatti: [1] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b5","dietro":"e8","pezzo":"n","su":"c6"},"pos":"r2qk1nr/ppp2ppp/1bnp4/8/2BPP1b1/5N2/PP3PPP/RNBQ1RK1 w kq -","type":"effetto","uci":"c4b5"} [2] {"pos":"r2qk1nr/ppp2ppp/1bnp4/1B6/3PP1b1/5N2/PP3PPP/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2qk1nr/ppp2ppp/1bnp4/8/2BPP1b1/5N2/PP3PPP/RNBQ1RK1 w kq -","type":"migliore","uci":"c4b5"} [4] {"a":"c4b5","b":"a2a4","distacco":"minimo","pos":"r2qk1nr/ppp2ppp/1bnp4/8/2BPP1b1/5N2/PP3PPP/RNBQ1RK1 w kq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":5.023856300870054,"pos":"r2qk1nr/ppp2ppp/1bnp4/8/2BPP1b1/5N2/PP3PPP/RNBQ1RK1 w kq -","type":"frequenza","uci":"c4b5"} [6] {"level":4,"percent":34.61538461538461,"pos":"r2qk1nr/ppp2ppp/1bnp4/1B6/3PP1b1/5N2/PP3PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"a7a6"} [7] {"pos":"r2qk1nr/ppp2ppp/1bnp4/1B6/3PP1b1/5N2/PP3PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g4f3"} [8] {"kind":"cattura","params":{"casa":"f3","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r2qk1nr/ppp2ppp/1bnp4/1B6/3PP1b1/5N2/PP3PPP/RNBQ1RK1 b kq -","type":"effetto","uci":"g4f3"}

## Posizione 278: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5 7. Nb3 Be6

- FEN: `rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.20: Qd2 Nbd7 f3 h5 Nd5 Bxd5 exd5 g6 O-O-O Nb6
  - +0.19: f3 h5 Nd5 Bxd5 exd5 Nbd7 Qd2 g6 Be2 Qc7
  - +0.18: h3 Be7 f4 Nc6 f5 Bxb3 axb3 d5 exd5 Nb4
  - +0.16: Be2 Be7 Qd3 Nc6 a3 O-O Nd5 Rc8 Nb6 Rb8
  - +0.16: Qd3 Be7 Be2 O-O O-O Nbd7 a4 Rc8 a5 Qc7
- Fascia: 10195 partite; vince il Bianco 47.8%, patta 6.2%, vince il Nero 46.0%
- Mosse più giocate: f3 46.9%, Qd2 18.4%, Be2 17.2%, Bd3 7.4%, Nd5 4.8%
- La tua mossa: **Qd2** (regola: migliore)
  - Base (mossa): Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:f2f3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:d1d2]] si gioca nel 18,4% dei casi [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:f8e7]], compare nel 57,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","type":"effetto","uci":"d1d2"} [2] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","type":"migliore","uci":"d1d2"} [4] {"a":"d1d2","b":"f2f3","distacco":"minimo","pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":18.36194212849436,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq -","type":"frequenza","uci":"d1d2"} [6] {"level":4,"percent":57.21925133689839,"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"pos":"rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R b KQkq -","type":"migliore","uci":"f8e7"}

## Posizione 279: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 g6 6. Be3 Bg7 7. f3 O-O

- FEN: `rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.48: Qd2 Nc6 O-O-O d5 exd5 Nxd5 Nxc6 bxc6 Bd4 Bxd4
  - +0.43: Bc4 Nc6 Qd2 Nxd4 Bxd4 Be6 Bxe6 fxe6 O-O-O Qa5
  - +0.39: Qe2 Nc6 O-O-O Nxd4 Bxd4 Be6 Kb1 Qa5 Qb5 Qc7
  - +0.29: g4 Nc6 Qd2 Be6 Nxe6 fxe6 O-O-O Ne5 Be2 Qc8
  - +0.16: Nb3 Nc6 Qd2 Be6 O-O-O Qc7 g4 Rfc8 Kb1 Ne5
- Fascia: 18980 partite; vince il Bianco 50.8%, patta 6.1%, vince il Nero 43.1%
- Mosse più giocate: Qd2 81.6%, Bc4 13.0%, Be2 1.9%, g4 1.7%, Bd3 0.6%
- La tua mossa: **Qd2** (regola: migliore)
  - Base (mossa): Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Da d2 la donna protegge l'alfiere in e3, che prima era senza protezione [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:1]]. Da d2 la donna protegge l'alfiere in e3, che prima era senza protezione [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1c4]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d1d2]] compare nell'81,6% delle partite [[f:6]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'84% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R w KQ -","type":"effetto","uci":"d1d2"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e3","chi":"","con":"q","da":"d2","pezzo":"b","stato":"scoperto"},"pos":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R w KQ -","type":"effetto","uci":"d1d2"} [3] {"pos":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R b KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R w KQ -","type":"migliore","uci":"d1d2"} [5] {"a":"d1d2","b":"f1c4","distacco":"minimo","pos":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R w KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":81.60168598524763,"pos":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPP3PP/R2QKB1R w KQ -","top":true,"type":"frequenza","uci":"d1d2"} [7] {"level":4,"percent":83.99193794661943,"pos":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R b KQ -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R b KQ -","type":"migliore","uci":"b8c6"}

## Posizione 280: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 Nc6 7. Nf3 Qb6

- FEN: `r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.45: Na4 Qa5+ c3 b6 Bd2 c4 b4 Nxb4 cxb4 Bxb4
  - +0.16: a3 cxd4 Nxd4 Bc5 Ncb5 a6 b4 axb5 bxc5 Qxc5
  - +0.11: Be2 cxd4 Nxd4 Bc5 Na4 Qa5+ c3 Nxd4 Nxc5 Nxe2
- Fascia: 6258 partite; vince il Bianco 52.6%, patta 5.5%, vince il Nero 42.0%
- Mosse più giocate: Na4 60.5%, Qd2 11.2%, a3 8.2%, Rb1 6.5%, dxc5 3.9%
- La tua mossa: **Na4** (regola: migliore)
  - Base (mossa): Il cavallo in a4 attacca la donna in b6, che vale più del cavallo, e difende il pedone in b2, che la donna in b6 attacca [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il cavallo in a4 attacca la donna in b6, che vale più del cavallo, e difende il pedone in b2, che la donna in b6 attacca [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la preferisce alla mossa [[l:P:a2a3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c3a4]] compare nel 60,5% delle partite [[f:6]]. Aspettati [[l:Q:b6a5]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'89,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b6","con":"n","da":"a4","perche":"vale-di-piu","pezzo":"q"},"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"c3a4"} [2] {"kind":"difende","params":{"attaccante":"b6","casa":"b2","chi":"q","con":"n","da":"a4","pezzo":"p","stato":"attaccato"},"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"c3a4"} [3] {"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"c3a4"} [5] {"a":"c3a4","b":"a2a3","distacco":"piccolo","pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":60.48258229466283,"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/3P1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c3a4"} [7] {"level":4,"percent":89.73072861668426,"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b6a5"} [8] {"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"b6a5"}

## Posizione 281: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 Nc6 7. Nf3 cxd4

- FEN: `r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3p1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.42: Nxd4 Bc5 Qd2 Bxd4 Bxd4 Nxd4 Qxd4 Qb6 Nb5 Qxd4
  - 0.00: Bxd4 Nxd4 Qxd4 Bc5 Qd2 a6 O-O-O Nb6 Bd3 Bd7
  - -3.38: Nxd5 dxe3 Nxe3 Nb6 Qxd8+ Nxd8 h4 Bc5 Nc4 Bd7
- Fascia: 5315 partite; vince il Bianco 49.3%, patta 6.8%, vince il Nero 43.9%
- Mosse più giocate: Nxd4 95.1%, Bxd4 4.9%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:e3d4]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:f3d4]] compare nel 95,1% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:c6d4]]: la trovi nel 24,9% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d8b6]] [[f:8]], che difende il cavallo in c6 [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3p1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3p1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3N1P2/2N1B3/PPP3PP/R2QKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3p1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"e3d4","distacco":"piccolo","pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3p1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":95.07055503292568,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3p1P2/2N1BN2/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":4,"percent":24.881366656121482,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3N1P2/2N1B3/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [8] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3N1P2/2N1B3/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"d8b6"} [9] {"kind":"difende","params":{"attaccante":"d4","casa":"c6","chi":"n","con":"q","da":"b6","pezzo":"n","stato":"attaccato"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3N1P2/2N1B3/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"d8b6"}

## Posizione 282: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 cxd4 7. Qxd4 Nc6

- FEN: `r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.01: Qd2 f6 exf6 Nxf6 Nf3 Bb4 Bd3 Ng4 O-O-O Qa5
  - -0.31: Qd1 f6 exf6 Nxf6 Nf3 Ng4 Bg1 Bb4 Qd2 Qa5
  - -0.61: Qd3 Nc5 Qe2 d4 Rd1 Qb6 Bxd4 Nxd4 Rxd4 Bd7
  - -2.61: Qa4 a6 O-O-O Nc5 Bxc5 Bxc5 Ne4 Be3+ Kb1 O-O
  - -7.80: O-O-O Nxd4 Bxd4 Bc5 Nf3 Bxd4 Rxd4 a6 Bd3 b5
- Fascia: 126 partite; vince il Bianco 68.3%, patta 5.6%, vince il Nero 26.2%
- Mosse più giocate: Qd2 96.8%, Qa4 2.4%, Qd1 0.8%
- La tua mossa: **Qd2** (regola: migliore)
  - Base (mossa): La donna si toglie dall'attacco del cavallo in c6: in d2 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d4, la mossa apre la strada all'alfiere in e3 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: La donna si toglie dall'attacco del cavallo in c6: in d2 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d4, la mossa apre la strada all'alfiere in e3 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:d4d1]], resta poco indietro [[f:5]][[f:6]]. [[l:P:d4d2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 96,8% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:a7a6]], che compare nel 20,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f7f6]] [[f:9]], che sfida il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d2","attaccante":"c6","con":"n","da":"d4","pezzo":"q"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR w KQkq -","type":"effetto","uci":"d4d2"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"d2","pezzo":"q"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR w KQkq -","type":"effetto","uci":"d4d2"} [3] {"kind":"apre","params":{"pezzi":"be3"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR w KQkq -","type":"effetto","uci":"d4d2"} [4] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/5P2/2N1B3/PPPQ2PP/R3KBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR w KQkq -","type":"migliore","uci":"d4d2"} [6] {"a":"d4d2","b":"d4d1","distacco":"piccolo","pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":96.82539682539682,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3Q1P2/2N1B3/PPP3PP/R3KBNR w KQkq -","top":true,"type":"frequenza","uci":"d4d2"} [8] {"level":4,"percent":20.491803278688526,"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/5P2/2N1B3/PPPQ2PP/R3KBNR b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [9] {"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/5P2/2N1B3/PPPQ2PP/R3KBNR b KQkq -","type":"migliore","uci":"f7f6"} [10] {"kind":"sfida-centro","params":{"casa":"e5","da":"f6"},"pos":"r1bqkb1r/pp1n1ppp/2n1p3/3pP3/5P2/2N1B3/PPPQ2PP/R3KBNR b KQkq -","type":"effetto","uci":"f7f6"}

## Posizione 283: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O

- FEN: `rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.29: Qc2 h6 Ne2 Re8 O-O Nd7 Be3 Nf8 Rfe1 Bg4
  - +0.27: Ne2 Re8 Qc2 h6 O-O Nd7 Be3 Nf8 Rfe1 Bg4
  - +0.24: Be3 Na6 Ne2 Nc7 O-O Nd5 Bd2 f5 c4 Nf6
  - +0.05: h3 Nd7 Ne2 Re8 b3 Nf8 O-O f5 Bf4 Ng6
  - 0.00: a4 c5 dxc5 Bxc5 Ne2 Nd7 O-O Ne5 Be4 a5
- Fascia: 15771 partite; vince il Bianco 53.0%, patta 7.2%, vince il Nero 39.7%
- Mosse più giocate: Qc2 53.0%, Ne2 36.3%, Nf3 4.7%, Be3 2.9%, h3 1.0%
- La tua mossa: **Qc2** (regola: migliore)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1e2]], è quasi allo stesso livello [[f:2]][[f:3]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d1c2]] compare nel 45,9% delle partite [[f:4]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:f8e8]], compare nel 52,3% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -","type":"migliore","uci":"d1c2"} [3] {"a":"d1c2","b":"g1e2","distacco":"minimo","pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -","secondo":true,"type":"confronto"} [4] {"level":3,"percent":45.91675447839832,"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -","top":true,"type":"frequenza","uci":"d1c2"} [5] {"level":3,"percent":52.334851936218676,"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","top":true,"type":"frequenza","uci":"f8e8"} [6] {"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","type":"migliore","uci":"f8e8"}

## Posizione 284: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 Nd7 7. h4 h6

- FEN: `r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.22: Bd3 Bxd3 Qxd3 e6 Bf4 Qa5+ Bd2 Bb4 c3 Bd6
  - +0.20: h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bd2 Be7 O-O-O Ngf6
  - +0.19: Bf4 e6 Bd3 Bxd3 Qxd3 Qa5+ Bd2 Bb4 c3 Bd6
- Fascia: 10880 partite; vince il Bianco 50.0%, patta 7.8%, vince il Nero 42.2%
- Mosse più giocate: h5 64.3%, Bd3 21.8%, Bc4 7.8%, c3 2.6%, Bf4 1.8%
- La tua mossa: **Bd3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h4h5]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:f1d3]] compare nel 21,8% delle partite tra giocatori da 1800 a 2199 [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g6d3]], compare nel 99,4% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"migliore","uci":"f1d3"} [6] {"a":"f1d3","b":"h4h5","distacco":"minimo","pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":21.810661764705884,"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1d3"} [8] {"level":4,"percent":99.36762225969646,"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g6d3"} [9] {"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","type":"migliore","uci":"g6d3"}

## Posizione 285: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 e6 7. h4 h6

- FEN: `rn1qkbnr/pp3pp1/2p1p1bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.25: h5 Bh7 Bd3 Bxd3 Qxd3 Nf6 Bd2 Nbd7 O-O-O Be7
  - +0.17: Ne5 Bh7 Bd3 Bxd3 Qxd3 Nd7 Qe2 Ngf6 O-O Be7
  - +0.13: Bf4 Nd7 Bd3 Ne7 Bxg6 Nxg6 Bd2 Bd6 Ne4 Bc7
  - 0.00: Bd3 Bxd3 Qxd3 Nf6 Ne4 Nbd7 Nxf6+ Nxf6 Bf4 Qa5+
  - 0.00: Be3 Nd7 Bd3 Bxd3 Qxd3 Ngf6 O-O-O Bd6 Bd2 O-O
- Fascia: 4155 partite; vince il Bianco 54.6%, patta 6.1%, vince il Nero 39.4%
- Mosse più giocate: h5 44.8%, Ne5 34.4%, Bd3 12.9%, Bc4 2.9%, c3 1.9%
- La tua mossa: **h5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in h5 mette sotto tiro l'alfiere in g6, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con questa mossa il pedone in h5 mette sotto tiro l'alfiere in g6, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:f3e5]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:h4h5]] compare nel 44,8% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g6h7]], compare nel 99,9% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"g6","con":"p","da":"h5","perche":"vale-di-piu","pezzo":"b"},"pos":"rn1qkbnr/pp3pp1/2p1p1bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"effetto","uci":"h4h5"} [2] {"pos":"rn1qkbnr/pp3pp1/2p1p1bp/7P/3P4/5NN1/PPP2PP1/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkbnr/pp3pp1/2p1p1bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"migliore","uci":"h4h5"} [4] {"a":"h4h5","b":"f3e5","distacco":"minimo","pos":"rn1qkbnr/pp3pp1/2p1p1bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":44.789410348977135,"pos":"rn1qkbnr/pp3pp1/2p1p1bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"h4h5"} [6] {"level":4,"percent":99.89253089736701,"pos":"rn1qkbnr/pp3pp1/2p1p1bp/7P/3P4/5NN1/PPP2PP1/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g6h7"} [7] {"pos":"rn1qkbnr/pp3pp1/2p1p1bp/7P/3P4/5NN1/PPP2PP1/R1BQKB1R b KQkq -","type":"migliore","uci":"g6h7"}

## Posizione 286: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3 Bh5 8. Nbd2

- FEN: `r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.34: a5 Re1 h6 Nf1 O-O Ng3 Bg6 Bb3 Ba7 a4
  - +0.37: a6 b4 Ba7 a4 O-O Re1 Kh8 Ra3 Ne7 Nf1
  - +0.42: O-O b4 Bb6 a4 a5 b5 Nb8 g4 Bg6 Bb3
  - +0.51: Bb6 Re1 g5 a4 g4 hxg4 Bxg4 d4 a5 Bb5
  - +0.53: h6 b4 Bb6 Re1 a5 b5 Nb8 Nf1 Nbd7 Ng3
- Fascia: 759 partite; vince il Bianco 52.3%, patta 5.3%, vince il Nero 42.4%
- Mosse più giocate: O-O 40.3%, Qd7 20.9%, h6 15.3%, a6 9.9%, Qe7 3.0%
- Avversario: **O-O** (40.3%, 306 partite, solida)
  - Base (mossa): Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Nero arrocca: il re si sistema in g8 e la torre in f8, più vicina al centro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. L'analisi preferisce [[l:P:a7a5]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 40,3% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:f1e1]], la risposta più giocata del Bianco tra giocatori da 1800 a 2199: compare nel 67% delle partite [[f:6]]. L'analisi risponde con [[l:Q:b2b4]] [[f:7]], che attacca l'alfiere in c5 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","type":"migliore","uci":"a7a5"} [4] {"a":"a7a5","b":"e8g8","distacco":"minimo","pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","secondo":false,"type":"confronto"} [5] {"level":4,"percent":40.316205533596836,"pos":"r2qk2r/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 b kq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":4,"percent":66.96774193548387,"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"f1e1"} [7] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"migliore","uci":"b2b4"} [8] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"b"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"effetto","uci":"b2b4"}

## Posizione 287: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 d6 5. d4 exd4 6. cxd4 Bb6 7. O-O Bg4 8. Bb5

- FEN: `r2qk1nr/ppp2ppp/1bnp4/1B6/3PP1b1/5N2/PP3PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.35: Bxf3 gxf3 Kf8 Bxc6 bxc6 Be3 Qf6 Nc3 Ne7 Kh1
  - +0.44: a6 Ba4 Bxf3 gxf3 Kf8 Bxc6 bxc6 Nc3 Qf6 Be3
  - +0.70: Bd7 Nc3 Nge7 Be3 O-O h3 Ng6 Bc4 Na5 Bd3
  - +0.78: Kf8 Bxc6 bxc6 Be3 h6 h3 Bd7 a4 a5 Nbd2
  - +1.41: Ke7 Bg5+ f6 Be3 Bxf3 gxf3 Kf8 Nc3 Nge7 d5
- Fascia: 182 partite; vince il Bianco 52.7%, patta 4.9%, vince il Nero 42.3%
- Mosse più giocate: a6 34.6%, Ne7 16.5%, Bd7 14.8%, Bxf3 12.1%, Kf8 11.5%
- Fine della linea: copertura

## Posizione 288: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 a6 6. Be3 e5 7. Nb3 Be6 8. Qd2

- FEN: `rn1qkb1r/1p3ppp/p2pbn2/4p3/4P3/1NN1B3/PPPQ1PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.19: Be7 f3 h5 Nd5 Nxd5 exd5 Bf5 Be2 a5 a4
  - +0.19: Nbd7 f3 h5 Nd5 Bxd5 exd5 g6 O-O-O Nb6 Qa5
  - +0.30: Qc7 h3 h5 f4 Nbd7 O-O-O b5 Kb1 Be7 g3
  - +0.41: h6 f3 Nbd7 O-O-O b5 Kb1 Be7 h4 h5 a3
  - +0.49: h5 f4 Be7 O-O-O Ng4 g3 Nxe3 Qxe3 Nd7 Kb1
- Fascia: 1870 partite; vince il Bianco 52.1%, patta 5.6%, vince il Nero 42.4%
- Mosse più giocate: Be7 57.2%, Nbd7 26.1%, b5 4.4%, Nc6 4.2%, Ng4 2.7%
- Fine della linea: copertura

## Posizione 289: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2

- FEN: `rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R b KQ -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.55: Nc6 O-O-O d5 exd5 Nxd5 Nxc6 bxc6 Bd4 Nxc3 Qxc3
  - +0.67: h5 O-O-O Nc6 Kb1 d5 Bh6 Bxh6 Qxh6 Nxd4 Rxd4
  - +0.78: Bd7 O-O-O Nc6 Kb1 h5 h3 h4 Qe1 Nxd4 Bxd4
  - +0.84: Qa5 Nb3 Qc7 O-O-O Nc6 Bh6 a5 Bxg7 Kxg7 Bb5
  - +0.99: Re8 O-O-O Nc6 g4 Nxd4 Bxd4 Be6 a3 Qa5 h4
- Fascia: 16373 partite; vince il Bianco 51.4%, patta 5.8%, vince il Nero 42.8%
- Mosse più giocate: Nc6 84.0%, Re8 5.0%, a6 3.8%, Bd7 3.3%, Nbd7 1.1%
- Fine della linea: copertura

## Posizione 290: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 Nc6 7. Nf3 Qb6 8. Na4

- FEN: `r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 41, fonte `lichess-eval-archive`:
  - +0.67: Qa5+ c3 b6 Bd2 c4 b4 Nxb4 cxb4 Bxb4 Qc2
  - +0.78: Qc7 Nxc5 Nxd4 Nxd4 Nxc5 c4 Qa5+ Bd2 Qd8 cxd5
  - +1.11: Qd8 Nxc5 Nxd4 Nb3 Nxb3 axb3 a6 c3 Nc5 b4
  - +2.53: Qb4+ c3 Qa5 Nxc5 Qc7 Nd3 Ne7 Be2 h5 Bf2
  - +4.68: Ndxe5 Nxb6 Nxf3+ Qxf3 axb6 Bb5 Bd7 O-O Bd6 f5
- Fascia: 3788 partite; vince il Bianco 53.7%, patta 5.3%, vince il Nero 40.9%
- Mosse più giocate: Qa5+ 89.7%, Qb4+ 9.2%, Qc7 0.9%, Qa6 0.1%, Qb5 0.1%
- Avversario: **Qa5+** (89.7%, 3399 partite, solida)
  - Base (mossa): La donna si toglie dall'attacco del cavallo in a4: in a5 è al sicuro, e da lì dà scacco al re e insieme attacca il cavallo in a4, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: La donna si toglie dall'attacco del cavallo in a4: in a5 è al sicuro, e da lì dà scacco al re e insieme attacca il cavallo in a4, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:b6c7]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b6a5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'89,7% delle partite [[f:6]]. Aspettati [[l:Q:c2c3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 94,5% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"a4","con":"n","da":"b6","pezzo":"q"},"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"b6a5"} [2] {"kind":"doppio-attacco","params":{"casa1":"a4","casa2":"","chi":"a5","chiPezzo":"q","con":"q","da":"a5","perche1":"senza-difesa","perche2":"","pezzo1":"n","pezzo2":"","scacco":"si"},"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R b KQkq -","type":"effetto","uci":"b6a5"} [3] {"pos":"r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R b KQkq -","type":"migliore","uci":"b6a5"} [5] {"a":"b6a5","b":"b6c7","distacco":"minimo","pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":89.73072861668426,"pos":"r1b1kb1r/pp1n1ppp/1qn1p3/2ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"b6a5"} [7] {"level":4,"percent":94.47058823529412,"pos":"r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"pos":"r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"c2c3"}

## Posizione 291: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 Nc6 7. Nf3 cxd4 8. Nxd4

- FEN: `r1bqkb1r/pp1n1ppp/2n1p3/3pP3/3N1P2/2N1B3/PPP3PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.27: Qb6 Qd2 Qxb2 Rb1 Qa3 Bb5 Nxd4 Bxd4 a6 Bxd7+
  - +0.37: a6 Qd2 Nxd4 Bxd4 Bc5 O-O-O Bxd4 Qxd4 Qb6 Qd2
  - +0.38: Bc5 Qd2 Nxd4 Bxd4 a6 h4 O-O O-O-O b5 Kb1
  - +0.52: Nxd4 Bxd4 a6 a3 Bc5 h4 Qc7 Qd2 O-O O-O-O
  - +0.55: Bb4 a3 Bc5 Qd2 Bxd4 Bxd4 Nxd4 Qxd4 Qb6 Nb5
- Fascia: 6322 partite; vince il Bianco 50.0%, patta 6.8%, vince il Nero 43.2%
- Mosse più giocate: Nxd4 24.9%, Bc5 24.3%, Qb6 16.2%, Bb4 11.4%, Be7 10.0%
- Fine della linea: copertura

## Posizione 292: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 cxd4 7. Qxd4 Nc6 8. Qd2

- FEN: `r1bqkb1r/pp1n1ppp/2n1p3/3pP3/5P2/2N1B3/PPPQ2PP/R3KBNR b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.25: f6 exf6 Nxf6 Nf3 Bb4 Bd3 Ng4 O-O-O Qa5 Rhe1
  - +0.28: Bc5 Nf3 Bxe3 Qxe3 Qb6 Qxb6 Nxb6 Nb5 Ke7 O-O-O
  - +0.32: Bb4 a3 Qa5 Nge2 Bc5 Nd4 Bxd4 Bxd4 Nxd4 Qxd4
- Fascia: 122 partite; vince il Bianco 67.2%, patta 5.7%, vince il Nero 27.0%
- Mosse più giocate: a6 20.5%, Bb4 19.7%, Bc5 16.4%, f6 15.6%, Nb6 11.5%
- Fine della linea: copertura

## Posizione 293: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2

- FEN: `rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.25: Re8+ Ne2 h6 O-O Nd7 Be3 Nf8 h3 Be6 Rad1
  - +0.28: h6 Ne2 Re8 O-O Nd7 Ng3 Nb6 Bd2 a5 Rfe1
  - +0.31: h5 Ne2 Re8 Be3 Nd7 O-O-O Nf8 c4 Be6 Kb1
  - +0.32: c5 Ne2 h6 Be3 Qc7 dxc5 Bxc5 Bf4 Qb6 O-O
  - +0.44: Kh8 Ne2 Nd7 O-O Re8 Bd2 Nf8 Rae1 g6 c4
- Fascia: 8460 partite; vince il Bianco 55.5%, patta 6.9%, vince il Nero 37.6%
- Mosse più giocate: Re8+ 60.0%, g6 15.4%, h6 14.6%, h5 8.3%, f5 0.7%
- Avversario: **Re8+** (60.0%, 5072 partite, solida)
  - Base (mossa): La torre in e8 dà scacco al re e controlla le case e4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: La torre in e8 dà scacco al re e controlla le case e4 ed e5 al centro [[f:1]][[f:2]]. Da e8 la torre controlla una colonna senza pedoni [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h7h6]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8e8]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 60% delle partite [[f:7]]. Aspettati [[l:Q:g1e2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 95% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"scacco","params":{"da":"e8","pezzo":"r"},"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","type":"effetto","uci":"f8e8"} [2] {"kind":"controlla-centro","params":{"case":"e4 e5","da":"e8","pezzo":"r"},"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","type":"effetto","uci":"f8e8"} [3] {"kind":"colonna","params":{"casa":"e8","colonna":"e","tipo":"aperta"},"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","type":"effetto","uci":"f8e8"} [4] {"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","type":"migliore","uci":"f8e8"} [6] {"a":"f8e8","b":"h7h6","distacco":"minimo","pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":59.95271867612293,"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","top":true,"type":"frequenza","uci":"f8e8"} [8] {"level":4,"percent":95.03056596332084,"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [9] {"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","type":"migliore","uci":"g1e2"}
- Avversario: **g6** (15.4%, 1302 partite, solida)
  - Base (mossa): Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]].
  - Approfondita: Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]]. L'analisi preferisce [[l:P:f8e8]], ma questa mossa è quasi allo stesso livello [[f:2]][[f:3]]. La mossa [[l:P:g7g6]] compare nel 15,4% delle partite tra giocatori da 1800 a 2199 [[f:4]]. Aspettati [[l:Q:g1e2]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 45% delle partite) e l'analisi la sceglie anche lei [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","type":"migliore","uci":"f8e8"} [3] {"a":"f8e8","b":"g7g6","distacco":"minimo","pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","secondo":false,"type":"confronto"} [4] {"level":4,"percent":15.390070921985815,"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","type":"frequenza","uci":"g7g6"} [5] {"level":4,"percent":45.015337423312886,"pos":"rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [6] {"pos":"rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","type":"migliore","uci":"g1e2"}

## Posizione 294: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 Nd7 7. h4 h6 8. Bd3

- FEN: `r2qkbnr/pp1nppp1/2p3bp/8/3P3P/3B1NN1/PPP2PP1/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.35: Bxd3 Qxd3 e6 Bf4 Qa5+ c3 Be7 O-O Ngf6 Rfe1
  - +1.53: Bh7 Bxh7 Rxh7 O-O Qc7 c4 Ngf6 Bd2 e6 Re1
  - +2.29: e6 Bxg6 fxg6 Qd3 Kf7 Bf4 Qa5+ c3 Qb5 Qc2
- Fascia: 2372 partite; vince il Bianco 51.8%, patta 8.4%, vince il Nero 39.8%
- Mosse più giocate: Bxd3 99.4%, Bh7 0.2%, Ngf6 0.2%, Bf5 0.1%, Qa5+ 0.0%
- Avversario: **Bxd3** (99.4%, 2357 partite, solida)
  - Base (mossa): Il Nero prende in d3 un alfiere con un suo alfiere, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in d3 un alfiere con un suo alfiere, e l'avversario può riprendere [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:g6h7]], che resta più indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g6d3]] compare nel 99,4% delle partite [[f:5]]. Aspettati [[l:Q:d1d3]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 99,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d3","conto":"","pezzo":"b","preso":"b","riprende":"si"},"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","type":"effetto","uci":"g6d3"} [2] {"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","type":"migliore","uci":"g6d3"} [4] {"a":"g6d3","b":"g6h7","distacco":"sensibile","pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":99.36762225969646,"pos":"r2qkbnr/pp1nppp1/2p3bp/8/3P3P/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"g6d3"} [6] {"level":4,"percent":99.61832061068702,"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"d1d3"} [7] {"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","type":"migliore","uci":"d1d3"}

## Posizione 295: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 e6 7. h4 h6 8. h5

- FEN: `rn1qkbnr/pp3pp1/2p1p1bp/7P/3P4/5NN1/PPP2PP1/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.30: Bh7 Bd3 Bxd3 Qxd3 Nf6 Bd2 Be7 O-O-O Nbd7 Ne4
  - +2.53: Bf5 Nxf5 exf5 Bd3 Bd6 Nh4 Ne7 Qf3 Nd7 Bd2
  - +4.13: Bxc2 Qxc2 Bb4+ Bd2 Bxd2+ Qxd2 Nf6 Bd3 Nbd7 O-O-O
  - +4.72: Bxh5 Nxh5 g6 Nf4 Nd7 Bc4 Ngf6 Qe2 Bg7 Nh4
- Fascia: 1861 partite; vince il Bianco 51.9%, patta 6.5%, vince il Nero 41.6%
- Mosse più giocate: Bh7 99.9%, Bf5 0.1%
- Avversario: **Bh7** (99.9%, 1859 partite, solida)
  - Base (mossa): L'alfiere era sotto il tiro del pedone in h5: in h7 si mette al sicuro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: L'alfiere era sotto il tiro del pedone in h5: in h7 si mette al sicuro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:g6f5]], la differenza è sensibile [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g6h7]] compare nel 99,9% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:f1d3]], compare nell'81,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h7","attaccante":"h5","con":"p","da":"g6","pezzo":"b"},"pos":"rn1qkbnr/pp3pp1/2p1p1bp/7P/3P4/5NN1/PPP2PP1/R1BQKB1R b KQkq -","type":"effetto","uci":"g6h7"} [2] {"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/5NN1/PPP2PP1/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkbnr/pp3pp1/2p1p1bp/7P/3P4/5NN1/PPP2PP1/R1BQKB1R b KQkq -","type":"migliore","uci":"g6h7"} [4] {"a":"g6h7","b":"g6f5","distacco":"sensibile","pos":"rn1qkbnr/pp3pp1/2p1p1bp/7P/3P4/5NN1/PPP2PP1/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":99.89253089736701,"pos":"rn1qkbnr/pp3pp1/2p1p1bp/7P/3P4/5NN1/PPP2PP1/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g6h7"} [6] {"level":4,"percent":81.21059268600253,"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/5NN1/PPP2PP1/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 296: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3 Bh5 8. Nbd2 O-O

- FEN: `r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.49: b4 Bb6 Re1 Ne7 Nf1 a5 b5 c6 bxc6 bxc6
  - +0.46: Re1 a5 Nf1 h6 Ng3 Bg6 Bb3 Bb6 Be3 Bxe3
  - +0.38: a4 a5 Re1 h6 Nf1 Bg6 Nh4 Bh7 Ng3 Kh8
  - +0.38: a3 Ne7 Re1 Ng6 d4 Bb6 a4 c6 g4 Nxg4
  - +0.30: g4 Bg6 Nh4 Nxe4 Nxg6 Nxd2 Nxf8 Nxf1 Nxh7 Kxh7
- Fascia: 775 partite; vince il Bianco 53.3%, patta 6.5%, vince il Nero 40.3%
- Mosse più giocate: Re1 67.0%, b4 9.3%, a4 8.8%, Bb3 3.7%, g4 3.5%
- La tua mossa: **b4** (regola: migliore)
  - Base (mossa): Il pedone in b4 attacca l'alfiere in c5, che vale più del pedone [[f:1]]. Lasciando b2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in b4 attacca l'alfiere in c5, che vale più del pedone [[f:1]]. Lasciando b2, la mossa apre la strada all'alfiere in c1 [[f:2]]. Ora il cavallo in c6 non ha più libera la casa a5, controllata dal pedone in b4 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:f1e1]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1800 a 2199 [[l:P:b2b4]] si vede nel 9,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:c5b6]], compare nel 100% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"p","da":"b4","perche":"vale-di-piu","pezzo":"b"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"effetto","uci":"b2b4"} [2] {"kind":"apre","params":{"pezzi":"bc1"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"effetto","uci":"b2b4"} [3] {"kind":"controlla-casa","params":{"casa":"a5","chi":"c6","da":"b4","pezzo":"n"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"effetto","uci":"b2b4"} [4] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"migliore","uci":"b2b4"} [6] {"a":"b2b4","b":"f1e1","distacco":"minimo","pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":9.290322580645162,"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2PP1N1P/PP1N1PP1/R1BQ1RK1 w - -","type":"frequenza","uci":"b2b4"} [8] {"level":4,"percent":100,"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"c5b6"} [9] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","type":"migliore","uci":"c5b6"}

## Posizione 297: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 Nc6 7. Nf3 Qb6 8. Na4 Qa5+

- FEN: `r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.53: c3 b6 Bd2 c4 b4 Nxb4 cxb4 Bxb4 Qc2 Bxd2+
  - +0.22: Nc3 Be7 a3 Qb6 Be2 O-O O-O Nxd4 Nxd4 cxd4
  - -3.14: Bd2 Qxa4 b3 Qa3 c3 cxd4 cxd4 Bb4 h4 h5
  - -3.16: Qd2 Qxa4 Be2 cxd4 Nxd4 Nxd4 Bxd4 Nc5 Qe3 Ne4
  - -3.32: b4 Qxa4 a3 Nxd4 Bxd4 cxd4 Bd3 g6 h4 h5
- Fascia: 3400 partite; vince il Bianco 51.9%, patta 5.6%, vince il Nero 42.5%
- Mosse più giocate: c3 94.5%, Nc3 5.4%, Qd2 0.1%, Bd2 0.0%
- La tua mossa: **c3** (regola: migliore)
  - Base (mossa): Il pedone in c3 si mette in mezzo e ferma lo scacco [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in c3 si mette in mezzo e ferma lo scacco [[f:1]]. Lasciando c2, la mossa dà più spazio alla donna in d1 [[f:2]]. Il pedone in c3 controlla la casa b4: se il cavallo in c6 si mette lì, può essere preso [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:a4c3]], resta poco indietro [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c2c3]] compare nel 94,5% delle partite [[f:7]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:c5d4]]: la trovi nel 79,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c5c4]] [[f:9]], che lasciando c5 apre la strada all'alfiere in f8 [[f:10]].
  - Fatti: [1] {"kind":"para-scacco","params":{"a":"c3","modo":"in-mezzo","pezzo":"p"},"pos":"r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"c6","da":"c3","pezzo":"n"},"pos":"r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R w KQkq -","type":"effetto","uci":"c2c3"} [4] {"pos":"r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/2P1BN2/PP4PP/R2QKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R w KQkq -","type":"migliore","uci":"c2c3"} [6] {"a":"c2c3","b":"a4c3","distacco":"piccolo","pos":"r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":94.47058823529412,"pos":"r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/4BN2/PPP3PP/R2QKB1R w KQkq -","top":true,"type":"frequenza","uci":"c2c3"} [8] {"level":4,"percent":79.25285581969743,"pos":"r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/2P1BN2/PP4PP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/2P1BN2/PP4PP/R2QKB1R b KQkq -","type":"migliore","uci":"c5c4"} [10] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/2P1BN2/PP4PP/R2QKB1R b KQkq -","type":"effetto","uci":"c5c4"}

## Posizione 298: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2 Re8+

- FEN: `rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.48: Ne2 h6 O-O Nd7 h3 Qc7 c4 c5 Rd1 cxd4
  - +0.34: Be3 g6 h4 Bf4 O-O-O Bxe3+ fxe3 Rxe3 h5 Qe7
  - -0.53: Kf1 h6 Be3 Nd7 Nf3 b5 b3 Qc7 h4 Rb8
  - -0.59: Be2 Qc7 Be3 f5 O-O-O Nd7 Kb1 Nf6 Bd3 g6
  - -1.39: Kd1 c5 Nf3 cxd4 Nxd4 Be5 Re1 g6 Re3 Na6
- Fascia: 5071 partite; vince il Bianco 54.3%, patta 7.3%, vince il Nero 38.4%
- Mosse più giocate: Ne2 95.0%, Be3 4.9%, Kf1 0.0%
- La tua mossa: **Ne2** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa il cavallo in e2: da lì ferma lo scacco [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in e2: da lì ferma lo scacco [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:c1e3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g1e2]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 95% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:h7h5]], compare nel 36,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","type":"effetto","uci":"g1e2"} [2] {"kind":"para-scacco","params":{"a":"e2","modo":"in-mezzo","pezzo":"n"},"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","type":"effetto","uci":"g1e2"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","type":"effetto","uci":"g1e2"} [4] {"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","type":"migliore","uci":"g1e2"} [6] {"a":"g1e2","b":"c1e3","distacco":"minimo","pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":95.03056596332084,"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [8] {"level":4,"percent":36.060100166944906,"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","top":true,"type":"frequenza","uci":"h7h5"} [9] {"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","type":"migliore","uci":"h7h5"}

## Posizione 299: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2 g6

- FEN: `rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -`
- Valutazione (dal Bianco), profondità 39, fonte `lichess-eval-archive`:
  - +0.35: Ne2 Kg7 Qd2 Re8 h4 c5 h5 g5 h6+ Kg8
  - +0.27: h4 h5 Bh6 Re8+ Ne2 Kh7 Bd2 c5 f3 cxd4
  - +0.15: Bh6 Re8+ Ne2 Nd7 Qd2 f5 O-O Nf6 Rfe1 a5
- Fascia: 1304 partite; vince il Bianco 61.4%, patta 5.6%, vince il Nero 33.0%
- Mosse più giocate: Ne2 45.0%, h4 38.9%, Bh6 8.2%, Be3 5.8%, Nf3 0.9%
- La tua mossa: **Ne2** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa il cavallo in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in e2 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:h2h4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:g1e2]] compare nel 45% delle partite [[f:6]]. Tra giocatori da 1800 a 2199 la risposta più giocata del Nero è [[l:Q:f8e8]]: la trovi nel 53% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c6c5]] [[f:8]], che sfida il pedone in d4 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e2","da":"g1","pezzo":"n"},"pos":"rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","type":"effetto","uci":"g1e2"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","type":"effetto","uci":"g1e2"} [3] {"pos":"rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","type":"migliore","uci":"g1e2"} [5] {"a":"g1e2","b":"h2h4","distacco":"minimo","pos":"rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":45.015337423312886,"pos":"rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ2PPP/R1B1K1NR w KQ -","top":true,"type":"frequenza","uci":"g1e2"} [7] {"level":4,"percent":52.97113752122241,"pos":"rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","top":true,"type":"frequenza","uci":"f8e8"} [8] {"pos":"rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","type":"migliore","uci":"c6c5"} [9] {"kind":"sfida-centro","params":{"casa":"d4","da":"c5"},"pos":"rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","type":"effetto","uci":"c6c5"}

## Posizione 300: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 Nd7 7. h4 h6 8. Bd3 Bxd3

- FEN: `r2qkbnr/pp1nppp1/2p4p/8/3P3P/3b1NN1/PPP2PP1/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-eval-archive`:
  - +0.19: Qxd3 Qc7 O-O e6 c4 Ngf6 Ne4 Be7 g3 Nxe4
  - -0.37: cxd3 e6 Bd2 Ngf6 Ne4 Be7 O-O O-O Qe2 a5
  - -3.78: Bxh6 Bxc2 Qxc2 Rxh6 O-O-O e6 Kb1 Ngf6 Rd3 Be7
- Fascia: 2358 partite; vince il Bianco 51.6%, patta 8.4%, vince il Nero 39.9%
- Mosse più giocate: Qxd3 99.6%, cxd3 0.3%, Qd2 0.0%
- La tua mossa: **Qxd3** (regola: migliore)
  - Base (mossa): Il Bianco prende in d3 un alfiere con la donna e il materiale dei due colori torna uguale: da lì la donna controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in d3 un alfiere con la donna e il materiale dei due colori torna uguale: da lì la donna controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:c2d3]], che resta più indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d1d3]] compare nel 99,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:e7e6]], che compare nel 48% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d8c7]] [[f:8]], che controlla la casa e5 al centro [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d3","conto":"uguale","pezzo":"q","preso":"b","riprende":"no"},"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","type":"effetto","uci":"d1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"q"},"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","type":"effetto","uci":"d1d3"} [3] {"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","type":"migliore","uci":"d1d3"} [5] {"a":"d1d3","b":"c2d3","distacco":"sensibile","pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":4,"percent":99.61832061068702,"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"d1d3"} [7] {"level":4,"percent":47.95961295750947,"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","type":"migliore","uci":"d8c7"} [9] {"kind":"controlla-centro","params":{"case":"e5","da":"c7","pezzo":"q"},"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","type":"effetto","uci":"d8c7"}

## Posizione 301: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 e6 7. h4 h6 8. h5 Bh7

- FEN: `rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/5NN1/PPP2PP1/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.26: Bd3 Bxd3 Qxd3 Nf6 Ne4 Nbd7 Bd2 Be7 O-O-O O-O
  - 0.00: Bf4 Bd6 Bxd6 Qxd6 Bd3 Bxd3 Qxd3 Nf6 O-O-O Nbd7
  - 0.00: Be3 Qa5+ Qd2 Qxd2+ Kxd2 Nd7 Bd3 Bxd3 Kxd3 c5
  - 0.00: c3 Nf6 Bd3 Bxd3 Qxd3 Bd6 Ne4 Nxe4 Qxe4 Nd7
  - -0.13: a3 Qa5+ c3 Nd7 Bf4 Ngf6 Be2 Nd5 Bd2 Qc7
- Fascia: 3172 partite; vince il Bianco 51.1%, patta 6.6%, vince il Nero 42.4%
- Mosse più giocate: Bd3 81.2%, Bc4 5.2%, c3 3.9%, Ne5 3.5%, Bf4 3.2%
- La tua mossa: **Bd3** (regola: migliore)
  - Base (mossa): L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in d3 e tiene d'occhio la casa e4 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:c1f4]], resta poco indietro [[f:5]][[f:6]]. [[l:P:f1d3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'81,2% delle partite [[f:7]]. Aspettati [[l:Q:h7d3]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nell'87,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/5NN1/PPP2PP1/R1BQKB1R w KQkq -","type":"migliore","uci":"f1d3"} [6] {"a":"f1d3","b":"c1f4","distacco":"piccolo","pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/5NN1/PPP2PP1/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":81.21059268600253,"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/5NN1/PPP2PP1/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"level":4,"percent":87.30590062111801,"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"h7d3"} [9] {"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","type":"migliore","uci":"h7d3"}

## Posizione 302: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3 Bh5 8. Nbd2 O-O 9. b4

- FEN: `r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 26, fonte `lichess-cloud-eval`:
  - +0.39: Bb6 a4 a5 b5 Ne7 g4 Nxg4 hxg4 Bxg4 Kh1
  - +0.93: Bxf3 Qxf3 Bb6 a4 a6 Bb3 Ba7 Nc4 Nd7 a5
  - +2.50: Nxb4 cxb4 Bxb4 Rb1 a5 a3 Bxd2 Bxd2 c6 Ba2
  - +3.07: Bxb4 cxb4 a6 a3 b5 Ba2 a5 Qc2 Qd7 bxa5
  - +3.16: d5 exd5 Nxd5 bxc5 Nxc3 Qe1 Re8 Ne4 Nd5 Qd1
- Fascia: 72 partite; vince il Bianco 48.6%, patta 5.6%, vince il Nero 45.8%
- Mosse più giocate: Bb6 100.0%
- Avversario: **Bb6** (100.0%, 72 partite, solida)
  - Base (mossa): L'alfiere era sotto il tiro del pedone in b4: in b6 si mette al sicuro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: L'alfiere era sotto il tiro del pedone in b4: in b6 si mette al sicuro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:h5f3]], la differenza è sensibile [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c5b6]] compare nel 100% delle partite [[f:5]]. Aspettati [[l:Q:a2a4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 53,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b6","attaccante":"b4","con":"p","da":"c5","pezzo":"b"},"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","type":"effetto","uci":"c5b6"} [2] {"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","type":"migliore","uci":"c5b6"} [4] {"a":"c5b6","b":"h5f3","distacco":"sensibile","pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":100,"pos":"r2q1rk1/ppp2ppp/2np1n2/2b1p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"c5b6"} [6] {"level":4,"percent":53.84615384615385,"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"a2a4"} [7] {"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -","type":"migliore","uci":"a2a4"}

## Posizione 303: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Be3 Nc6 7. Nf3 Qb6 8. Na4 Qa5+ 9. c3

- FEN: `r1b1kb1r/pp1n1ppp/2n1p3/q1ppP3/N2P1P2/2P1BN2/PP4PP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.89: c4 b4 Qd8 Be2 Ne7 Bf2 h5 Nh4 g6 O-O
  - +0.94: cxd4 b4 Qd8 Nxd4 Nxd4 Bxd4 Be7 Bd3 b6 Qh5
  - +0.95: b6 Bd2 c4 b4 Nxb4 cxb4 Bxb4 Qc2 Bxd2+ Nxd2
  - +0.95: Nxd4 Nxd4 cxd4 b4 Qd8 Bxd4 b6 Bd3 Nb8 Nb2
  - +1.65: f6 exf6 Nxf6 Nxc5 Ng4 Bg1 Bxc5 dxc5 O-O Qd2
- Fascia: 3239 partite; vince il Bianco 52.4%, patta 5.5%, vince il Nero 42.1%
- Mosse più giocate: cxd4 79.3%, c4 8.2%, b5 7.3%, b6 3.3%, Be7 0.9%
- Fine della linea: copertura

## Posizione 304: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2 Re8+ 9. Ne2

- FEN: `rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.13: h5 O-O h4 h3 Nd7 Bd2 Nf8 Rae1 g6 c4
  - +0.23: h6 O-O Nd7 Ng3 Nb6 Bd2 Be6 b3 Nd5 Rae1
  - +0.40: Kh8 O-O Nd7 Bd2 Nf8 Rae1 Qc7 h3 Ng6 c4
- Fascia: 5990 partite; vince il Bianco 54.5%, patta 7.6%, vince il Nero 37.9%
- Mosse più giocate: h5 36.1%, h6 29.6%, g6 28.0%, f5 2.0%, Bg4 1.7%
- Avversario: **h5** (36.1%, 2160 partite, solida)
  - Base (mossa): Il pedone era sotto il tiro dell'alfiere in d3: in h5 si mette al sicuro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il pedone era sotto il tiro dell'alfiere in d3: in h5 si mette al sicuro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h7h6]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:h7h5]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 36,1% delle partite [[f:5]]. Aspettati [[l:Q:e1g1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 45,7% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h5","attaccante":"d3","con":"b","da":"h7","pezzo":"p"},"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","type":"effetto","uci":"h7h5"} [2] {"pos":"rnbqr1k1/pp3pp1/2pb1p2/7p/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","type":"migliore","uci":"h7h5"} [4] {"a":"h7h5","b":"h7h6","distacco":"minimo","pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":36.060100166944906,"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","top":true,"type":"frequenza","uci":"h7h5"} [6] {"level":4,"percent":45.72317262830482,"pos":"rnbqr1k1/pp3pp1/2pb1p2/7p/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rnbqr1k1/pp3pp1/2pb1p2/7p/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","type":"migliore","uci":"e1g1"}
- Avversario: **h6** (29.6%, 1772 partite, solida)
  - Base (mossa): Il pedone era sotto il tiro dell'alfiere in d3: in h6 si mette al sicuro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il pedone era sotto il tiro dell'alfiere in d3: in h6 si mette al sicuro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi preferisce [[l:P:h7h5]], ma questa mossa è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 la mossa [[l:P:h7h6]] si gioca nel 29,6% dei casi [[f:5]]. Aspettati [[l:Q:e1g1]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 53,3% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"h6","attaccante":"d3","con":"b","da":"h7","pezzo":"p"},"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","type":"effetto","uci":"h7h6"} [2] {"pos":"rnbqr1k1/pp3pp1/2pb1p1p/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","type":"migliore","uci":"h7h5"} [4] {"a":"h7h5","b":"h7h6","distacco":"minimo","pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":29.582637729549248,"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","type":"frequenza","uci":"h7h6"} [6] {"level":4,"percent":53.333333333333336,"pos":"rnbqr1k1/pp3pp1/2pb1p1p/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [7] {"pos":"rnbqr1k1/pp3pp1/2pb1p1p/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","type":"migliore","uci":"e1g1"}
- Avversario: **g6** (28.0%, 1680 partite, errore-utile: vantaggio)
  - Base (errore-avversario): La mossa [[l:P:g7g6]] è un errore [[f:1]]. La risposta migliore è [[l:Q:h2h4]] [[f:2]]. Dopo [[l:P:g7g6]] il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: La mossa [[l:P:g7g6]] è un errore [[f:1]]. La risposta migliore è [[l:Q:h2h4]] [[f:2]]. Dopo [[l:P:g7g6]] il vantaggio è del Bianco, ma è leggero [[f:3]]. La mossa [[l:P:g7g6]] compare nel 28% delle partite tra giocatori da 1800 a 2199 [[f:4]].
  - Fatti: [1] {"minCp":54,"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","type":"perdita","uci":"g7g6"} [2] {"pos":"rnbqr1k1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","type":"migliore","uci":"h2h4"} [3] {"pos":"rnbqr1k1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"level":4,"percent":28.046744574290482,"pos":"rnbqr1k1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -","type":"frequenza","uci":"g7g6"}

## Posizione 305: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2 g6 9. Ne2

- FEN: `rnbq1rk1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ1NPPP/R1B1K2R b KQ -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.35: c5 Bh6 Re8 O-O-O Qc7 dxc5 Bxc5 Qa4 Nd7 f3
  - +0.48: Kg7 Be3 Re8 Qd2 Nd7 O-O f5 h3 Nf6 Rfe1
  - +0.48: Be6 h4 Nd7 h5 f5 hxg6 fxg6 Bh6 Re8 g4
  - +0.50: f5 h4 Be6 h5 Nd7 hxg6 fxg6 Bh6 Re8 g4
  - +0.50: Kh8 O-O f5 Re1 Nd7 g3 Re8 Bd2 Nf6 Nf4
- Fascia: 589 partite; vince il Bianco 58.6%, patta 6.3%, vince il Nero 35.1%
- Mosse più giocate: Re8 53.0%, Qc7 12.7%, Bg4 8.7%, Nd7 8.5%, f5 5.9%
- Fine della linea: copertura

## Posizione 306: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 Nd7 7. h4 h6 8. Bd3 Bxd3 9. Qxd3

- FEN: `r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.12: Qc7 O-O Ngf6 Ne4 e6 c4 Nxe4 Qxe4 Nf6 Qe2
  - +0.12: e6 Bf4 Ngf6 O-O Be7 c4 O-O Rfe1 Qb6 b3
  - +0.17: Ngf6 Bf4 Qa5+ c3 e6 O-O Be7 a4 O-O Rfe1
  - +0.36: Qb6 Bf4 Ngf6 O-O-O e6 Ne5 Bd6 Rhe1 O-O-O Qf3
  - +0.48: Qa5+ Bd2 Qc7 O-O-O e6 Rhe1 Ngf6 Ne5 Be7 f4
- Fascia: 2377 partite; vince il Bianco 51.6%, patta 8.4%, vince il Nero 40.0%
- Mosse più giocate: e6 48.0%, Ngf6 46.2%, Qc7 5.3%, Qa5+ 0.3%, Qb6 0.2%
- Avversario: **e6** (48.0%, 1140 partite, solida)
  - Base (mossa): Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Da e6 il pedone controlla la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Il pedone in e6 controlla la casa f5: se il cavallo in g3 si mette lì, può essere preso [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:d8c7]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e7e6]] compare nel 48% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:c1f4]], compare nel 46,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"kind":"controlla-casa","params":{"casa":"f5","chi":"g3","da":"e6","pezzo":"n"},"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","type":"effetto","uci":"e7e6"} [4] {"pos":"r2qkbnr/pp1n1pp1/2p1p2p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","type":"migliore","uci":"d8c7"} [6] {"a":"d8c7","b":"e7e6","distacco":"minimo","pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":47.95961295750947,"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [8] {"level":4,"percent":46.46053702196908,"pos":"r2qkbnr/pp1n1pp1/2p1p2p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [9] {"pos":"r2qkbnr/pp1n1pp1/2p1p2p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","type":"migliore","uci":"c1f4"}
- Avversario: **Ngf6** (46.2%, 1097 partite, solida)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:d8c7]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1800 a 2199 [[l:P:g8f6]] si vede nel 46,2% delle partite [[f:6]]. Aspettati [[l:Q:c1f4]]: è la risposta più giocata del Bianco tra giocatori da 1800 a 2199 (nel 30,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"r2qkb1r/pp1nppp1/2p2n1p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","type":"migliore","uci":"d8c7"} [5] {"a":"d8c7","b":"g8f6","distacco":"minimo","pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":4,"percent":46.15061001262095,"pos":"r2qkbnr/pp1nppp1/2p4p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","type":"frequenza","uci":"g8f6"} [7] {"level":4,"percent":30.893000804505228,"pos":"r2qkb1r/pp1nppp1/2p2n1p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"pos":"r2qkb1r/pp1nppp1/2p2n1p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","type":"migliore","uci":"c1f4"}

## Posizione 307: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 e6 7. h4 h6 8. h5 Bh7 9. Bd3

- FEN: `rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/3B1NN1/PPP2PP1/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +0.14: Bxd3 Qxd3 Nf6 Ne4 Nbd7 Bd2 Be7 O-O-O O-O Kb1
  - +0.27: Bb4+ c3 Bxd3 Qxd3 Be7 Ne4 Nd7 Bf4 Ngf6 Nd6+
  - +0.42: Nf6 Bxh7 Nxh7 Qe2 Nf6 Bd2 Qb6 Ne4 Nxe4 Qxe4
  - +1.06: Bd6 Bxh7 Rxh7 Ne4 Nf6 Nxd6+ Qxd6 Qe2 Qd5 c4
  - +1.14: Qc7 Bxh7 Rxh7 O-O Nd7 Re1 O-O-O c4 Ngf6 Qa4
- Fascia: 2576 partite; vince il Bianco 52.1%, patta 6.6%, vince il Nero 41.3%
- Mosse più giocate: Bxd3 87.3%, Nf6 10.7%, Bd6 0.7%, f5 0.5%, Nd7 0.3%
- Avversario: **Bxd3** (87.3%, 2249 partite, solida)
  - Base (mossa): Il Nero prende in d3 un alfiere con un suo alfiere, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Il Nero prende in d3 un alfiere con un suo alfiere, e l'avversario può riprendere [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8b4]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:h7d3]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nell'87,3% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1800 a 2199, [[l:Q:d1d3]], compare nel 99,9% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d3","conto":"","pezzo":"b","preso":"b","riprende":"si"},"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","type":"effetto","uci":"h7d3"} [2] {"pos":"rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","type":"migliore","uci":"h7d3"} [4] {"a":"h7d3","b":"f8b4","distacco":"minimo","pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":87.30590062111801,"pos":"rn1qkbnr/pp3ppb/2p1p2p/7P/3P4/3B1NN1/PPP2PP1/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"h7d3"} [6] {"level":4,"percent":99.86660738105824,"pos":"rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"d1d3"} [7] {"pos":"rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","type":"migliore","uci":"d1d3"}

## Posizione 308: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3 Bh5 8. Nbd2 O-O 9. b4 Bb6

- FEN: `r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -`
- Valutazione (dal Bianco), profondità 24, fonte `lichess-cloud-eval`:
  - +0.38: a4 a5 g4 Bg6 b5 Nb8 Ba2 Nbd7 Nc4 Ba7
  - +0.30: Re1 Re8 Bb3 a5 b5 Nb8 a4 Nbd7 Nc4 Ba7
  - +0.26: g4 Bg6 a4 a6 a5 Ba7 Re1 d5 Bb3 Qd7
  - +0.24: Bb3 d5 g4 Bg6 a4 a6 Qe2 Re8 Kg2 h6
  - +0.08: Qc2 a5 b5 Ne7 a4 Ng6 Nh2 Nf4 Ndf3 Ne6
- Fascia: 117 partite; vince il Bianco 51.3%, patta 6.0%, vince il Nero 42.7%
- Mosse più giocate: a4 53.8%, Re1 17.9%, Qb3 6.0%, Bb3 5.1%, Qc2 4.3%
- La tua mossa: **a4** (regola: migliore)
  - Base (mossa): Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:1]].
  - Approfondita: Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:f1e1]], che però è quasi allo stesso livello [[f:2]][[f:3]]. [[l:P:a2a4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 53,8% delle partite [[f:4]]. Aspettati soprattutto [[l:Q:a7a6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 52,4% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:a7a5]] [[f:6]].
  - Fatti: [1] {"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/PPB1P3/2PP1N1P/3N1PP1/R1BQ1RK1 b - -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -","type":"migliore","uci":"a2a4"} [3] {"a":"a2a4","b":"f1e1","distacco":"minimo","pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":53.84615384615385,"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/1PB1P3/2PP1N1P/P2N1PP1/R1BQ1RK1 w - -","top":true,"type":"frequenza","uci":"a2a4"} [5] {"level":4,"percent":52.38095238095239,"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/PPB1P3/2PP1N1P/3N1PP1/R1BQ1RK1 b - -","top":true,"type":"frequenza","uci":"a7a6"} [6] {"pos":"r2q1rk1/ppp2ppp/1bnp1n2/4p2b/PPB1P3/2PP1N1P/3N1PP1/R1BQ1RK1 b - -","type":"migliore","uci":"a7a5"}

## Posizione 309: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2 Re8+ 9. Ne2 h5

- FEN: `rnbqr1k1/pp3pp1/2pb1p2/7p/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.26: O-O h4 h3 Nd7 Be3 Nf8 c4 Bd7 Nc3 Rc8
  - +0.20: h3 Nd7 O-O Nf8 Be3 Be6 Rad1 Qd7 Nf4 Rad8
  - +0.16: Bh7+ Kh8 Bd3 c5 O-O Nc6 Be3 Qe7 a3 cxd4
  - +0.16: Bd2 c5 O-O Nc6 Rae1 cxd4 Nxd4 Nxd4 Rxe8+ Qxe8
  - +0.14: Be3 Nd7 O-O Nf8 h3 Bd7 c4 Rc8 Nc3 Bb8
- Fascia: 2572 partite; vince il Bianco 51.7%, patta 8.0%, vince il Nero 40.3%
- Mosse più giocate: O-O 45.7%, Be3 42.8%, Bd2 5.2%, h3 3.8%, h4 1.9%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 45,7% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:h5h4]], compare nel 47,5% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqr1k1/pp3pp1/2pb1p2/7p/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbqr1k1/pp3pp1/2pb1p2/7p/3P4/2PB4/PPQ1NPPP/R1B2RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqr1k1/pp3pp1/2pb1p2/7p/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"h2h3","distacco":"minimo","pos":"rnbqr1k1/pp3pp1/2pb1p2/7p/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":45.72317262830482,"pos":"rnbqr1k1/pp3pp1/2pb1p2/7p/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":47.470489038785836,"pos":"rnbqr1k1/pp3pp1/2pb1p2/7p/3P4/2PB4/PPQ1NPPP/R1B2RK1 b - -","top":true,"type":"frequenza","uci":"h5h4"} [7] {"pos":"rnbqr1k1/pp3pp1/2pb1p2/7p/3P4/2PB4/PPQ1NPPP/R1B2RK1 b - -","type":"migliore","uci":"h5h4"}

## Posizione 310: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2 Re8+ 9. Ne2 h6

- FEN: `rnbqr1k1/pp3pp1/2pb1p1p/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.32: O-O Nd7 Ng3 Nb6 Bd2 Be6 b3 a5 a4 Nd5
  - +0.32: h3 c5 O-O Nc6 dxc5 Bxc5 Rd1 Qc7 Bf4 Ne5
  - +0.23: Be3 Qc7 h3 c5 O-O c4 Bh7+ Kh8 b3 b6
  - +0.10: a3 Nd7 O-O Nf8 Bd2 Qc7 Ng3 Bg4 Rfe1 Rad8
  - +0.10: a4 Qc7 h3 c5 dxc5 Bxc5 O-O Nc6 Bf4 Bd6
- Fascia: 2310 partite; vince il Bianco 51.8%, patta 7.9%, vince il Nero 40.3%
- Mosse più giocate: O-O 53.3%, Be3 35.3%, Bd2 5.6%, h4 3.0%, h3 2.3%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:h2h3]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:e1g1]] compare nel 53,3% delle partite [[f:5]]. Aspettati [[l:Q:b8d7]]: è la risposta più giocata del Nero tra giocatori da 1800 a 2199 (nel 56,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"rnbqr1k1/pp3pp1/2pb1p1p/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","type":"effetto","uci":"e1g1"} [2] {"pos":"rnbqr1k1/pp3pp1/2pb1p1p/8/3P4/2PB4/PPQ1NPPP/R1B2RK1 b - -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqr1k1/pp3pp1/2pb1p1p/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"h2h3","distacco":"minimo","pos":"rnbqr1k1/pp3pp1/2pb1p1p/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","secondo":true,"type":"confronto"} [5] {"level":4,"percent":53.333333333333336,"pos":"rnbqr1k1/pp3pp1/2pb1p1p/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":4,"percent":56.899350649350644,"pos":"rnbqr1k1/pp3pp1/2pb1p1p/8/3P4/2PB4/PPQ1NPPP/R1B2RK1 b - -","top":true,"type":"frequenza","uci":"b8d7"} [7] {"pos":"rnbqr1k1/pp3pp1/2pb1p1p/8/3P4/2PB4/PPQ1NPPP/R1B2RK1 b - -","type":"migliore","uci":"b8d7"}

## Posizione 311: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2 Re8+ 9. Ne2 g6

- FEN: `rnbqr1k1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.67: h4 Be6 h5 f5 Be3 Nd7 hxg6 fxg6 g4 f4
  - +0.25: O-O Nd7 Re1 f5 Bd2 Nf8 Rad1 Ne6 Qc1 Bd7
  - +0.21: Be3 Nd7 h4 f5 h5 Rxe3 fxe3 Nf6 hxg6 hxg6
  - +0.13: Bh6 Nd7 Qd2 f5 O-O Nf6 Rfe1 a5 h3 Nh5
  - +0.11: h3 f5 Be3 Nd7 O-O Nf6 Bg5 Be7 Bh6 Nh5
- Fascia: 1991 partite; vince il Bianco 60.9%, patta 6.2%, vince il Nero 32.9%
- Mosse più giocate: h4 47.0%, Be3 21.7%, O-O 21.7%, Bd2 4.3%, Bh6 4.2%
- La tua mossa: **h4** (regola: punizione)
  - Base (mossa): Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]].
  - Approfondita: Dopo questa mossa il Bianco ha un leggero vantaggio [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:e1g1]], resta poco indietro [[f:2]][[f:3]]. [[l:P:h2h4]] è la scelta più giocata tra giocatori da 1800 a 2199 in questa posizione, nel 47% delle partite [[f:4]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:c8g4]], che compare nel 39,5% delle partite [[f:5]]. Per l'analisi la risposta è [[l:Q:c8e6]] [[f:6]], che porta in gioco l'alfiere [[f:7]].
  - Fatti: [1] {"pos":"rnbqr1k1/pp3p1p/2pb1pp1/8/3P3P/2PB4/PPQ1NPP1/R1B1K2R b KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [2] {"pos":"rnbqr1k1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","type":"migliore","uci":"h2h4"} [3] {"a":"h2h4","b":"e1g1","distacco":"piccolo","pos":"rnbqr1k1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","secondo":true,"type":"confronto"} [4] {"level":4,"percent":47.011551983927674,"pos":"rnbqr1k1/pp3p1p/2pb1pp1/8/3P4/2PB4/PPQ1NPPP/R1B1K2R w KQ -","top":true,"type":"frequenza","uci":"h2h4"} [5] {"level":4,"percent":39.549839228295816,"pos":"rnbqr1k1/pp3p1p/2pb1pp1/8/3P3P/2PB4/PPQ1NPP1/R1B1K2R b KQ -","top":true,"type":"frequenza","uci":"c8g4"} [6] {"pos":"rnbqr1k1/pp3p1p/2pb1pp1/8/3P3P/2PB4/PPQ1NPP1/R1B1K2R b KQ -","type":"migliore","uci":"c8e6"} [7] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"rnbqr1k1/pp3p1p/2pb1pp1/8/3P3P/2PB4/PPQ1NPP1/R1B1K2R b KQ -","type":"effetto","uci":"c8e6"}

## Posizione 312: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 Nd7 7. h4 h6 8. Bd3 Bxd3 9. Qxd3 e6

- FEN: `r2qkbnr/pp1n1pp1/2p1p2p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.21: Bf4 Be7 O-O Ngf6 c4 O-O Rad1 b5 b3 bxc4
  - +0.13: O-O Qc7 Bd2 Ngf6 Rfe1 Be7 c4 O-O Rad1 Rfe8
  - +0.11: Qe2 Ngf6 O-O Be7 Bf4 O-O c4 c5 Rad1 cxd4
  - 0.00: b3 Ngf6 O-O Be7 c4 O-O Bf4 Ng4 h5 Re8
  - 0.00: Bd2 Ngf6 Ne4 Be7 Nxf6+ Nxf6 O-O-O O-O Ne5 c5
- Fascia: 1229 partite; vince il Bianco 50.1%, patta 8.5%, vince il Nero 41.3%
- Mosse più giocate: Bf4 46.5%, Bd2 21.8%, O-O 14.6%, c3 6.2%, Be3 5.0%
- La tua mossa: **Bf4** (regola: migliore)
  - Base (mossa): L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e1g1]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c1f4]] compare nel 46,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori da 1800 a 2199: compare nel 63,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d8a5]] [[f:9]], che dà scacco al re [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r2qkbnr/pp1n1pp1/2p1p2p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"r2qkbnr/pp1n1pp1/2p1p2p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r2qkbnr/pp1n1pp1/2p1p2p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"pos":"r2qkbnr/pp1n1pp1/2p1p2p/8/3P1B1P/3Q1NN1/PPP2PP1/R3K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r2qkbnr/pp1n1pp1/2p1p2p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","type":"migliore","uci":"c1f4"} [6] {"a":"c1f4","b":"e1g1","distacco":"minimo","pos":"r2qkbnr/pp1n1pp1/2p1p2p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":46.46053702196908,"pos":"r2qkbnr/pp1n1pp1/2p1p2p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"level":4,"percent":63.519999999999996,"pos":"r2qkbnr/pp1n1pp1/2p1p2p/8/3P1B1P/3Q1NN1/PPP2PP1/R3K2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"r2qkbnr/pp1n1pp1/2p1p2p/8/3P1B1P/3Q1NN1/PPP2PP1/R3K2R b KQkq -","type":"migliore","uci":"d8a5"} [10] {"kind":"scacco","params":{"da":"a5","pezzo":"q"},"pos":"r2qkbnr/pp1n1pp1/2p1p2p/8/3P1B1P/3Q1NN1/PPP2PP1/R3K2R b KQkq -","type":"effetto","uci":"d8a5"}

## Posizione 313: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 Nd7 7. h4 h6 8. Bd3 Bxd3 9. Qxd3 Ngf6

- FEN: `r2qkb1r/pp1nppp1/2p2n1p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.34: Bf4 e6 O-O Be7 c4 O-O Rfe1 Re8 Rad1 Qb6
  - +0.27: Bd2 e6 O-O-O Be7 Ne4 O-O Rhg1 Nxe4 Qxe4 Nf6
  - +0.26: O-O Qc7 Re1 e6 Ne5 Be7 Qf3 O-O Bf4 Nd5
  - +0.22: Qe2 e6 Bf4 Qa5+ c3 Be7 O-O O-O a4 Qa6
  - +0.17: a3 e6 Bf4 Be7 O-O O-O Rfe1 Re8 c4 b5
- Fascia: 1243 partite; vince il Bianco 52.7%, patta 8.7%, vince il Nero 38.6%
- Mosse più giocate: Bf4 30.9%, Bd2 29.8%, O-O 18.4%, c3 6.6%, Be3 6.2%
- La tua mossa: **Bf4** (regola: migliore)
  - Base (mossa): L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in f4 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte della donna non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c1d2]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:c1f4]] compare nel 30,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199 è [[l:Q:e7e6]], che compare nel 78,6% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d8a5]] [[f:9]], che dà scacco al re [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r2qkb1r/pp1nppp1/2p2n1p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"r2qkb1r/pp1nppp1/2p2n1p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r2qkb1r/pp1nppp1/2p2n1p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"pos":"r2qkb1r/pp1nppp1/2p2n1p/8/3P1B1P/3Q1NN1/PPP2PP1/R3K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r2qkb1r/pp1nppp1/2p2n1p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","type":"migliore","uci":"c1f4"} [6] {"a":"c1f4","b":"c1d2","distacco":"minimo","pos":"r2qkb1r/pp1nppp1/2p2n1p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":30.893000804505228,"pos":"r2qkb1r/pp1nppp1/2p2n1p/8/3P3P/3Q1NN1/PPP2PP1/R1B1K2R w KQkq -","top":true,"type":"frequenza","uci":"c1f4"} [8] {"level":4,"percent":78.58823529411765,"pos":"r2qkb1r/pp1nppp1/2p2n1p/8/3P1B1P/3Q1NN1/PPP2PP1/R3K2R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"r2qkb1r/pp1nppp1/2p2n1p/8/3P1B1P/3Q1NN1/PPP2PP1/R3K2R b KQkq -","type":"migliore","uci":"d8a5"} [10] {"kind":"scacco","params":{"da":"a5","pezzo":"q"},"pos":"r2qkb1r/pp1nppp1/2p2n1p/8/3P1B1P/3Q1NN1/PPP2PP1/R3K2R b KQkq -","type":"effetto","uci":"d8a5"}

## Posizione 314: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 e6 7. h4 h6 8. h5 Bh7 9. Bd3 Bxd3

- FEN: `rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3b1NN1/PPP2PP1/R1BQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - +0.28: Qxd3 Nf6 Bd2 Be7 O-O-O Nbd7 Ne4 O-O Nxf6+ Nxf6
  - -0.66: cxd3 Nd7 Bf4 Ngf6 Ne4 Qa5+ Bd2 Qb6 Qb3 Be7
  - -4.13: Bxh6 Bxc2 Qxc2 Nxh6 O-O-O Nd7 Kb1 Be7 Rd3 Nf6
  - -4.41: Ne5 Ba6 Bf4 Nd7 c3 Ngf6 Qf3 Qa5 Nxd7 Kxd7
  - -4.55: Bg5 hxg5 Qxd3 Qa5+ c3 Nd7 b4 Qd8 O-O-O Be7
- Fascia: 2249 partite; vince il Bianco 51.5%, patta 6.8%, vince il Nero 41.7%
- Mosse più giocate: Qxd3 99.9%, Qd2 0.1%, cxd3 0.0%
- La tua mossa: **Qxd3** (regola: migliore)
  - Base (mossa): Il Bianco prende in d3 un alfiere con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende in d3 un alfiere con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in d4, che la donna in d8 attacca [[f:1]][[f:2]]. Da d3 la donna controlla la casa e4 al centro [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c2d3]], la differenza è sensibile [[f:5]][[f:6]]. Nelle partite tra giocatori da 1800 a 2199 è la mossa più giocata qui: [[l:P:d1d3]] compare nel 99,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1800 a 2199, [[l:Q:g8f6]], compare nel 65,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d3","conto":"uguale","pezzo":"q","preso":"b","riprende":"no"},"pos":"rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","type":"effetto","uci":"d1d3"} [2] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"q","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","type":"effetto","uci":"d1d3"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"q"},"pos":"rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","type":"effetto","uci":"d1d3"} [4] {"pos":"rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","type":"migliore","uci":"d1d3"} [6] {"a":"d1d3","b":"c2d3","distacco":"sensibile","pos":"rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":4,"percent":99.86660738105824,"pos":"rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3b1NN1/PPP2PP1/R1BQK2R w KQkq -","top":true,"type":"frequenza","uci":"d1d3"} [8] {"level":4,"percent":65.76354679802957,"pos":"rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 315: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O Bg4 7. h3 Bh5 8. Nbd2 O-O 9. b4 Bb6 10. a4

- FEN: `r2q1rk1/ppp2ppp/1bnp1n2/4p2b/PPB1P3/2PP1N1P/3N1PP1/R1BQ1RK1 b - -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.52: a5 g4 Bg6 b5 Ne7 Bb3 Bc5 Nc4 c6 Re1
  - +0.57: a6 Re1 Qd7 Bb3 a5 b5 Nd8 Nc4 Bc5 Ne3
  - +0.94: Bxf3 Qxf3 a6 a5 Ba7 Rd1 Nd7 Bb3 Qf6 Qxf6
  - +1.89: d5 exd5 Nxd5 Qb3 Nf4 a5 a6 axb6 cxb6 b5
  - +2.98: Nxb4 cxb4 a5 b5 c6 bxc6 bxc6 Qc2 d5 Ba2
- Fascia: 63 partite; vince il Bianco 52.4%, patta 7.9%, vince il Nero 39.7%
- Mosse più giocate: a6 52.4%, a5 47.6%
- Fine della linea: copertura

## Posizione 316: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2 Re8+ 9. Ne2 h5 10. O-O

- FEN: `rnbqr1k1/pp3pp1/2pb1p2/7p/3P4/2PB4/PPQ1NPPP/R1B2RK1 b - -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.25: h4 h3 Nd7 Bd2 Nf8 Rae1 g6 c4 Be6 b3
  - +0.40: Nd7 Ng3 Nf8 Nxh5 g6 Ng3 f5 Bd2 Ne6 Rfe1
  - +0.46: Bc7 Nf4 h4 Bc4 Bxf4 Bxf4 Be6 Bxe6 Rxe6 c4
  - +0.49: a5 Be3 h4 h3 Nd7 c4 Nf8 Rad1 Bb8 Rfe1
  - +0.59: f5 Re1 g6 g3 Nd7 h4 Nf8 Bg5 Be7 Be3
- Fascia: 1186 partite; vince il Bianco 55.2%, patta 8.8%, vince il Nero 36.0%
- Mosse più giocate: h4 47.5%, Nd7 35.3%, Qc7 9.4%, Bg4 4.0%, Be6 2.4%
- Fine della linea: copertura

## Posizione 317: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2 Re8+ 9. Ne2 h6 10. O-O

- FEN: `rnbqr1k1/pp3pp1/2pb1p1p/8/3P4/2PB4/PPQ1NPPP/R1B2RK1 b - -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-cloud-eval`:
  - +0.28: Nd7 Be3 Nf8 h3 Be6 Rad1 Qd7 Nf4 Bxf4 Bxf4
  - +0.31: c5 dxc5 Bxc5 Rd1 Qb6 Nf4 Bg4 Rf1 a5 h3
  - +0.39: Qc7 h3 Nd7 b3 c5 Be3 a6 Bh7+ Kh8 Be4
  - +0.42: a5 Bd2 Nd7 Rfe1 Nf8 Ng3 Be6 Nf5 a4 c4
  - +0.46: Bg4 h3 Bxe2 Bxe2 Nd7 Bf3 Nf8 g3 Qd7 Bg4
- Fascia: 1232 partite; vince il Bianco 53.6%, patta 8.5%, vince il Nero 37.9%
- Mosse più giocate: Nd7 56.9%, Bg4 16.3%, Qc7 15.7%, Be6 7.1%, c5 1.1%
- Fine della linea: copertura

## Posizione 318: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2 Re8+ 9. Ne2 g6 10. h4

- FEN: `rnbqr1k1/pp3p1p/2pb1pp1/8/3P3P/2PB4/PPQ1NPP1/R1B1K2R b KQ -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.73: Be6 h5 f5 Be3 Qf6 O-O-O Nd7 Nf4 Bxf4 Bxf4
  - +0.75: f5 h5 Be6 Be3 Qf6 O-O-O Nd7 Nf4 Bxf4 Bxf4
  - +0.77: Nd7 h5 Nf8 Bh6 Be6 O-O-O b5 hxg6 fxg6 Bxf8
  - +0.82: Qe7 h5 f5 Bd2 Be6 O-O-O Nd7 Kb1 b5 Nf4
  - +1.00: Na6 h5 g5 h6 Bg4 f3 Be6 Bd2 Kh8 O-O-O
- Fascia: 1244 partite; vince il Bianco 66.8%, patta 4.3%, vince il Nero 28.9%
- Mosse più giocate: Bg4 39.5%, Nd7 23.8%, f5 14.0%, h5 10.0%, Qe7 3.4%
- Fine della linea: copertura

## Posizione 319: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 Nd7 7. h4 h6 8. Bd3 Bxd3 9. Qxd3 e6 10. Bf4

- FEN: `r2qkbnr/pp1n1pp1/2p1p2p/8/3P1B1P/3Q1NN1/PPP2PP1/R3K2R b KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.17: Qa5+ c3 Ngf6 O-O Be7 c4 O-O Rfd1 Qa6 b3
  - +0.18: Ngf6 O-O Be7 c4 O-O Rad1 Qb6 Rd2 Rfd8 Qc2
  - +0.25: Be7 Ne4 Qa5+ Bd2 Qf5 O-O-O Ndf6 Nxf6+ Nxf6 Qxf5
- Fascia: 625 partite; vince il Bianco 52.8%, patta 8.8%, vince il Nero 38.4%
- Mosse più giocate: Ngf6 63.5%, Qa5+ 27.0%, Bb4+ 2.9%, Qb6 2.4%, Be7 2.1%
- Fine della linea: copertura

## Posizione 320: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 Nd7 7. h4 h6 8. Bd3 Bxd3 9. Qxd3 Ngf6 10. Bf4

- FEN: `r2qkb1r/pp1nppp1/2p2n1p/8/3P1B1P/3Q1NN1/PPP2PP1/R3K2R b KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +0.18: Qa5+ c3 e6 O-O Be7 Rfe1 O-O a4 Rae8 b4
  - +0.22: e6 O-O Be7 c4 O-O Rad1 Qb6 Qc2 Rfe8 Rd2
  - +0.34: a5 Nf5 Nd5 Qe2 e6 Bg3 Bb4+ c3 Qf6 Nd6+
  - +0.35: Nd5 Bd2 e6 O-O-O Nb4 Qb3 a5 Rhe1 b5 Nh5
  - +0.37: Rc8 O-O-O e6 Qe2 Qa5 Kb1 Be7 Ne5 O-O Nxd7
- Fascia: 425 partite; vince il Bianco 56.0%, patta 7.1%, vince il Nero 36.9%
- Mosse più giocate: e6 78.6%, Qa5+ 9.2%, Nd5 7.8%, Qb6 2.4%, Nb6 0.9%
- Fine della linea: copertura

## Posizione 321: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 e6 7. h4 h6 8. h5 Bh7 9. Bd3 Bxd3 10. Qxd3

- FEN: `rn1qkbnr/pp3pp1/2p1p2p/7P/3P4/3Q1NN1/PPP2PP1/R1B1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +0.14: Nf6 Bd2 Nbd7 O-O-O Be7 Ne4 O-O Nxf6+ Nxf6 Kb1
  - +0.23: Bb4+ c3 Be7 Bf4 Nd7 O-O-O Qa5 Ne5 Qxa2 Nxd7
  - +0.34: Nd7 Bf4 Ngf6 O-O-O Be7 Kb1 O-O Ne4 c5 g4
  - +0.35: Be7 Ne4 Nd7 Bf4 Qa5+ Bd2 Qb6 O-O-O Rd8 Be3
- Fascia: 2436 partite; vince il Bianco 50.9%, patta 6.8%, vince il Nero 42.3%
- Mosse più giocate: Nf6 65.8%, Nd7 15.8%, Bd6 12.3%, c5 1.7%, Qa5+ 1.5%
- Fine della linea: copertura
