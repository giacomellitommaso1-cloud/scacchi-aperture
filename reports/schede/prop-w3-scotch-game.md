# Scheda dei fatti: Scotch Game (Bianco, livello 3)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w3-scotch-game` (classica-tattica), albero `w3-scotch-game`
- Metriche: solidità -6 cp, popolarità 8.9%, posizioni da imparare 69, copertura alla mossa 5 37.7%, S 0.18, T 0.13
- Pro: Più prevedibile: il 38% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 23% di «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w3-scotch-game","type":"metrica","value":0.37662813975419634} [2] {"metric":"coverage5","treeId":"w3-queen-s-gambit","type":"metrica","value":0.23069230990267325}
- Contro: Meno occasioni da sfruttare: lungo le tue linee l'avversario fa una mossa che puoi sfruttare con una probabilità del 13%, contro una del 23% per «Gambetto di Donna» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"T","treeId":"w3-scotch-game","type":"metrica","value":0.133310620811095} [2] {"metric":"T","treeId":"w3-queen-s-gambit","type":"metrica","value":0.23177150901578966}

## Obiettivo e piani

- Linea più giocata dai Maestri: exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6 b3
- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): e5d4 100%
- Arrocco corto o lungo a 12 semimosse dalla chiave, sui rami con reach >= 5% che ci arrivano (reach totale 0.131535): Bianco 0%, Nero 0%
- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): Bianco Nd4 84%, Bianco Nc6 49%, Nero Nf6 48%, Nero Bc5 32%, Nero Nd5 25%, Bianco Bc4 19%
- Struttura alla fine della linea: {"centralPawns":2,"doubled":["c6","c7"],"halfOpenFiles":["b:b","b:e","w:d"],"isolated":["a7"],"openFiles":[],"passed":[]}
  - Base (piano): Una linea possibile da questa posizione è [[l:P:e5d4 f3d4 g8f6 d4c6 b7c6 e4e5 d8e7 d1e2 f6d5 c2c4 c8a6 b2b3]]. Qui la posizione è in equilibrio [[f:1]].
  - Approfondita: Una linea possibile da questa posizione è [[l:P:e5d4 f3d4 g8f6 d4c6 b7c6 e4e5 d8e7 d1e2 f6d5 c2c4 c8a6 b2b3]]. Qui la posizione è in equilibrio [[f:1]]. Alla fine di questa linea la posizione è in equilibrio [[f:2]].
  - Fatti: [1] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"r3kb1r/p1ppqppp/b1p5/3nP3/2P5/1P6/P3QPPP/RNB1KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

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
- Fascia: 48306652 partite; vince il Bianco 49.3%, patta 4.2%, vince il Nero 46.5%
- Mosse più giocate: e5 49.8%, c5 14.3%, e6 8.9%, c6 8.6%, d5 8.0%
- Avversario: **e5** (49.8%, 24059273 partite, solida)
  - Base (mossa): Il Nero risponde a tono: il suo pedone in e5 occupa il centro e controlla d4 [[f:1]][[f:2]]. Lasciando e7, apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]].
  - Approfondita: Il pedone in e5 si mette di fronte a quello bianco [[f:1]]. Da lì controlla la casa d4 [[f:2]]. La mossa più frequente del Bianco è [[l:Q:g1f3]] [[f:4]]. Quel cavallo attacca subito il pedone in e5, che nessun pezzo protegge [[f:5]]. Se il Bianco gioca [[l:Q:g1f3]], la tua mossa è [[l:rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:b8c6]], che difende il pedone [[f:6]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [4] {"level":2,"percent":65.13952765056794,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [5] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [6] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"}
- Avversario: **c5** (14.3%, 6886725 partite, solida)
  - Base (mossa): Il Nero non copia il Bianco: il pedone in c5 controlla la casa d4 da fuori [[f:1]]. È l'inizio della Difesa Siciliana («Sicilian Defense») [[f:2]].
  - Approfondita: Invece di mettere un pedone davanti a quello avversario, il Nero usa quello di lato per controllare d4 [[f:1]]. Lasciando c7, apre anche una strada alla donna in d8 [[f:3]]. Il Bianco risponde più spesso con [[l:Q:g1f3]] [[f:4]]. Se il Bianco gioca [[l:Q:g1f3]], la tua mossa è [[l:rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -:d7d6]], che controlla la casa e5 [[f:5]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"openingId":"a69fe854d7","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [4] {"level":2,"percent":40.884358329818305,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [5] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}
- Avversario: **e6** (8.9%, 4304289 partite, solida)
  - Base (mossa): Il pedone in e6 controlla la casa d5 [[f:1]]. È la mossa che porta alla Difesa Francese («French Defense») [[f:2]].
  - Approfondita: Il Nero non mette il pedone in e5: lo ferma un passo prima, da dove guarda d5 [[f:1]]. Lasciando e7, allunga la strada davanti all'alfiere in f8 e alla donna in d8 [[f:3]]. Il Bianco può mettere un secondo pedone al centro con [[l:Q:d2d4]] [[f:4]]. Se il Bianco gioca [[l:Q:d2d4]], la tua mossa è [[l:rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -:d7d5]], che va a sfidare il pedone in e4 [[f:5]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [2] {"openingId":"f5eca3f72a","pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e6"} [4] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [5] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"}
- Avversario: **c6** (8.6%, 4150902 partite, solida)
  - Base (mossa): Il pedone in c6 controlla la casa d5 [[f:1]]. È la Difesa Caro-Kann (Caro-Kann Defense) [[f:2]].
  - Approfondita: Il pedone in c6 guarda d5 [[f:1]]. La casa c7 si libera e la donna in d8 ha la linea aperta [[f:3]]. Il pedone controlla anche b5, una delle case dell'alfiere in f1 [[f:4]]. L'analisi preferisce [[l:P:e7e5]], con una differenza minima [[f:5]][[f:6]]. Il Bianco ha un leggero vantaggio [[f:7]]. Una possibile continuazione per il Bianco è [[l:Q:d2d4]] [[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [2] {"openingId":"f67df0f28b","pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [4] {"kind":"controlla-casa","params":{"casa":"b5","chi":"f1","da":"c6","pezzo":"b"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c6"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [6] {"a":"e7e5","b":"c7c6","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [8] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"}
- Avversario: **d5** (8.0%, 3879844 partite, solida)
  - Base (mossa): Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:2]]. Il pedone in d5 controlla la casa c4: se l'alfiere in f1 si mette lì, può essere preso [[f:3]]. Questa mossa porta alla posizione chiamata «Difesa Scandinava» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. La prima scelta dell'analisi è [[l:P:e7e5]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:d7d5]] si gioca nel 9,5% dei casi [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:e4d5]], compare nel 52,5% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"b0ce1978c2","pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [7] {"a":"e7e5","b":"d7d5","distacco":"piccolo","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [8] {"level":2,"percent":9.451022748572079,"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d7d5"} [9] {"level":2,"percent":52.528098225803774,"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [10] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4d5"}

## Posizione 2: 1. e4 e5

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5
  - +0.13: Nc3 Nc6 Nf3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6
  - +0.11: Bc4 Nf6 Nc3 Nc6 d3 Bb4 Nf3 d6 O-O Bxc3
  - -0.03: d3 Nc6 Nf3 Nf6 c4 Bc5 Be2 O-O O-O d6
  - -0.04: d4 exd4 Qxd4 Nc6 Qe3 Nf6 Bd2 Be7 Nc3 d5
- Fascia: 24028081 partite; vince il Bianco 50.7%, patta 4.2%, vince il Nero 45.1%
- Mosse più giocate: Nf3 66.5%, Bc4 11.6%, Nc3 5.7%, d4 5.1%, f4 5.0%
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
- Fascia: 6875548 partite; vince il Bianco 46.8%, patta 4.2%, vince il Nero 49.0%
- Mosse più giocate: Nf3 49.7%, Bc4 15.4%, d4 7.9%, Nc3 7.2%, c3 6.8%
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
- Fascia: 4297431 partite; vince il Bianco 47.2%, patta 4.4%, vince il Nero 48.3%
- Mosse più giocate: d4 46.2%, Nf3 29.7%, Nc3 5.3%, Bc4 5.1%, e5 3.5%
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
- Fascia: 4144786 partite; vince il Bianco 46.9%, patta 4.4%, vince il Nero 48.7%
- Mosse più giocate: d4 44.3%, Nf3 29.2%, Bc4 8.8%, Nc3 6.1%, f4 3.2%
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
- Fascia: 3873241 partite; vince il Bianco 49.2%, patta 4.3%, vince il Nero 46.5%
- Mosse più giocate: exd5 71.5%, e5 16.1%, Nf3 4.2%, Nc3 2.9%, d4 1.8%
- La tua mossa: **exd5** (regola: migliore)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e4e5]], la differenza è sensibile [[f:3]][[f:4]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e4d5]] compare nel 52,5% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:d8d5]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 78,9% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g8f6]] [[f:7]], che attacca il pedone in d5 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4d5"} [2] {"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4d5"} [4] {"a":"e4d5","b":"e4e5","distacco":"sensibile","pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":52.528098225803774,"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [6] {"level":2,"percent":78.89401314295837,"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d8d5"} [7] {"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [8] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 7: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 15960147 partite; vince il Bianco 50.9%, patta 4.3%, vince il Nero 44.8%
- Mosse più giocate: Nc6 67.9%, d6 15.2%, Nf6 8.9%, Bc5 2.2%, Qf6 1.8%
- Avversario: **Nc6** (67.9%, 10835311 partite, solida)
  - Base (mossa): Il cavallo in c6 difende il pedone in e5, attaccato dal cavallo in f3 [[f:1]]. Intanto il Nero fa uscire un pezzo e controlla la casa d4 [[f:2]][[f:3]].
  - Approfondita: È la mossa che fa due cose: protegge e5 e mette in gioco il cavallo [[f:1]][[f:2]]. Da c6 il cavallo controlla anche la casa d4 [[f:3]]. La risposta più comune del Bianco è [[l:Q:f1c4]] [[f:4]]. Si vedono anche [[l:Q:b1c3]], [[l:Q:d2d4]] e [[l:Q:f1b5]] [[f:5]][[f:6]][[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"level":2,"percent":43.690646542346514,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":9.54201736700008,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [6] {"level":3,"percent":20.4202691770404,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [7] {"level":3,"percent":19.493850892954438,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"}
- Avversario: **d6** (15.2%, 2419200 partite, solida)
  - Base (mossa): Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Philidor» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. La prima scelta dell'analisi è [[l:P:b8c6]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:d7d6]] si gioca nell'11,6% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:f1c4]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 41,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d2d4]] [[f:9]], che sfida il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"openingId":"106a46202f","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"d7d6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":11.633507696312321,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d6"} [8] {"level":2,"percent":41.81468336686267,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [10] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"}
- Avversario: **Nf6** (8.9%, 1420590 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Difesa Russa» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. L'analisi preferisce [[l:P:b8c6]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:g8f6]] compare nel 17,6% delle partite tra giocatori sotto i 1000 [[f:8]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori sotto i 1000: compare nel 34,4% delle partite [[f:9]]. L'analisi risponde con [[l:Q:f3e5]] [[f:10]], che prende il pedone in e5 senza che si possa riprendere [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"fac576489f","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":1,"percent":17.649970179413238,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":1,"percent":34.427682253823995,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [11] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"}

## Posizione 8: 1. e4 c5 2. Nf3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.24: d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3
  - +0.25: Nc6 d4 cxd4 Nxd4 e6 Nc3 a6 Be3 Qc7 Qd2
  - +0.27: e6 d4 cxd4 Nxd4 Nc6 Nc3 a6 Be3 Qc7 Qd2
  - +0.37: g6 d4 cxd4 Nxd4 Nc6 c4 Bg7 Be3 d6 Be2
  - +0.44: a6 c4 Nf6 Nc3 Nc6 d4 cxd4 Nxd4 e5 Nf5
- Fascia: 3443643 partite; vince il Bianco 47.5%, patta 4.3%, vince il Nero 48.1%
- Mosse più giocate: Nc6 48.0%, d6 26.2%, e6 15.4%, g6 4.7%, a6 3.2%
- Avversario: **Nc6** (48.0%, 1654388 partite, solida)
  - Base (mossa): Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Old Sicilian» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Old Sicilian» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:d7d6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. [[l:P:b8c6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 47,5% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:f1c4]], che compare nel 33,6% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1b5]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"openingId":"d7f88454cc","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":47.540742247076764,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":2,"percent":33.60549718442327,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [10] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"}
- Avversario: **d6** (26.2%, 902397 partite, solida)
  - Base (mossa): Il pedone in d6 protegge il pedone in c5 e controlla la casa e5 [[f:1]][[f:2]]. Piccolo passo, doppio servizio [[f:1]][[f:2]].
  - Approfondita: Piccola mossa, molto lavoro: il pedone in d6 guarda la casa e5 e sostiene quello in c5, che prima non aveva difensori [[f:1]][[f:2]]. Lasciando d7, fa anche spazio all'alfiere in c8 [[f:3]]. Il Bianco sceglie spesso tra [[l:Q:f1c4]] e [[l:Q:d2d4]] [[f:4]][[f:5]]. Se il Bianco gioca [[l:Q:f1c4]], la tua mossa è [[l:rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -:g8f6]], che attacca il pedone in e4 [[f:6]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"level":3,"percent":24.68451368698228,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1c4"} [5] {"level":3,"percent":40.960886499533714,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [6] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g8f6"}
- Avversario: **e6** (15.4%, 530442 partite, solida)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: French Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:d7d6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:e7e6]] si vede nel 15,4% delle partite [[f:7]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 42,3% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"openingId":"de577351f1","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"e7e6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":15.403513081930967,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"e7e6"} [8] {"level":3,"percent":42.33819477656524,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 9: 1. e4 e6 2. d4

- FEN: `rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3
  - +0.46: a6 Bd3 d5 Nc3 c5 dxc5 Bxc5 exd5 exd5 Nxd5
  - +0.53: c5 d5 Nf6 Nc3 d6 dxe6 Bxe6 Nge2 Be7 Nf4
  - +0.53: Be7 e5 d5 Nf3 c5 c3 Bd7 Bd3 Nc6 O-O
  - +0.57: h6 Nc3 d5 Bd3 c5 exd5 exd5 dxc5 Bxc5 Bb5+
- Fascia: 2295727 partite; vince il Bianco 48.4%, patta 4.4%, vince il Nero 47.2%
- Mosse più giocate: d5 67.3%, c5 6.8%, d6 5.6%, c6 4.8%, b6 4.6%
- Avversario: **d5** (67.3%, 1544532 partite, solida)
  - Base (mossa): Il pedone in d5 sfida il pedone in e4 [[f:1]]. Lasciando d7, si apre la linea della donna in d8 [[f:2]].
  - Approfondita: Il pedone nero in d5 sfida quello in e4 [[f:1]]. La casa d7 si libera e la donna ha la linea aperta [[f:2]]. Il pedone controlla anche c4, una delle case dell'alfiere in f1 [[f:3]]. È la prima scelta dell'analisi [[f:4]]. La seconda, [[l:P:a7a6]], resta poco indietro [[f:5]]. Il Bianco ha un leggero vantaggio [[f:6]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Posizione 10: 1. e4 c6 2. d4

- FEN: `rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.29: d5 e5 c5 dxc5 e6 a3 Bxc5 Qg4 Ne7 Bd3
  - +0.52: a6 Bd3 d5 e5 c5 dxc5 e6 Nc3 Bd7 Qg4
  - +0.53: d6 Nc3 e5 f4 Be7 Nf3 exd4 Qxd4 Nf6 b3
  - +0.63: e6 Nf3 d5 Nbd2 Nf6 e5 Nfd7 c3 c5 Bd3
  - +0.63: g6 Be2 Bg7 f4 d5 e5 Nh6 c3 O-O Nf3
- Fascia: 1965597 partite; vince il Bianco 48.7%, patta 4.4%, vince il Nero 46.9%
- Mosse più giocate: d5 94.3%, e6 1.8%, d6 1.7%, g6 0.5%, Nf6 0.3%
- Avversario: **d5** (94.3%, 1852649 partite, solida)
  - Base (mossa): Il pedone in d5 sfida il pedone in e4 [[f:1]]. Si aprono le strade: lasciando d7, il Nero libera l'alfiere in c8 e la donna in d8 [[f:2]].
  - Approfondita: Ora il pedone in d5 sfida quello in e4 [[f:1]]. La casa d7 si libera: alfiere in c8 e donna in d8 hanno la strada aperta [[f:2]]. Controlla anche c4, una delle case dell'alfiere in f1 [[f:3]]. È la prima scelta dell'analisi [[f:4]]. La seconda, [[l:P:a7a6]], resta poco indietro [[f:5]]. La posizione è in equilibrio [[f:6]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d7d5"} [5] {"a":"d7d5","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"}

## Posizione 11: 1. e4 d5 2. exd5

- FEN: `rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.51: Nf6 Nf3 Nxd5 d4 e6 Be2 c5 O-O cxd4 Nxd4
  - +0.62: Qxd5 Nc3 Qd6 Nf3 Nc6 d4 Nf6 Nb5 Qd8 c4
  - +0.66: c6 dxc6 Nxc6 Bc4 Nf6 Nf3 Bg4 O-O e5 h3
  - +0.89: g6 Bb5+ Bd7 Bc4 Bg7 Nc3 Nf6 Nf3 Bc8 Ne5
  - +1.11: e5 dxe6 Bxe6 Nf3 Nf6 d4 c5 Bb5+ Nc6 O-O
- Fascia: 2765500 partite; vince il Bianco 50.5%, patta 4.4%, vince il Nero 45.1%
- Mosse più giocate: Qxd5 67.7%, Nf6 24.3%, c6 3.4%, e6 3.0%, e5 0.5%
- Avversario: **Qxd5** (67.7%, 1872860 partite, solida)
  - Base (mossa): Il Nero prende in d5 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d4, e4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Mieses-Kotrč Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d4, e4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Mieses-Kotrč Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:d8d5]] compare nel 78,9% delle partite [[f:7]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nell'82,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d8d5"} [2] {"kind":"controlla-centro","params":{"case":"d4 e4 e5","da":"d5","pezzo":"q"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d8d5"} [3] {"openingId":"044813f576","pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d8d5","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":78.89401314295837,"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d8d5"} [8] {"level":2,"percent":82.8563727712698,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}
- Avversario: **Nf6** (24.3%, 672146 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in d5, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in d5, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa e4 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Scandinava Moderna» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:d8d5]], che però è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:g8f6]] compare nel 24,3% delle partite tra giocatori da 1400 a 1799 [[f:8]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 38,9% delle partite [[f:9]]. L'analisi risponde con [[l:Q:d2d4]] [[f:10]], che occupa la casa d4 al centro [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"1b6586bbb4","pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"d8d5","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":24.304682697523052,"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":3,"percent":38.937253307962486,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [11] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 12: 1. e4 e5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.22: Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7
  - +0.19: Bc4 Nf6 d3 Bc5 c3 O-O O-O d6 Re1 a5
  - +0.08: Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5
  - +0.07: d4 exd4 Nxd4 Nf6 Nxc6 bxc6 Nc3 Bb4 Bd3 O-O
  - 0.00: h3 Nf6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 10993954 partite; vince il Bianco 50.8%, patta 4.3%, vince il Nero 44.9%
- Mosse più giocate: Bc4 43.3%, d4 20.4%, Bb5 19.5%, Nc3 9.5%, c3 3.9%
- La tua mossa: **d4** (regola: identita)
  - Base (mossa): Il tuo pedone in d4 sfida subito il pedone in e5 [[f:1]]. È il colpo che definisce la «Partita Scozzese» («Scotch Game») [[f:2]].
  - Approfondita: Al centro si fa sul serio: il pedone in d4 sfida il pedone in e5 [[f:1]]. Lasciando d2, apri la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Controlli anche c5: se l'alfiere in f8 si mette lì, può essere preso [[f:4]]. Una possibile continuazione per il Nero è [[l:Q:e5d4]] [[f:5]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"openingId":"85f4186ace","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 13: 1. e4 e5 2. Nf3 d6

- FEN: `rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.55: d4 exd4 Nxd4 Nf6 Nc3 Be7 Bf4 Nc6 Qd2 Nxd4
  - +0.29: Nc3 c5 Bc4 Be7 d3 Nc6 a4 Nf6 Bg5 O-O
  - +0.23: Bc4 Nf6 Nc3 Be7 d4 exd4 Nxd4 O-O O-O Nxe4
  - +0.20: h3 Nf6 Nc3 c5 Bc4 Be7 d3 O-O Bg5 Nfd7
  - +0.13: a4 f5 exf5 Bxf5 Nc3 Be7 a5 Nf6 d4 Nc6
- Fascia: 2478633 partite; vince il Bianco 50.8%, patta 4.7%, vince il Nero 44.5%
- Mosse più giocate: Bc4 42.2%, d4 29.7%, Nc3 11.2%, h3 7.3%, c3 4.0%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Philidor» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:b1c3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:d2d4]] si vede nel 24% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:e5d4]], compare nel 32% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"openingId":"91fd43d834","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"b1c3","distacco":"piccolo","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":23.953771953170243,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [8] {"level":2,"percent":31.95296391752577,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [9] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 14: 1. e4 e5 2. Nf3 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.31: Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O
  - +0.22: d4 Nxe4 Nxe5 d5 Bd3 Nd7 Nxd7 Bxd7 O-O Bd6
  - +0.17: Nc3 Nc6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O
  - -0.01: d3 Nc6 g3 d5 exd5 Nxd5 Bg2 Bc5 O-O O-O
  - -0.10: Be2 Nc6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 1421329 partite; vince il Bianco 50.5%, patta 4.1%, vince il Nero 45.4%
- Mosse più giocate: Nc3 36.6%, Nxe5 31.2%, Bc4 16.0%, d3 7.4%, d4 5.9%
- La tua mossa: **Nxe5** (regola: migliore)
  - Base (mossa): Il Bianco prende il pedone in e5 senza che l'avversario possa riprendere subito [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende il pedone in e5 senza che l'avversario possa riprendere subito [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Russa» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori sotto i 1000 [[l:P:f3e5]] si vede nel 29,3% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f6e4]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 62,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d6]] [[f:9]], che attacca il cavallo in e5 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"openingId":"ec1ccfe453","pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [6] {"a":"f3e5","b":"d2d4","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":29.302777801110448,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [8] {"level":1,"percent":62.47345843734756,"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [9] {"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [10] {"kind":"attacca","params":{"casa":"e5","con":"p","da":"d6","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 15: 1. e4 c5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.27: Bb5 d6 O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4
  - +0.19: d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5
  - +0.16: Nc3 e5 Bc4 Be7 d3 d6 Nd2 Nf6 Nf1 Bg4
- Fascia: 1653233 partite; vince il Bianco 48.0%, patta 4.3%, vince il Nero 47.7%
- Mosse più giocate: d4 35.3%, Bc4 24.9%, Bb5 13.3%, c3 11.0%, Nc3 8.9%
- La tua mossa: **Bb5** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in b5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in b5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Nyezhmetdinov-Rossolimo Attack» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:f1b5]] compare nell'11,4% delle partite tra giocatori da 1000 a 1399 [[f:7]]. Aspettati soprattutto [[l:Q:a7a6]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 20,4% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"openingId":"744c0b8024","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [6] {"a":"f1b5","b":"d2d4","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":11.362184072076023,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"} [8] {"level":2,"percent":20.399252336448598,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"}

## Posizione 16: 1. e4 c5 2. Nf3 d6

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Nc3 e5 Bc4 Be7 a4 Nf6 O-O O-O d3 Nc6
  - +0.24: d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 Ng4 Bg5 h6
  - +0.19: Bb5+ Nd7 c4 e5 a3 Ne7 d3 a6 Ba4 Nc6
- Fascia: 911450 partite; vince il Bianco 46.8%, patta 4.6%, vince il Nero 48.6%
- Mosse più giocate: d4 41.0%, Bc4 24.7%, Nc3 9.6%, c3 9.4%, Bb5+ 6.6%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 la mossa [[l:P:b1c3]] si gioca nel 23,1% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 35,4% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:a7a6]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":23.076144700227673,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":1,"percent":35.44834490958013,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 17: 1. e4 c5 2. Nf3 e6

- FEN: `rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.38: d4 cxd4 Nxd4 Nc6 Nc3 a6 Be3 Qc7 Qf3 b5
  - +0.37: Nc3 Nc6 d4 cxd4 Nxd4 Qc7 Be3 a6 Qf3 b5
  - +0.19: a3 Nc6 d4 cxd4 Nxd4 Bc5 Nxc6 bxc6 Nd2 d5
- Fascia: 621009 partite; vince il Bianco 46.7%, patta 4.3%, vince il Nero 49.0%
- Mosse più giocate: d4 42.3%, Bc4 18.8%, Nc3 13.3%, c3 11.4%, c4 2.6%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d2d4]] compare nel 42,3% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:c5d4]], compare nel 70,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":42.33819477656524,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"level":3,"percent":70.83174744633513,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 18: 1. e4 e6 2. d4 d5

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.31: Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 a6
  - +0.23: e5 c5 c3 Nc6 Nf3 Bd7 Be2 Nge7 O-O Ng6
  - +0.21: Nd2 c5 Ngf3 cxd4 exd5 Qxd5 Bc4 Qd8 O-O Nc6
  - +0.18: exd5 exd5 Nf3 Nf6 Bd3 c5 c3 Be7 dxc5 Bxc5
  - -0.03: Bd3 dxe4 Bxe4 Nf6 Bf3 Be7 Ne2 O-O c4 c5
- Fascia: 1586643 partite; vince il Bianco 47.0%, patta 4.6%, vince il Nero 48.4%
- Mosse più giocate: e5 47.9%, exd5 28.2%, Nc3 16.5%, Nd2 3.2%, Bd3 1.7%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il pedone in d5 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il pedone in d5 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Paulsen Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e4e5]], è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1000 a 1399 [[l:P:b1c3]] si vede nel 18% delle partite [[f:8]]. Tra giocatori da 1000 a 1399 la risposta più giocata del Nero è [[l:Q:c7c5]]: la trovi nel 30,6% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:g8f6]] [[f:10]], che difende il pedone in d5 [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d5","casa":"e4","chi":"p","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"6115424723","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"e4e5","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":17.95140768320599,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":30.576745398118977,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [10] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [11] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 19: 1. e4 c6 2. d4 d5

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.27: Nd2 dxe4 Nxe4 Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O
  - +0.25: e5 Bf5 Be2 e6 Nf3 c5 Be3 cxd4 Nxd4 Ne7
  - +0.25: Nc3 dxe4 Nxe4 Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O
  - +0.20: f3 e6 Nc3 Nd7 a3 b5 Bd3 a6 Be3 dxe4
  - +0.15: exd5 cxd5 Bd3 Nc6 c3 e5 dxe5 Nxe5 Qe2 Qe7
- Fascia: 1885138 partite; vince il Bianco 48.5%, patta 4.4%, vince il Nero 47.1%
- Mosse più giocate: e5 47.3%, exd5 24.6%, Nc3 20.8%, f3 2.8%, Nd2 2.4%
- La tua mossa: **Nd2** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa il cavallo in d2: da lì difende il pedone in e4, che il pedone in d5 attacca [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Caro-Kann Defense: Modern Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa il cavallo in d2: da lì difende il pedone in e4, che il pedone in d5 attacca [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Caro-Kann Defense: Modern Variation» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e4e5]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:b1d2]] compare nel 2,4% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Aspettati [[l:Q:d5e4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 72,2% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d2","da":"b1","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1d2"} [2] {"kind":"difende","params":{"attaccante":"d5","casa":"e4","chi":"p","con":"n","da":"d2","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1d2"} [3] {"openingId":"e4518623da","pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1d2"} [6] {"a":"b1d2","b":"e4e5","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":2.4053941939529095,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"b1d2"} [8] {"level":3,"percent":72.22975336715061,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5e4"} [9] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5e4"}

## Posizione 20: 1. e4 d5 2. exd5 Qxd5

- FEN: `rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.52: Nc3 Qd6 Nf3 Nf6 d4 c6 Bd3 Bg4 Be3 Nbd7
  - +0.30: Nf3 Bg4 Nc3 Qe6+ Qe2 Qxe2+ Bxe2 Nc6 h3 Bh5
  - +0.16: d4 e5 Nc3 Qxd4 Qxd4 exd4 Nb5 Bb4+ Bd2 Bxd2+
  - 0.00: h3 c5 Nf3 Nc6 Nc3 Qd8 Bb5 Bd7 O-O e6
  - 0.00: d3 Bf5 Nf3 Nc6 Nc3 Qd7 d4 Nb4 Bb5 Nxc2+
- Fascia: 1872024 partite; vince il Bianco 51.4%, patta 4.6%, vince il Nero 44.1%
- Mosse più giocate: Nc3 79.0%, Nf3 9.6%, d4 6.5%, c4 1.7%, Qf3 1.3%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo in c3 attacca la donna in d5, che vale più del cavallo [[f:1]]. Il pedone in a2, sotto il tiro della donna in d5, riceve la difesa del cavallo in c3 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il cavallo in c3 attacca la donna in d5, che vale più del cavallo [[f:1]]. Il pedone in a2, sotto il tiro della donna in d5, riceve la difesa del cavallo in c3 [[f:2]]. Il cavallo esce in c3 e tiene d'occhio la casa e4 al centro [[f:3]][[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:g1f3]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nell'82,9% delle partite [[f:8]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:d5a5]], compare nel 27,6% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"c3","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"d5","casa":"a2","chi":"q","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"g1f3","distacco":"piccolo","pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":82.8563727712698,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":27.625969547152284,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5a5"} [10] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5a5"}

## Posizione 21: 1. e4 d5 2. exd5 Nf6

- FEN: `rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.53: d4 Qxd5 Nc3 Qa5 Nf3 Bf5 Ne5 c6 Bc4 e6
  - +0.52: Nf3 Nxd5 d4 Bf5 Bd3 Bxd3 Qxd3 e6 c4 Nf6
  - +0.37: Bb5+ Bd7 Bc4 Bg4 f3 Bc8 Nc3 Nbd7 d4 Nb6
  - +0.34: Be2 c6 dxc6 Nxc6 Nf3 e5 O-O Be7 d3 O-O
  - +0.25: Bc4 Nxd5 Nf3 Bf5 Nh4 Bg6 Nc3 Nb6 Bb5+ c6
- Fascia: 671637 partite; vince il Bianco 47.3%, patta 4.3%, vince il Nero 48.4%
- Mosse più giocate: Nc3 38.9%, c4 21.8%, d4 13.6%, Nf3 12.9%, Bc4 6.2%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Scandinava Moderna» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1f3]], è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:d2d4]] compare nel 13,6% delle partite tra giocatori da 1400 a 1799 [[f:8]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:f6d5]]: la trovi nel 62,2% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:d8d5]] [[f:10]], che prende il pedone in d5 senza che si possa riprendere [[f:11]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"openingId":"1487c55acb","pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [7] {"a":"d2d4","b":"g1f3","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":13.569681241503966,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"frequenza","uci":"d2d4"} [9] {"level":3,"percent":62.1567730125523,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [10] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d8d5"} [11] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d8d5"}

## Posizione 22: 1. e4 e5 2. Nf3 Nc6 3. d4

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.13: exd4 Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5
  - +0.45: Nxd4 Nxd4 exd4 Qxd4 Qf6 Qc4 c6 Nc3 b5 Qd3
  - +0.72: Bd6 c3 exd4 cxd4 Bb4+ Nc3 d5 exd5 Qxd5 Be2
  - +0.76: d6 d5 Nb8 Be3 Nf6 Bd3 g6 h3 Bg7 c4
  - +0.81: d5 Nxe5 dxe4 Bb5 Bd7 Bxc6 Bxc6 O-O Bd6 Nxc6
- Fascia: 2271661 partite; vince il Bianco 53.5%, patta 4.2%, vince il Nero 42.2%
- Mosse più giocate: exd4 78.1%, d6 7.6%, Nf6 2.5%, d5 2.3%, Bd6 2.1%
- Avversario: **exd4** (78.1%, 1773873 partite, solida)
  - Base (mossa): Il Nero prende il pedone in d4, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:f3d4]] [[f:2]].
  - Approfondita: Il pedone nero in e5 prende il pedone in d4 [[f:1]]. La tua mossa è [[l:Q:f3d4]], con il cavallo che prende in d4 [[f:2]]. Così il materiale torna uguale [[f:2]]. Per l'analisi il Nero aveva anche [[l:P:c6d4]], poco indietro [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"} [4] {"a":"e5d4","b":"c6d4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"}
- Avversario: **d6** (7.6%, 172386 partite, errore-utile: vantaggio)
  - Base (mossa): Il Nero sostiene il centro con il pedone in d6, ma è un errore [[f:1]]. La tua mossa è [[l:Q:d4d5]], che attacca il cavallo in c6 [[f:2]][[f:3]].
  - Approfondita: Il pedone in d6 sembra una mossa tranquilla, invece è un errore [[f:1]]. La tua mossa è [[l:Q:d4d5]] [[f:2]]. Il pedone avanza e va a colpire il cavallo in c6, che vale più di un pedone [[f:3]]. Una spinta sola, e il cavallo in c6 è sotto tiro [[f:3]]. Dopo la spinta in d5 il Bianco ha un leggero vantaggio [[f:4]].
  - Fatti: [1] {"minCp":63,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"perdita","uci":"d7d6"} [2] {"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4d5"} [3] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"} [4] {"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"}

## Posizione 23: 1. e4 e5 2. Nf3 d6 3. d4

- FEN: `rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.47: exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2 Re8 O-O
  - +0.62: Nd7 c4 Ne7 Be3 exd4 Nxd4 Nc6 f4 Be7 Nc3
  - +0.70: Nf6 dxe5 Nxe4 Qd5 Nc5 Bg5 Qd7 exd6 Qxd6 Nc3
- Fascia: 754119 partite; vince il Bianco 52.6%, patta 4.6%, vince il Nero 42.7%
- Mosse più giocate: exd4 54.0%, Bg4 19.2%, Nc6 7.0%, Nd7 4.8%, f6 4.1%
- Avversario: **exd4** (54.0%, 406922 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8d7]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e5d4]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 32% delle partite [[f:6]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 65,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"openingId":"86e73a7d84","pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"} [5] {"a":"e5d4","b":"b8d7","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":31.95296391752577,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [7] {"level":2,"percent":65.66757673752849,"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"}
- Avversario: **Bg4** (19.2%, 145104 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:c8g4]] è un errore [[f:1]]. La risposta migliore è [[l:Q:d4e5]] [[f:2]], che prende il pedone in e5 [[f:3]] e lasciando d4 apre la strada alla donna in d1 [[f:4]]. Dopo [[l:P:c8g4]] il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Giocare [[l:P:c8g4]] è un errore [[f:1]]. La risposta migliore è [[l:Q:d4e5]] [[f:2]], che prende il pedone in e5 [[f:3]] e lasciando d4 apre la strada alla donna in d1 [[f:4]]. Dopo [[l:P:c8g4]] il Bianco ha un leggero vantaggio [[f:5]]. La mossa [[l:P:c8g4]] compare nel 19,2% delle partite tra giocatori da 1400 a 1799 [[f:6]].
  - Fatti: [1] {"minCp":51,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"perdita","uci":"c8g4"} [2] {"pos":"rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4e5"} [3] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4e5"} [4] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4e5"} [5] {"pos":"rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"level":3,"percent":19.241525541724847,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"c8g4"}

## Posizione 24: 1. e4 e5 2. Nf3 Nf6 3. Nxe5

- FEN: `rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 59, fonte `lichess-eval-archive`:
  - +0.24: d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O c4
  - +0.44: Nxe4 Qe2 Qe7 Qxe4 d6 d4 dxe5 dxe5 Nc6 Nc3
  - +0.57: Qe7 d4 d6 Nf3 Qxe4+ Be2 Bf5 Na3 Qe7 O-O
- Fascia: 443104 partite; vince il Bianco 50.3%, patta 4.1%, vince il Nero 45.6%
- Mosse più giocate: Nc6 39.4%, d6 21.6%, Qe7 16.1%, Nxe4 15.2%, Bc5 4.2%
- Avversario: **Nc6** (39.4%, 174775 partite, errore-utile: vantaggio)
  - Base (errore-avversario): La mossa [[l:P:b8c6]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:e5c6]] [[f:2]], che prende il cavallo in c6 [[f:3]]. Dopo [[l:P:b8c6]] il vantaggio del Bianco è chiaro [[f:4]].
  - Approfondita: La mossa [[l:P:b8c6]] è un errore [[f:1]]. L'avversario ha come mossa migliore [[l:Q:e5c6]] [[f:2]], che prende il cavallo in c6 [[f:3]]. Dopo [[l:P:b8c6]] il vantaggio del Bianco è chiaro [[f:4]]. La mossa [[l:P:b8c6]] compare nel 39,4% delle partite tra giocatori da 1400 a 1799 [[f:5]].
  - Fatti: [1] {"minCp":123,"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"perdita","uci":"b8c6"} [2] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e5c6"} [3] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e5c6"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"level":3,"percent":39.443336101682675,"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"b8c6"}

## Posizione 25: 1. e4 c5 2. Nf3 Nc6 3. Bb5

- FEN: `r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.28: g6 Bxc6 dxc6 d3 Qc7 a4 a5 O-O Nf6 Na3
  - +0.33: e6 O-O Nd4 Nxd4 cxd4 c3 a6 Be2 Bc5 Na3
  - +0.38: d6 O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4 Nxd4
- Fascia: 220643 partite; vince il Bianco 49.7%, patta 4.4%, vince il Nero 45.8%
- Mosse più giocate: g6 19.3%, a6 18.9%, e6 16.7%, d6 15.1%, Nd4 8.4%
- Avversario: **g6** (19.3%, 42564 partite, solida)
  - Base (mossa): Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Fianchetto Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Lasciando g7, la mossa dà più spazio all'alfiere in f8 [[f:1]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Fianchetto Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e7e6]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g7g6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 19,3% delle partite [[f:6]]. Aspettati [[l:Q:b5c6]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 44,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"g7g6"} [2] {"openingId":"2cb78fbfd0","pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"nome"} [3] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [5] {"a":"g7g6","b":"e7e6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":19.29089071486519,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"g7g6"} [7] {"level":3,"percent":44.60433343505716,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [8] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"}
- Avversario: **a6** (18.9%, 41796 partite, solida)
  - Base (mossa): Con questa mossa il pedone in a6 mette sotto tiro l'alfiere in b5, che vale più del pedone [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Con questa mossa il pedone in a6 mette sotto tiro l'alfiere in b5, che vale più del pedone [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. L'analisi preferisce [[l:P:g7g6]], e questa mossa resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:a7a6]] si gioca nel 18,9% dei casi [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b5c6]], compare nell'87% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b5","con":"p","da":"a6","perche":"vale-di-piu","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"a7a6"} [2] {"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [4] {"a":"g7g6","b":"a7a6","distacco":"piccolo","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":3,"percent":18.942817129933875,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"a7a6"} [6] {"level":3,"percent":86.97349201408012,"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [7] {"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"}
- Avversario: **e6** (16.7%, 36944 partite, solida)
  - Base (mossa): Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in e6 tiene d'occhio la casa d5 al centro [[f:1]]. Lasciando e7, la mossa dà più spazio all'alfiere in f8 e alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. La prima scelta dell'analisi è [[l:P:g7g6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:e7e6]] si vede nel 16,7% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b5c6]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 46,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:e1g1]] [[f:8]], che arrocca [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e7e6"} [2] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"e7e6"} [3] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [5] {"a":"g7g6","b":"e7e6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":16.743789741800104,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"e7e6"} [7] {"level":3,"percent":46.05883732443912,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [8] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [9] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"}
- Avversario: **d6** (15.1%, 33337 partite, solida)
  - Base (mossa): Con questa mossa il pedone in d6 controlla la casa e5 al centro e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con questa mossa il pedone in d6 controlla la casa e5 al centro e difende il pedone in c5, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:g7g6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:d7d6]] compare nel 15,1% delle partite tra giocatori da 1400 a 1799 [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:b5c6]], che compare nel 39% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e1g1]] [[f:9]], che arrocca [[f:10]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"c5","chi":"","con":"p","da":"d6","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7d6"} [4] {"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"g7g6"} [6] {"a":"g7g6","b":"d7d6","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":15.109022266738577,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"frequenza","uci":"d7d6"} [8] {"level":3,"percent":38.95941278065631,"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [9] {"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [10] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"}

## Posizione 26: 1. e4 c5 2. Nf3 d6 3. Nc3

- FEN: `rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.17: a6 d4 cxd4 Nxd4 Nf6 Be2 e5 Nb3 Be7 O-O
  - +0.18: Nf6 d4 cxd4 Nxd4 a6 Be2 e5 Nb3 Be7 O-O
  - +0.22: e5 Bc4 Nc6 d3 h6 O-O Be7 Nd5 Nf6 c3
- Fascia: 121695 partite; vince il Bianco 44.2%, patta 4.7%, vince il Nero 51.1%
- Mosse più giocate: Nf6 37.9%, Nc6 27.6%, a6 11.6%, g6 7.4%, e6 6.5%
- Avversario: **Nf6** (37.9%, 46164 partite, solida)
  - Base (mossa): Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il Nero porta in gioco il cavallo: da f6 controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:a7a6]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 37,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d2d4]], compare nel 31,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":37.93417971157402,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"level":3,"percent":31.93430307211714,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"}
- Avversario: **Nc6** (27.6%, 33550 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero sviluppa il cavallo in c6, da dove controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:a7a6]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:b8c6]] si gioca nel 27,6% dei casi [[f:6]]. Aspettati soprattutto [[l:Q:f1b5]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 30,4% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d2d4]] [[f:8]], che occupa la casa d4 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"} [5] {"a":"a7a6","b":"b8c6","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":27.56892230576441,"pos":"rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"b8c6"} [7] {"level":3,"percent":30.355333666979966,"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1b5"} [8] {"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [9] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 27: 1. e4 c5 2. Nf3 e6 3. d4

- FEN: `rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.40: cxd4 Nxd4 Nc6 Nc3 a6 Be3 Nf6 a3 Qc7 f4
  - +0.64: a6 d5 Nf6 Nc3 d6 dxe6 Bxe6 Ng5 Nc6 Nxe6
  - +0.68: d5 exd5 exd5 Bb5+ Nc6 O-O Nf6 Re1+ Be6 Bg5
  - +0.88: Be7 Nc3 a6 Be3 b5 dxc5 Bb7 b4 Nc6 Rb1
  - +0.89: h6 d5 d6 Bb5+ Bd7 Bd3 Nf6 O-O Be7 c4
- Fascia: 323163 partite; vince il Bianco 48.2%, patta 4.1%, vince il Nero 47.7%
- Mosse più giocate: cxd4 70.8%, d5 9.7%, Nc6 5.7%, a6 4.4%, Nf6 2.5%
- Avversario: **cxd4** (70.8%, 228902 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando c5, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando c5, la mossa dà più spazio all'alfiere in f8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: French Variation, Open» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:a7a6]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:c5d4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 70,8% delle partite [[f:7]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nell'86% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [3] {"openingId":"f748073b22","pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [6] {"a":"c5d4","b":"a7a6","distacco":"piccolo","pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":70.83174744633513,"pos":"rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [8] {"level":3,"percent":86.04682303140252,"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [9] {"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 28: 1. e4 e6 2. d4 d5 3. Nc3

- FEN: `rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.29: Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 Be7 Qd2
  - +0.33: Bb4 e5 c5 a3 Ba5 b4 cxd4 Nb5 Bc7 Nxc7+
  - +0.35: Be7 e5 c5 Qg4 Kf8 Nf3 h5 Qf4 b6 h3
  - +0.38: dxe4 Nxe4 Nd7 Be3 Ndf6 Nxf6+ Nxf6 Nf3 Bd6 Bd3
  - +0.45: a6 Bd3 c5 dxc5 Bxc5 exd5 exd5 Nxd5 Bxf2+ Kxf2
- Fascia: 317215 partite; vince il Bianco 50.7%, patta 4.2%, vince il Nero 45.1%
- Mosse più giocate: c5 24.5%, Nf6 22.1%, dxe4 21.8%, Bb4 20.4%, c6 4.3%
- Avversario: **c5** (24.5%, 77572 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:c7c5]] è un errore [[f:1]]. Rispondendo con la linea [[l:Q:e4d5 e6d5 f1b5 b8c6 d4c5]], il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. Dopo [[l:P:c7c5]] il vantaggio del Bianco è chiaro [[f:5]].
  - Approfondita: Giocare [[l:P:c7c5]] è un errore [[f:1]]. Rispondendo con la linea [[l:Q:e4d5 e6d5 f1b5 b8c6 d4c5]], il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:2]]. La risposta migliore è [[l:Q:e4d5]] [[f:3]], che prende il pedone in d5 [[f:4]]. Dopo [[l:P:c7c5]] il vantaggio del Bianco è chiaro [[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:c7c5]] si gioca nel 24,5% dei casi [[f:6]].
  - Fatti: [1] {"minCp":92,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"perdita","uci":"c7c5"} [2] {"base":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","line":["e4d5","e6d5","f1b5","b8c6","d4c5"],"points":1,"side":"w","type":"materiale"} [3] {"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4d5"} [4] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4d5"} [5] {"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"level":3,"percent":24.454076887915136,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"c7c5"}
- Avversario: **Nf6** (22.1%, 69965 partite, solida)
  - Base (mossa): Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il pedone in d5, sotto il tiro del cavallo in c3, riceve la difesa del cavallo in f6 [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa e4 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Francese Classica» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8b4]], è quasi allo stesso livello [[f:6]][[f:7]]. Tra giocatori da 1000 a 1399 [[l:P:g8f6]] si vede nel 16,3% delle partite [[f:8]]. Aspettati [[l:Q:e4e5]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 54,9% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"c3","casa":"d5","chi":"n","con":"n","da":"f6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"a1e7395ef2","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":16.280708819975835,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":54.90922844175492,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [10] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"}
- Avversario: **dxe4** (21.8%, 69084 partite, solida)
  - Base (mossa): Il Nero prende in e4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero prende in e4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa dà più spazio alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Francese Rubinstein» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:d5e4]] si gioca nel 21,8% dei casi [[f:7]]. Aspettati [[l:Q:c3e4]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 79,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5e4"} [3] {"openingId":"a6caea72eb","pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d5e4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":21.778289172958402,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d5e4"} [8] {"level":3,"percent":79.7525741509144,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [9] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3e4"}
- Avversario: **Bb4** (20.4%, 64829 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Francese Winawer» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Francese Winawer» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:f8b4]] si gioca nel 20,4% dei casi [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:e4e5]], compare nel 30,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8b4"} [3] {"openingId":"86230a09b8","pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"f8b4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":20.43692763583059,"pos":"rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":3,"percent":30.77819162796401,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [9] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"}

## Posizione 29: 1. e4 c6 2. d4 d5 3. Nd2

- FEN: `rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.09: dxe4 Nxe4 Bf5 Ng3 Bg6 Nf3 Nd7 h4 h6 Bf4
  - +0.41: Qc7 Ngf3 dxe4 Nxe4 Nf6 Bd3 Nxe4 Bxe4 Bg4 Qe2
  - +0.50: a5 Ngf3 dxe4 Nxe4 Nf6 Bd3 Nxe4 Bxe4 g6 h3
- Fascia: 45736 partite; vince il Bianco 54.4%, patta 4.1%, vince il Nero 41.5%
- Mosse più giocate: dxe4 72.2%, Nf6 7.8%, e6 6.7%, c5 3.0%, g6 2.1%
- Avversario: **dxe4** (72.2%, 33035 partite, solida)
  - Base (mossa): Il Nero prende in e4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero prende in e4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d5, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:d8c7]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d5e4]] compare nel 72,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d2e4]], compare nel 99,7% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5e4"} [3] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5e4"} [5] {"a":"d5e4","b":"d8c7","distacco":"piccolo","pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":72.22975336715061,"pos":"rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5e4"} [7] {"level":3,"percent":99.70931992975231,"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d2e4"} [8] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d2e4"}

## Posizione 30: 1. e4 d5 2. exd5 Qxd5 3. Nc3

- FEN: `rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.62: Qa5 d4 Nf6 Nf3 Bf5 Ne5 c6 Bc4 e6 g4
  - +0.64: Qd6 Nf3 Nf6 d4 g6 Be2 a6 Be3 Bg7 Qd2
  - +0.67: Qd8 d4 Nf6 Nf3 e6 Bg5 Be7 Qd3 Nbd7 O-O-O
  - +0.93: Qe5+ Be2 Bg4 d4 Bxe2 Ngxe2 Qa5 b4 Qh5 Qd3
  - +1.01: Qd7 Nf3 e6 d4 Nc6 Bd3 Nb4 Bc4 Nf6 O-O
- Fascia: 1479053 partite; vince il Bianco 51.6%, patta 4.5%, vince il Nero 43.9%
- Mosse più giocate: Qa5 39.1%, Qd8 33.1%, Qe6+ 10.8%, Qe5+ 10.6%, Qd6 4.2%
- Avversario: **Qa5** (39.1%, 577784 partite, solida)
  - Base (mossa): La donna si toglie dall'attacco del cavallo in c3: in a5 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinava, linea principale» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: La donna si toglie dall'attacco del cavallo in c3: in a5 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinava, linea principale» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d5d6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:d5a5]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 27,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:g1f3]], compare nel 41,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"c3","con":"n","da":"d5","pezzo":"q"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5a5"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"a5","pezzo":"q"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5a5"} [3] {"openingId":"33cef29365","pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5a5"} [6] {"a":"d5a5","b":"d5d6","distacco":"minimo","pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":27.625969547152284,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5a5"} [8] {"level":2,"percent":41.181709443587785,"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}
- Avversario: **Qd8** (33.1%, 490288 partite, solida)
  - Base (mossa): La donna si toglie dall'attacco del cavallo in c3: in d8 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Valencian Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: La donna si toglie dall'attacco del cavallo in c3: in d8 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Valencian Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:d5a5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:d5d8]] si gioca nel 33,1% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:g1f3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 41,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d2d4]] [[f:9]], che occupa la casa d4 al centro [[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d8","attaccante":"c3","con":"n","da":"d5","pezzo":"q"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5d8"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"d8","pezzo":"q"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5d8"} [3] {"openingId":"7f269803a3","pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5a5"} [6] {"a":"d5a5","b":"d5d8","distacco":"minimo","pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":3,"percent":33.14877830611885,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"d5d8"} [8] {"level":3,"percent":41.84331308200462,"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [10] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d2d4"}

## Posizione 31: 1. e4 d5 2. exd5 Nf6 3. d4

- FEN: `rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.66: Qxd5 Nc3 Qa5 Nf3 Bf5 Ne5 c6 Bc4 e6 g4
  - +0.69: Bg4 f3 Bd7 c4 c6 Nc3 cxd5 cxd5 e6 dxe6
  - +0.77: Nxd5 Nf3 e6 c4 Nf6 Be2 c5 O-O cxd4 Nxd4
  - +0.90: c6 dxc6 Nxc6 Nf3 Bg4 Be2 Bxf3 Bxf3 Nxd4 Bxb7
  - +1.07: c5 dxc5 Qxd5 Qxd5 Nxd5 Bc4 e6 Bxd5 exd5 Be3
- Fascia: 91776 partite; vince il Bianco 52.5%, patta 4.2%, vince il Nero 43.3%
- Mosse più giocate: Nxd5 62.2%, Qxd5 13.1%, Bg4 11.6%, e6 5.0%, c6 4.2%
- Avversario: **Nxd5** (62.2%, 57045 partite, solida)
  - Base (mossa): Con la presa del pedone in d5 il materiale dei due colori torna uguale [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Marshall Variation» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Con la presa del pedone in d5 il materiale dei due colori torna uguale [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Marshall Variation» [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi preferisce [[l:P:d8d5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f6d5]] compare nel 62,2% delle partite [[f:6]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 47,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"f6d5"} [2] {"openingId":"d1846d1f25","pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"nome"} [3] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"d8d5"} [5] {"a":"d8d5","b":"f6d5","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":62.1567730125523,"pos":"rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d5"} [7] {"level":3,"percent":47.3015873015873,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 32: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O
  - -0.06: Bc4 Bb4+ c3 dxc3 O-O Nf6 e5 d5 exf6 dxc4
  - -0.25: c3 dxc3 Nxc3 Bb4 Bd3 d6 O-O Bxc3 bxc3 Nf6
  - -0.31: Nbd2 Be7 Nb3 Nf6 Bd3 d5 e5 Ne4 O-O Bg4
- Fascia: 1846885 partite; vince il Bianco 52.7%, patta 4.2%, vince il Nero 43.1%
- Mosse più giocate: Nxd4 56.5%, Bc4 25.8%, Ng5 10.5%, c3 6.2%, Bb5 0.3%
- La tua mossa: **Nxd4** (regola: identita)
  - Base (mossa): Il tuo cavallo prende il pedone in d4 e il materiale torna uguale [[f:1]]. Attenzione: il Nero può riprendere sulla stessa casa [[f:1]].
  - Approfondita: Ecco il cavallo al centro, al posto del pedone nero [[f:1]]. Lasciando f3, apre la strada alla donna in d1 [[f:2]]. L'alternativa [[l:P:f1c4]] resta poco indietro [[f:3]][[f:4]]. Il Nero può rispondere con [[l:Q:g8f6]], che attacca il pedone in e4 [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [4] {"a":"f3d4","b":"f1c4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 33: 1. e4 e5 2. Nf3 Nc6 3. d4 d6

- FEN: `r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 58, fonte `lichess-eval-archive`:
  - +0.67: d5 Nce7 c4 g6 c5 f5 Nc3 Nf6 Bb5+ Kf7
  - +0.64: Nc3 Nf6 Bb5 exd4 Nxd4 Bd7 Bxc6 bxc6 Qf3 Bg4
  - +0.54: Bb5 exd4 Nxd4 Bd7 Nc3 g6 Bxc6 bxc6 Bf4 Bg7
- Fascia: 229403 partite; vince il Bianco 55.2%, patta 4.8%, vince il Nero 40.0%
- Mosse più giocate: dxe5 37.0%, d5 35.9%, Bc4 10.0%, Bb5 9.2%, Ng5 2.4%
- La tua mossa: **d5** (regola: punizione)
  - Base (mossa): Il pedone in d5 attacca il cavallo in c6, che vale più del pedone [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in d5 attacca il cavallo in c6, che vale più del pedone [[f:1]]. Ora l'alfiere in c8 non ha più libera la casa e6, controllata dal pedone in d5 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b1c3]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:d4d5]] compare nel 33,4% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori sotto i 1000 è [[l:Q:c6b4]], che compare nel 29,9% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c6b8]] [[f:8]], che mette al sicuro il cavallo [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c6","con":"p","da":"d5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"} [2] {"kind":"controlla-casa","params":{"casa":"e6","chi":"c8","da":"d5","pezzo":"b"},"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4d5"} [3] {"pos":"r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4d5"} [5] {"a":"d4d5","b":"b1c3","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":33.40551154627251,"pos":"r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4d5"} [7] {"level":1,"percent":29.927743914745893,"pos":"r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6b4"} [8] {"pos":"r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c6b8"} [9] {"kind":"mette-in-salvo","params":{"a":"b8","attaccante":"d5","con":"p","da":"c6","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c6b8"}

## Posizione 34: 1. e4 e5 2. Nf3 d6 3. d4 exd4

- FEN: `rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.45: Nxd4 Nf6 Nc3 Be7 g3 O-O Bg2 a5 O-O a4
  - +0.35: Qxd4 Nf6 Nc3 Nc6 Bb5 Be7 Bf4 O-O Qd2 Nh5
  - +0.28: Bc4 Nf6 Nxd4 Be7 Nc3 O-O O-O c6 a4 d5
- Fascia: 416981 partite; vince il Bianco 51.1%, patta 4.7%, vince il Nero 44.2%
- Mosse più giocate: Nxd4 70.4%, Qxd4 14.4%, Bc4 8.5%, c3 3.8%, Ng5 2.5%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d1d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:f3d4]] compare nel 65,7% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:g8f6]], compare nel 32,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"openingId":"a6cb63d468","pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [6] {"a":"f3d4","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":65.66757673752849,"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"level":2,"percent":32.16692900674012,"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 35: 1. e4 e5 2. Nf3 d6 3. d4 Bg4

- FEN: `rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.98: dxe5 Nc6 exd6 Bxd6 h3 Bh5 Nc3 Qd7 Be3 O-O-O
  - +0.87: Be3 a6 Be2 Nc6 d5 Nb8 Qd3 g6 Qb3 b6
  - +0.79: Nc3 Nd7 Be3 Be7 h3 Bxf3 Qxf3 Bf6 O-O-O exd4
  - +0.78: h3 Bxf3 gxf3 a6 h4 exd4 Qxd4 Nc6 Qe3 Be7
  - +0.58: Bc4 Nd7 h3 Bh5 Nc3 c6 Be3 Ngf6 Qe2 b5
  - +0.57: Be2 Nd7 Nc3 c6 h3 Bxf3 Bxf3 exd4 Qxd4 Qb6
  - +0.55: c3 Nd7 Be3 Be7 h3 Bh5 Nbd2 Ngf6 Qc2 Bg6
  - +0.55: Qd3 Nd7 Nc3 Be7 h3 Bxf3 gxf3 c6 Be3 exd4
  - +0.48: d5 Nd7 Be3 Be7 h3 Bh5 Nbd2 Bg6 Bd3 Ngf6
  - +0.38: a3 Nf6 dxe5 Nxe4 b4 d5 c4 c6 cxd5 cxd5
- Fascia: 145508 partite; vince il Bianco 54.4%, patta 4.9%, vince il Nero 40.7%
- Mosse più giocate: dxe5 54.2%, Be2 17.0%, d5 8.1%, h3 7.7%, Bc4 6.7%
- La tua mossa: **dxe5** (regola: punizione)
  - Base (mossa): Il Bianco prende in e5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Bianco prende in e5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1e3]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:d4e5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 54,2% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:g4f3]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 77,6% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b8c6]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4e5"} [3] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P1b1/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4e5"} [5] {"a":"d4e5","b":"c1e3","distacco":"minimo","pos":"rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":54.180526156637434,"pos":"rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [7] {"level":3,"percent":77.55173976534569,"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P1b1/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4f3"} [8] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P1b1/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [9] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P1b1/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"}

## Posizione 36: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.47: Nxc6 bxc6 Nc3 Rb8 Be2 Bb4 a3 Bxc3 dxc3 Qe7
  - +0.70: d4 Qe7 Nc3 Nxe5 dxe5 Qxe5 f4 Qe6 Qd4 b6
  - +0.06: Nf3 Nxe4 Nc3 Nxc3 dxc3 Bc5 b4 Be7 Bd3 O-O
  - 0.00: Ng4 Nxg4 Qxg4 d5 Qf3 Bd6 Nc3 Nb4 Bb5+ Bd7
  - -0.11: f4 Nxe5 fxe5 Nxe4 Qf3 Ng5 Qg3 Ne6 d4 Nxd4
- Fascia: 174760 partite; vince il Bianco 45.3%, patta 3.3%, vince il Nero 51.3%
- Mosse più giocate: Nxc6 82.9%, Nf3 7.2%, d4 5.7%, Nxf7 2.4%, Bc4 0.4%
- La tua mossa: **Nxc6** (regola: punizione)
  - Base (mossa): Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:2]].
  - Approfondita: Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d2d4]], che resta più indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e5c6]] compare nell'82,9% delle partite [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:d7c6]], compare nel 98,9% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"e5c6"} [2] {"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"e5c6"} [4] {"a":"e5c6","b":"d2d4","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":82.91657129777981,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"e5c6"} [6] {"level":3,"percent":98.93269635694611,"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7c6"} [7] {"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7c6"}

## Posizione 37: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6

- FEN: `r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.39: Bxc6 dxc6 O-O Bg7 d3 Nf6 h3 O-O Nc3 Ne8
  - +0.32: O-O Bg7 Bxc6 dxc6 d3 Nf6 h3 O-O Nc3 b6
  - +0.20: d3 Bg7 O-O Nf6 Bxc6 bxc6 Re1 O-O e5 Nd5
- Fascia: 42599 partite; vince il Bianco 48.3%, patta 4.6%, vince il Nero 47.2%
- Mosse più giocate: Bxc6 44.6%, O-O 24.4%, Nc3 8.1%, c3 8.1%, d4 7.7%
- La tua mossa: **Bxc6** (regola: migliore)
  - Base (mossa): Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e1g1]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:b5c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 44,6% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:b7c6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 78,1% delle partite [[f:7]]. L'analisi risponde con [[l:Q:d7c6]] [[f:8]], che prende l'alfiere in c6 senza che si possa riprendere [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"b","da":"c6","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [3] {"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"} [5] {"a":"b5c6","b":"e1g1","distacco":"minimo","pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":44.60433343505716,"pos":"r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [7] {"level":3,"percent":78.10822191809665,"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"} [9] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"}

## Posizione 38: 1. e4 c5 2. Nf3 Nc6 3. Bb5 a6

- FEN: `r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.62: Bxc6 bxc6 O-O e6 e5 Ne7 d3 Nf5 Nc3 Be7
  - 0.00: Be2 Nf6 Nc3 e5 d3 Be7 O-O d6 Nd5 O-O
  - -0.28: Bd3 g6 c3 e5 Bc2 Bg7 d3 Nge7 a3 d5
- Fascia: 41761 partite; vince il Bianco 50.8%, patta 4.4%, vince il Nero 44.7%
- Mosse più giocate: Bxc6 87.0%, Ba4 7.2%, Bc4 3.9%, Be2 1.4%, Bd3 0.3%
- La tua mossa: **Bxc6** (regola: migliore)
  - Base (mossa): Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con l'alfiere (l'avversario può riprendere): da lì l'alfiere difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:b5e2]], la differenza è sensibile [[f:4]][[f:5]]. [[l:P:b5c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'87% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:b7c6]], che compare nel 76% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d7c6]] [[f:8]], che prende l'alfiere in c6 senza che si possa riprendere [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"b","da":"c6","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"b5c6"} [3] {"pos":"r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"b5c6"} [5] {"a":"b5c6","b":"b5e2","distacco":"sensibile","pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":86.97349201408012,"pos":"r1bqkbnr/1p1ppppp/p1n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"b5c6"} [7] {"level":3,"percent":76.01894690460453,"pos":"r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"pos":"r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"} [9] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"d7c6"}

## Posizione 39: 1. e4 c5 2. Nf3 Nc6 3. Bb5 e6

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.31: O-O Nge7 Re1 Ng6 c3 Be7 d4 cxd4 cxd4 d5
  - +0.28: Bxc6 bxc6 b3 f6 O-O d6 c3 Ne7 Qc2 d5
  - +0.13: c3 d5 exd5 Qxd5 O-O Bd7 d3 Nf6 Re1 a6
- Fascia: 38377 partite; vince il Bianco 49.3%, patta 4.2%, vince il Nero 46.5%
- Mosse più giocate: Bxc6 46.1%, O-O 25.0%, Nc3 7.7%, d4 7.5%, c3 6.6%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b5c6]], che però è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:e1g1]] compare nel 25% delle partite tra giocatori da 1400 a 1799 [[f:5]]. Aspettati [[l:Q:g8e7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 31,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"b5c6","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":24.9915313859864,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"e1g1"} [6] {"level":3,"percent":31.61135462325193,"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"g8e7"} [7] {"pos":"r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"g8e7"}

## Posizione 40: 1. e4 c5 2. Nf3 Nc6 3. Bb5 d6

- FEN: `r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.37: O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4 Nxd4 Rc8
  - +0.23: d4 cxd4 Nxd4 Bd7 Nc3 Rc8 Be3 Nf6 Be2 g6
  - +0.17: Bxc6+ bxc6 O-O e5 c3 Nf6 Re1 Be7 d4 cxd4
  - +0.16: Qe2 e5 c3 Ne7 d4 exd4 cxd4 a6 Bxc6+ Nxc6
  - +0.13: c3 Nf6 Qe2 Bg4 d4 cxd4 cxd4 d5 exd5 Nxd5
- Fascia: 46320 partite; vince il Bianco 48.9%, patta 4.9%, vince il Nero 46.2%
- Mosse più giocate: Bxc6+ 39.0%, O-O 21.9%, d4 18.2%, Nc3 6.9%, c3 4.9%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g1 e la torre gli si mette accanto, in f1 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. Mettere presto il re al riparo è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1400 a 1799 [[l:P:e1g1]] si vede nel 21,9% delle partite [[f:5]]. Aspettati [[l:Q:c8d7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 37,4% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d2d4","distacco":"minimo","pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":21.884715025906736,"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"frequenza","uci":"e1g1"} [6] {"level":3,"percent":37.390188530253674,"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"c8d7"} [7] {"pos":"r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"c8d7"}

## Posizione 41: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.14: d4 cxd4 Nxd4 a6 Be3 e5 Nb3 Be7 f3 Be6
  - +0.02: Be2 e5 Bc4 Be7 d3 O-O Bg5 Ne8 Bxe7 Qxe7
  - 0.00: a3 a6 d4 cxd4 Nxd4 e5 Nb3 Be6 Be3 Be7
  - 0.00: Bc4 a6 d4 cxd4 Nxd4 e6 a4 Be7 Be3 O-O
  - 0.00: Bb5+ Bd7 a4 a6 Be2 Nc6 d4 cxd4 Nxd4 g6
- Fascia: 52179 partite; vince il Bianco 42.7%, patta 4.7%, vince il Nero 52.5%
- Mosse più giocate: d4 31.9%, Bc4 31.5%, Bb5+ 13.9%, d3 8.9%, h3 4.0%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1e2]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:d2d4]] si vede nel 24% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:c5d4]], compare nel 73,7% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"f1e2","distacco":"minimo","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":23.977866584691053,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [8] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 42: 1. e4 c5 2. Nf3 d6 3. Nc3 Nc6

- FEN: `r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.41: d4 cxd4 Nxd4 Nf6 Bg5 Bd7 Nxc6 bxc6 Bc4 h6
  - +0.19: Bc4 e5 d3 Be7 Nd2 Nf6 Nf1 Bg4 Qd2 Nd7
  - +0.15: h3 Nf6 d4 cxd4 Nxd4 e5 Nxc6 bxc6 Bd3 Be7
- Fascia: 81923 partite; vince il Bianco 44.6%, patta 4.6%, vince il Nero 50.8%
- Mosse più giocate: Bb5 30.4%, d4 27.8%, Bc4 23.3%, d3 5.5%, h3 4.3%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. Lasciando d2, la mossa dà più spazio all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f1c4]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:d2d4]] si vede nel 27,8% delle partite [[f:7]]. Aspettati [[l:Q:c5d4]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'89,7% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"r1bqkbnr/pp2pppp/2np4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"f1c4","distacco":"piccolo","pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":27.840777315283866,"pos":"r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [8] {"level":3,"percent":89.73223787833639,"pos":"r1bqkbnr/pp2pppp/2np4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [9] {"pos":"r1bqkbnr/pp2pppp/2np4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"}

## Posizione 43: 1. e4 c5 2. Nf3 e6 3. d4 cxd4

- FEN: `rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.29: Nxd4 Nc6 Nc3 a6 Nxc6 bxc6 Bd3 d5 O-O Nf6
  - +0.07: Be2 Bb4+ Bd2 Bc5 c3 dxc3 Nxc3 Nc6 O-O d5
  - 0.00: Qxd4 Nc6 Qd1 Bc5 Bd3 Nf6 O-O d6 h3 O-O
- Fascia: 231510 partite; vince il Bianco 46.7%, patta 4.2%, vince il Nero 49.1%
- Mosse più giocate: Nxd4 86.0%, Qxd4 9.1%, c3 2.9%, Bc4 1.1%, Ng5 0.3%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:f1e2]], resta poco indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f3d4]] compare nell'86% delle partite [[f:6]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 35,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"f1e2","distacco":"piccolo","pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":86.04682303140252,"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":3,"percent":35.29817925278816,"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"pos":"rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 44: 1. e4 e6 2. d4 d5 3. Nc3 c5

- FEN: `rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.21: exd5 exd5 Bb5+ Nc6 dxc5 Nf6 Be3 Be7 h3 O-O
  - +1.20: Bb5+ Nc6 exd5 exd5 dxc5 Nf6 Be3 Be7 h3 O-O
  - +0.63: Nf3 cxd4 Bg5 Be7 Bxe7 Qxe7 Nxd4 Nc6 exd5 exd5+
  - +0.42: Nge2 Nf6 exd5 exd5 Bg5 Nc6 Bxf6 gxf6 g3 Bg4
- Fascia: 79352 partite; vince il Bianco 53.8%, patta 4.0%, vince il Nero 42.2%
- Mosse più giocate: exd5 29.2%, Nf3 28.9%, dxc5 12.4%, Be3 10.1%, Bb5+ 8.2%
- La tua mossa: **exd5** (regola: punizione)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1b5]], è quasi allo stesso livello [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e4d5]] compare nel 29,2% delle partite [[f:5]]. Aspettati [[l:Q:e6d5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'87,2% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4d5"} [2] {"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4d5"} [4] {"a":"e4d5","b":"f1b5","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":29.22295594313943,"pos":"rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [6] {"level":3,"percent":87.15971743625086,"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [7] {"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e6d5"}

## Posizione 45: 1. e4 e6 2. d4 d5 3. Nc3 Nf6

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.32: e5 Nfd7 f4 c5 Nf3 Nc6 Be3 a6 Ne2 Be7
  - +0.19: Bg5 dxe4 Nxe4 Nbd7 Nf3 h6 Bxf6 Nxf6 Bd3 Nxe4
  - 0.00: Qd3 c5 exd5 exd5 Bg5 cxd4 Qxd4 Be7 Bb5+ Nc6
  - 0.00: exd5 exd5 h3 Bd6 Bd3 O-O Nf3 Re8+ Ne2 c5
  - 0.00: Bd3 c5 Nf3 c4 e5 cxd3 exf6 dxc2 Qxc2 gxf6
- Fascia: 90452 partite; vince il Bianco 47.2%, patta 4.1%, vince il Nero 48.8%
- Mosse più giocate: e5 60.4%, Bg5 19.5%, Bd3 6.6%, exd5 5.8%, f3 2.7%
- La tua mossa: **e5** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in e5 mette sotto tiro il cavallo in f6, che vale più del pedone [[f:1]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Classical Variation, Steinitz Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con questa mossa il pedone in e5 mette sotto tiro il cavallo in f6, che vale più del pedone [[f:1]]. Ora l'alfiere in f8 non ha più libera la casa d6, controllata dal pedone in e5 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Classical Variation, Steinitz Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1g5]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:e4e5]] compare nel 54,9% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:f6d7]], compare nel 51,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"controlla-casa","params":{"casa":"d6","chi":"f8","da":"e5","pezzo":"b"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"openingId":"22f762ec32","pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"} [6] {"a":"e4e5","b":"c1g5","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":54.90922844175492,"pos":"rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"level":2,"percent":51.24592721765867,"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d7"} [9] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d7"}

## Posizione 46: 1. e4 e6 2. d4 d5 3. Nc3 dxe4

- FEN: `rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.36: Nxe4 Nd7 c3 Ngf6 Bd3 Nxe4 Bxe4 Nf6 Bc2 Bd7
  - -0.47: a3 Nf6 Bg5 Be7 Nge2 Nbd7 Ng3 Nb6 Qd2 h6
  - -0.67: h4 Nc6 Nge2 f5 Bg5 Nf6 f3 exf3 gxf3 Bd6
- Fascia: 78084 partite; vince il Bianco 51.1%, patta 4.4%, vince il Nero 44.5%
- Mosse più giocate: Nxe4 79.8%, f3 17.1%, Bf4 0.8%, Bc4 0.6%, Be3 0.5%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:a2a3]], che resta più indietro [[f:3]][[f:4]]. [[l:P:c3e4]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 79,8% delle partite [[f:5]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:g8f6]]: la trovi nel 38,9% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:b8d7]] [[f:7]], che porta in gioco il cavallo [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c3e4"} [2] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c3e4"} [4] {"a":"c3e4","b":"a2a3","distacco":"sensibile","pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":79.7525741509144,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"c3e4"} [6] {"level":3,"percent":38.9200466011,"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"b8d7"} [8] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 47: 1. e4 e6 2. d4 d5 3. Nc3 Bb4

- FEN: `rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.40: e5 c5 a3 Ba5 Qg4 Ne7 dxc5 Bxc3+ bxc3 O-O
  - +0.15: exd5 exd5 Bd3 Nf6 a3 Bxc3+ bxc3 O-O Ne2 Re8
  - +0.08: Ne2 dxe4 a3 Bxc3+ Nxc3 Nc6 d5 exd5 Qxd5 Be6
  - 0.00: a3 Bxc3+ bxc3 dxe4 Qg4 Nf6 Qxg7 Rg8 Qh6 Bd7
  - 0.00: Qd3 dxe4 Qxe4 Nf6 Qh4 b6 Nf3 Bb7 Bd2 Nbd7
- Fascia: 65241 partite; vince il Bianco 49.7%, patta 4.3%, vince il Nero 46.1%
- Mosse più giocate: e5 30.8%, exd5 19.1%, Bd2 15.8%, Bd3 14.3%, a3 6.4%
- La tua mossa: **e5** (regola: migliore)
  - Base (mossa): Il pedone era sotto il tiro del pedone in d5: in e5 si mette al sicuro [[f:1]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone era sotto il tiro del pedone in d5: in e5 si mette al sicuro [[f:1]]. Il pedone in e5 controlla la casa d6: se l'alfiere in b4 si mette lì, può essere preso [[f:2]]. Con questa mossa si arriva alla posizione chiamata «French Defense: Winawer Variation, Advance Variation» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:e4d5]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:e4e5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 30,8% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c7c5]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 49,6% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:g8e7]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e5","attaccante":"d5","con":"p","da":"e4","pezzo":"p"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"controlla-casa","params":{"casa":"d6","chi":"b4","da":"e5","pezzo":"b"},"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4e5"} [3] {"openingId":"1a4a943f78","pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4e5"} [6] {"a":"e4e5","b":"e4d5","distacco":"piccolo","pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":30.77819162796401,"pos":"rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"level":3,"percent":49.60411910428911,"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [9] {"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"g8e7"} [10] {"kind":"sviluppa","params":{"a":"e7","da":"g8","pezzo":"n"},"pos":"rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8e7"}

## Posizione 48: 1. e4 c6 2. d4 d5 3. Nd2 dxe4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.31: Nxe4 Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O Ne2 Re8
  - -0.20: c3 Nf6 Ne2 Bf5 Ng3 e6 Qe2 Qd5 Qe3 c5
  - -0.26: Ne2 Nf6 c3 Bf5 Ng3 e6 Qe2 Qd5 Qe3 c5
- Fascia: 33026 partite; vince il Bianco 53.4%, patta 4.1%, vince il Nero 42.5%
- Mosse più giocate: Nxe4 99.7%, Bc4 0.1%, f3 0.0%, c3 0.0%, Ne2 0.0%
- La tua mossa: **Nxe4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Caro-Kann Defense: Main Line» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:c2c3]], la differenza è sensibile [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d2e4]] compare nel 99,7% delle partite [[f:7]]. Aspettati [[l:Q:c8f5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 50% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d2e4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d2e4"} [3] {"openingId":"375645c3b2","pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d2e4"} [6] {"a":"d2e4","b":"c2c3","distacco":"sensibile","pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":99.70931992975231,"pos":"rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d2e4"} [8] {"level":3,"percent":49.97327412524156,"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [9] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c8f5"}

## Posizione 49: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5

- FEN: `rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.57: Nf3 c6 d4 Bf5 Ne5 Nf6 Bc4 e6 g4 Bg6
  - +0.54: d4 Nf6 Nf3 Bf5 Ne5 c6 Bc4 e6 g4 Bg6
  - +0.40: Bc4 Nf6 Nf3 Bf5 d4 e6 Bd2 Bb4 a3 Bxc3
  - +0.34: a3 c6 d4 Nf6 Bd3 Bg4 Nf3 Bh5 O-O e6
  - +0.26: g3 Nf6 Nf3 e5 Bg2 Bb4 O-O O-O d3 Bxc3
- Fascia: 577466 partite; vince il Bianco 49.0%, patta 4.1%, vince il Nero 46.9%
- Mosse più giocate: Nf3 36.9%, d4 31.1%, Bc4 8.5%, d3 8.5%, b4 4.5%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:g1f3]] compare nel 41,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:g8f6]], compare nel 37,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"d2d4","distacco":"minimo","pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":41.181709443587785,"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":2,"percent":37.18608899458864,"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 50: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qd8

- FEN: `rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.58: d4 e6 Nf3 Be7 Bd3 Nf6 Bg5 Nc6 a3 Nd5
  - +0.57: Nf3 e6 d4 Be7 Bd3 Nf6 Bg5 Nc6 a3 Nd5
  - +0.26: a4 a6 d4 Nf6 Nf3 Nc6 h3 Nb4 Bc4 Bf5
- Fascia: 490009 partite; vince il Bianco 51.5%, patta 5.0%, vince il Nero 43.5%
- Mosse più giocate: Nf3 41.8%, d4 32.2%, Bc4 14.6%, d3 2.8%, Bb5+ 1.9%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d4 occupa il centro e controlla la casa e5 [[f:1]][[f:2]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:g1f3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:d2d4]] compare nel 32,2% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori da 1400 a 1799: compare nel 34% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e7e6]] [[f:9]], che controlla la casa d5 al centro [[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d2d4"} [4] {"pos":"rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"g1f3","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":32.21451034572834,"pos":"rnbqkbnr/ppp1pppp/8/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"d2d4"} [8] {"level":3,"percent":34.02647206657111,"pos":"rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7e6"} [10] {"kind":"controlla-centro","params":{"case":"d5","da":"e6","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7e6"}

## Posizione 51: 1. e4 d5 2. exd5 Nf6 3. d4 Nxd5

- FEN: `rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.53: Nf3 Bf5 Bd3 Bxd3 Qxd3 c6 c4 Nf6 O-O e6
  - +0.49: c4 Nf6 Nf3 c5 Nc3 cxd4 Qxd4 Qxd4 Nxd4 a6
  - +0.47: Be2 Bf5 Nf3 e6 O-O Be7 c4 Nb4 Nc3 Nc2
  - +0.25: Bc4 e6 Nf3 Be7 O-O O-O Be2 c5 c4 Nf6
  - +0.21: Bd3 Nc6 Bb5 e5 Nf3 exd4 O-O Be7 Nxd4 Bd7
- Fascia: 57015 partite; vince il Bianco 52.8%, patta 4.3%, vince il Nero 42.9%
- Mosse più giocate: Nf3 47.3%, c4 29.8%, Bc4 12.4%, Nc3 3.8%, c3 1.9%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c2c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:g1f3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 47,3% delle partite [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:c8g4]]: la trovi nel 39,4% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c8f5]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"c2c4","distacco":"minimo","pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":47.3015873015873,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":3,"percent":39.379096083633804,"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c8g4"} [8] {"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c8f5"} [9] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c8f5"}

## Posizione 52: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4

- FEN: `r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.06: Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O
  - +0.17: Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O
  - +0.17: Qf6 c3 Bc5 Be3 Nge7 Bc4 Ne5 Be2 Qg6 O-O
  - +0.36: Bb4+ c3 Bc5 Be3 Bb6 Nf5 Bxe3 Nxe3 d6 Bd3
  - +0.51: Be7 Nc3 Nf6 Bf4 d6 Qd2 Nxd4 Qxd4 a6 O-O-O
- Fascia: 1043295 partite; vince il Bianco 51.5%, patta 4.8%, vince il Nero 43.6%
- Mosse più giocate: Nxd4 44.1%, Bc5 20.8%, Nf6 11.6%, Qf6 6.5%, Ne5 4.1%
- Avversario: **Nxd4** (44.1%, 459702 partite, solida)
  - Base (mossa): Il Nero scambia il suo cavallo con il tuo in d4, e tu puoi riprenderlo [[f:1]]. La tua risposta è [[l:Q:d1d4]] [[f:2]].
  - Approfondita: Il cavallo in c6 prende il cavallo in d4 [[f:1]]. La tua mossa è [[l:Q:d1d4]]: la donna prende il cavallo e si piazza al centro [[f:2]]. Così il materiale torna uguale [[f:2]]. Per l'analisi il Nero aveva di meglio in [[l:P:g8f6]], di poco [[f:3]][[f:4]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c6d4"} [2] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkbnr/pppp1ppp/8/8/3nP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [4] {"a":"g8f6","b":"c6d4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"}
- Avversario: **Bc5** (20.8%, 216881 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in c5, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Classical Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in c5, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scotch Game: Classical Variation» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:f8c5]] si gioca nel 15,3% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:d4c6]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 54,9% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d4b3]] [[f:9]], che attacca l'alfiere in c5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"openingId":"a11dff06ca","pos":"r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"f8c5","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":15.290426962195502,"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"f8c5"} [8] {"level":2,"percent":54.85118904056727,"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [9] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4b3"} [10] {"kind":"attacca","params":{"casa":"c5","con":"n","da":"b3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4b3"}
- Avversario: **Nf6** (11.6%, 121443 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «Scotch Game: Schmidt Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:f8c5]], che però è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:g8f6]] compare nel 14,1% delle partite tra giocatori da 1000 a 1399 [[f:8]]. Aspettati soprattutto [[l:Q:d4c6]], la risposta più giocata del Bianco tra giocatori da 1000 a 1399: compare nel 55,8% delle partite [[f:9]]. L'analisi risponde con [[l:Q:b1c3]] [[f:10]], che difende il pedone in e4 [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"f2ef9c76fc","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"f8c5","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":14.12887103022385,"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":55.830388692579504,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [11] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"}
- Avversario: **Qf6** (6.5%, 68272 partite, solida)
  - Base (mossa): La donna in f6 tiene d'occhio le case d4 ed e5 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: La donna in f6 tiene d'occhio le case d4 ed e5 al centro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. La prima scelta dell'analisi è [[l:P:g8f6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. La mossa [[l:P:d8f6]] compare nel 6,5% delle partite tra giocatori da 1400 a 1799 [[f:5]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:d4c6]]: la trovi nel 47,9% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d4b5]] [[f:7]], che attacca il pedone in c7 [[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f6","pezzo":"q"},"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d8f6"} [2] {"pos":"r1b1kbnr/pppp1ppp/2n2q2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [4] {"a":"g8f6","b":"d8f6","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":3,"percent":6.543882602715436,"pos":"r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d8f6"} [6] {"level":3,"percent":47.90604726598702,"pos":"r1b1kbnr/pppp1ppp/2n2q2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [7] {"pos":"r1b1kbnr/pppp1ppp/2n2q2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4b5"} [8] {"kind":"attacca","params":{"casa":"c7","con":"n","da":"b5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1b1kbnr/pppp1ppp/2n2q2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4b5"}

## Posizione 53: 1. e4 e5 2. Nf3 Nc6 3. d4 d6 4. d5

- FEN: `r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.65: Nb8 Be3 Nf6 Bd3 g6 c4 Bg7 Nc3 O-O O-O
  - +0.69: Nce7 c4 b6 Nc3 g6 Be2 Bg7 h3 Nf6 Be3
  - +0.82: Nb4 Be3 Nf6 h3 c6 c3 Na6 Bxa6 bxa6 dxc6
  - +1.69: Nd4 Nxd4 exd4 Qxd4 Nf6 Nc3 Be7 b3 O-O Bb2
  - +2.82: g6 dxc6 bxc6 Bc4 Nf6 O-O Bg7 Re1 a5 b3
- Fascia: 82324 partite; vince il Bianco 54.1%, patta 4.1%, vince il Nero 41.8%
- Mosse più giocate: Nce7 62.1%, Nb8 14.7%, Nd4 11.8%, Nb4 6.8%, Na5 3.1%
- Avversario: **Nce7** (62.1%, 51157 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in d5: in e7 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in d5: in e7 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:c6b8]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:c6e7]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 40,2% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:b1c3]], che compare nel 32,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c2c4]] [[f:8]], che lasciando c2 apre la strada alla donna in d1 [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e7","attaccante":"d5","con":"p","da":"c6","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c6e7"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e7","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c6e7"} [3] {"pos":"r1bqkbnr/ppp1nppp/3p4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c6b8"} [5] {"a":"c6b8","b":"c6e7","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":40.20201253085248,"pos":"r1bqkbnr/ppp2ppp/2np4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6e7"} [7] {"level":2,"percent":32.65935338806936,"pos":"r1bqkbnr/ppp1nppp/3p4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"r1bqkbnr/ppp1nppp/3p4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [9] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/ppp1nppp/3p4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"}

## Posizione 54: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4

- FEN: `rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.50: Nf6 Nc3 Be7 Bf4 Nc6 Qd2 Nxd4 Qxd4 a6 O-O-O
  - +0.51: Be7 Nc3 Nf6 Bf4 Nc6 Qd2 O-O O-O-O Nxd4 Qxd4
  - +0.74: c5 Ne2 Be7 Nf4 a6 Nc3 Nf6 Be2 Nc6 Be3
  - +0.74: Nc6 Nc3 Nf6 Bb5 Bd7 Bxc6 bxc6 Qf3 Bg4 Qd3
  - +0.79: g6 Be3 Nf6 Nc3 Ng4 Bf4 Bg7 Qd2 Nc6 Nxc6
- Fascia: 293503 partite; vince il Bianco 51.3%, patta 4.8%, vince il Nero 43.9%
- Mosse più giocate: Nf6 30.0%, Be7 17.1%, c5 15.7%, Bd7 8.9%, Nc6 7.0%
- Avversario: **Nf6** (30.0%, 87970 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il Nero sviluppa il cavallo in f6, da dove controlla la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f8e7]], è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:g8f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 30% delle partite [[f:8]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:b1c3]], compare nel 73,6% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"66944f3d8b","pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [7] {"a":"g8f6","b":"f8e7","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":29.972436397583667,"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"level":3,"percent":73.59539162195067,"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 55: 1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5

- FEN: `rn1qkbnr/ppp2ppp/3p4/4P3/4P1b1/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.95: Nc6 exd6 Bxd6 h3 Bh5 Nc3 Qd7 Be3 O-O-O Bb5
  - +1.04: Nd7 exd6 Bxd6 Be2 Bxf3 Bxf3 Ngf6 g3 O-O O-O
  - +1.21: a6 exd6 Nc6 h3 Bxf3 Qxf3 Qxd6 Nc3 Nf6 Be3
  - +1.24: Qe7 Qd5 Nc6 Bb5 Qd7 Bxc6 bxc6 Qd4 f6 exd6
  - +1.46: h6 Nc3 Nc6 exd6 Bxd6 h3 Bh5 Be3 Qe7 Bb5
- Fascia: 79436 partite; vince il Bianco 57.1%, patta 5.0%, vince il Nero 37.8%
- Mosse più giocate: Bxf3 77.6%, Nc6 10.1%, dxe5 8.0%, Nd7 1.8%, Qe7 0.9%
- Avversario: **Bxf3** (77.6%, 61604 partite, solida)
  - Base (mossa): L'alfiere prende il cavallo in f3 e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]].
  - Approfondita: L'alfiere prende il cavallo in f3 e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:2]]. L'analisi preferisce [[l:P:b8c6]], e questa mossa resta poco indietro [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:g4f3]] compare nel 77,6% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d1f3]], compare nel 72,8% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f3","conto":"","pezzo":"b","preso":"n","riprende":"si"},"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P1b1/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g4f3"} [2] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5b2/PPP2PPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [3] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P1b1/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [4] {"a":"b8c6","b":"g4f3","distacco":"piccolo","pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P1b1/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [5] {"level":3,"percent":77.55173976534569,"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P1b1/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g4f3"} [6] {"level":3,"percent":72.79073920737747,"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5b2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1f3"} [7] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5b2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1f3"}

## Posizione 56: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6

- FEN: `r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.87: dxc6 d3 Qe7 Nc3 Be6 Be2 O-O-O Be3 g6 O-O
  - +2.06: bxc6 Nc3 Rb8 Be2 g6 d4 d6 Rb1 Bg7 f3
  - +8.30: d5 Nxd8 Bd6 Nc3 O-O d4 dxe4 Bg5 Rxd8 Bxf6
- Fascia: 144851 partite; vince il Bianco 44.3%, patta 3.3%, vince il Nero 52.4%
- Mosse più giocate: dxc6 98.9%, bxc6 0.9%, d6 0.1%, Bc5 0.1%, Nxe4 0.0%
- Avversario: **dxc6** (98.9%, 143305 partite, solida)
  - Base (mossa): Il Nero prende in c6 un cavallo con il pedone senza che l'avversario possa riprendere subito: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:5]].
  - Approfondita: Il Nero prende in c6 un cavallo con il pedone senza che l'avversario possa riprendere subito: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Petrov's Defense: Stafford Gambit Accepted» [[f:4]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:5]]. L'analisi la preferisce alla mossa [[l:P:b7c6]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. [[l:P:d7c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 98,9% delle partite [[f:8]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 36,4% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"p","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7c6"} [4] {"openingId":"878e6d86ce","pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7c6"} [7] {"a":"d7c6","b":"b7c6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":3,"percent":98.93269635694611,"pos":"r1bqkb1r/pppp1ppp/2N2n2/8/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d7c6"} [9] {"level":3,"percent":36.40350877192983,"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 57: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6 4. Bxc6

- FEN: `r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.53: dxc6 d3 Bg7 a4 a5 h3 b6 Na3 Nf6 Qe2
  - +0.54: bxc6 O-O Bg7 Re1 d6 e5 dxe5 Nxe5 Qc7 d4
  - +3.36: Nf6 Ba4 Nxe4 O-O Bg7 Re1 Nf6 d4 cxd4 Qxd4
  - +3.69: a6 Bd5 e6 Bc4 f5 exf5 gxf5 Be2 Nf6 d4
  - +3.86: f5 Ba4 a6 c4 fxe4 Ng5 Nf6 Nc3 b5 Bc2
- Fascia: 18998 partite; vince il Bianco 48.3%, patta 4.7%, vince il Nero 47.0%
- Mosse più giocate: bxc6 78.1%, dxc6 21.5%, Bg7 0.3%, b6 0.1%, a6 0.0%
- Avversario: **bxc6** (78.1%, 14839 partite, solida)
  - Base (mossa): Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c6 un alfiere con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. Lasciando b7, la mossa apre la strada all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi preferisce [[l:P:d7c6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:b7c6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 78,1% delle partite [[f:7]]. Aspettati [[l:Q:e1g1]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 32,4% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"b","riprende":"no"},"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"migliore","uci":"d7c6"} [6] {"a":"d7c6","b":"b7c6","distacco":"minimo","pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":78.10822191809665,"pos":"r1bqkbnr/pp1ppp1p/2B3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"level":3,"percent":32.40902376796026,"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [9] {"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"}

## Posizione 58: 1. e4 c5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6

- FEN: `r1bqkbnr/1p1ppppp/p1B5/2p5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.61: dxc6 O-O Qc7 a4 Nf6 d3 Bg4 a5 Nd7 Be3
  - +0.65: bxc6 O-O e6 d3 Ne7 e5 Nf5 Nc3 Be7 Ne4
  - +1.27: e6 Ba4 b5 Bb3 c4 Bxc4 bxc4 Qe2 Qc7 O-O
  - +2.86: f5 Bd5 e6 O-O exd5 exd5 Be7 Re1 d6 d4
  - +3.18: Nf6 Bd5 e6 Bb3 Nxe4 d3 Nf6 c4 b6 Nc3
- Fascia: 36312 partite; vince il Bianco 52.8%, patta 4.6%, vince il Nero 42.6%
- Mosse più giocate: bxc6 76.0%, dxc6 23.8%, b6 0.1%, b5 0.0%, a5 0.0%
- Fine della linea: copertura

## Posizione 59: 1. e4 c5 2. Nf3 Nc6 3. Bb5 e6 4. O-O

- FEN: `r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 52, fonte `lichess-eval-archive`:
  - +0.24: Nge7 d4 cxd4 Nxd4 Ng6 Be2 Be7 Be3 O-O c4
  - +0.36: Nd4 Nxd4 cxd4 c3 a6 Bd3 Bc5 b4 Ba7 Na3
  - +0.43: h6 Bxc6 bxc6 b3 Ne7 e5 Ng6 Na3 Be7 Nc4
  - +0.47: d6 Re1 Ne7 c3 a6 Bf1 d5 exd5 Nxd5 d4
  - +0.49: Qc7 Re1 Nge7 c3 a6 Bxc6 Nxc6 d4 Be7 d5
- Fascia: 9582 partite; vince il Bianco 53.0%, patta 4.0%, vince il Nero 42.9%
- Mosse più giocate: Nge7 31.6%, a6 20.5%, Nf6 17.4%, d5 10.3%, Be7 4.5%
- Fine della linea: copertura

## Posizione 60: 1. e4 c5 2. Nf3 Nc6 3. Bb5 d6 4. O-O

- FEN: `r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.39: Bd7 Re1 Nf6 c3 a6 Bf1 Bg4 h3 Bxf3 Qxf3
  - +0.48: e6 Re1 Ne7 d4 cxd4 Nxd4 Bd7 Bf1 Nxd4 Qxd4
  - +0.53: a6 Bxc6+ bxc6 e5 Bg4 exd6 e6 h3 Bh5 d7+
  - +0.55: Bg4 c3 a6 Bxc6+ bxc6 d4 cxd4 cxd4 e6 Nc3
  - +0.57: Qa5 c4 e5 a3 Nf6 b4 cxb4 d4 a6 Ba4
- Fascia: 10131 partite; vince il Bianco 52.5%, patta 4.5%, vince il Nero 43.0%
- Mosse più giocate: Bd7 37.4%, Nf6 17.8%, a6 16.8%, e5 9.2%, g6 8.0%
- Fine della linea: copertura

## Posizione 61: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: cxd4 Nxd4 a6 Bd3 e5 Nde2 Be7 O-O O-O Ng3
  - +1.15: Qa5 Bd2 cxd4 Nd5 Qd8 Nxf6+ gxf6 Nxd4 h5 Bb5+
  - +1.33: Nc6 d5 Nb8 a4 g6 h3 Bg7 Be2 O-O Bf4
  - +1.34: Nfd7 Be3 cxd4 Nxd4 Nc6 Qd2 a6 O-O-O e6 f4
  - +1.37: Qb6 Be3 Qa5 Qd2 cxd4 Nxd4 Nc6 Nb3 Qc7 O-O-O
- Fascia: 19017 partite; vince il Bianco 45.9%, patta 4.8%, vince il Nero 49.3%
- Mosse più giocate: cxd4 90.6%, Bg4 1.8%, Nc6 1.5%, g6 1.5%, b6 1.0%
- Avversario: **cxd4** (90.6%, 17224 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:d8a5]], che resta più indietro [[f:3]][[f:4]]. [[l:P:c5d4]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 73,7% delle partite [[f:5]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco tra giocatori da 1000 a 1399 (nel 78,6% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d4"} [2] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d4"} [4] {"a":"c5d4","b":"d8a5","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":73.68148378406383,"pos":"rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 62: 1. e4 c5 2. Nf3 d6 3. Nc3 Nc6 4. d4

- FEN: `r1bqkbnr/pp2pppp/2np4/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.41: cxd4 Nxd4 Nf6 Bg5 e6 Qd2 a6 O-O-O Be7 h4
  - +0.87: Nxd4 Nxd4 cxd4 Qxd4 Bd7 f4 Bc6 Be3 Nf6 O-O-O
  - +1.03: Nf6 d5 Nb8 Be2 g6 h3 Bg7 Bg5 O-O Qd2
  - +1.39: a6 dxc5 Nf6 cxd6 e5 Bg5 Bxd6 Qd3 Bb4 Qxd8+
  - +1.43: Bg4 d5 Nd4 Nxd4 Bxd1 Bb5+ Qd7 Bxd7+ Kxd7 Kxd1
- Fascia: 23491 partite; vince il Bianco 48.4%, patta 4.7%, vince il Nero 47.0%
- Mosse più giocate: cxd4 89.7%, Bg4 3.7%, Nf6 1.5%, b6 1.1%, g6 0.9%
- Fine della linea: copertura

## Posizione 63: 1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4

- FEN: `rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.40: Nc6 Nc3 Nf6 Nxc6 bxc6 e5 Nd5 Ne4 Qc7 f4
  - +0.41: Nf6 Nc3 Nc6 Nxc6 bxc6 e5 Nd5 Ne4 Qc7 f4
  - +0.43: a6 Bd3 Nc6 Nxc6 dxc6 f4 e5 f5 Nf6 Qe2
  - +0.53: d6 c4 Nf6 Nc3 Be7 Be3 O-O Be2 Nc6 O-O
  - +0.54: Qb6 Be3 a6 a3 Nf6 Nc3 Ng4 Bc1 Nc6 Qxg4
- Fascia: 199863 partite; vince il Bianco 47.1%, patta 4.3%, vince il Nero 48.6%
- Mosse più giocate: Nc6 35.3%, a6 24.8%, Nf6 16.2%, Bc5 9.3%, e5 3.3%
- Fine della linea: copertura

## Posizione 64: 1. e4 e6 2. d4 d5 3. Nc3 c5 4. exd5

- FEN: `rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +0.95: exd5 dxc5 Bxc5 Bb5+ Nd7 Qxd5 Qe7+ Ne4 Bb4+ Kf1
  - +1.56: Nf6 Bb5+ Bd7 dxe6 Bxb5 Nxb5 fxe6 dxc5 Qa5+ Nc3
  - +1.66: cxd4 Bb5+ Bd7 Qxd4 exd5 Bxd7+ Qxd7 Qxd5 Nf6 Qxd7+
- Fascia: 23216 partite; vince il Bianco 60.0%, patta 4.0%, vince il Nero 36.0%
- Mosse più giocate: exd5 87.2%, cxd4 11.6%, Nf6 0.6%, Nc6 0.1%, Qxd5 0.1%
- Avversario: **exd5** (87.2%, 20235 partite, solida)
  - Base (mossa): Il Nero prende in d5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando e6, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone controlla la casa e4 al centro [[f:1]][[f:2]]. Lasciando e6, la mossa dà più spazio all'alfiere in c8 [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:g8f6]], che resta più indietro [[f:5]][[f:6]]. [[l:P:e6d5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'87,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:d4c5]], compare nel 43,3% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d5","pezzo":"p"},"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e6d5"} [4] {"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e6d5"} [6] {"a":"e6d5","b":"g8f6","distacco":"sensibile","pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":87.15971743625086,"pos":"rnbqkbnr/pp3ppp/4p3/2pP4/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e6d5"} [8] {"level":3,"percent":43.30708661417323,"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4c5"} [9] {"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d4c5"}

## Posizione 65: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5

- FEN: `rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.39: Nfd7 f4 c5 Nf3 Nc6 Be3 a6 Ne2 Be7 c3
  - +0.66: Ng8 a3 b6 Nf3 c5 Bg5 Be7 h4 h6 Bf4
  - +0.68: Ne4 Nxe4 dxe4 Bc4 Qd7 c3 c5 Ne2 Nc6 O-O
  - +3.04: Be7 exf6 Bxf6 Nf3 c5 dxc5 O-O Be2 Nc6 O-O
  - +3.08: c5 exf6 gxf6 dxc5 Nc6 Nf3 Bxc5 Be2 h5 O-O
- Fascia: 54597 partite; vince il Bianco 47.1%, patta 4.0%, vince il Nero 48.9%
- Mosse più giocate: Nfd7 83.9%, Ne4 10.6%, Ng8 4.9%, Bb4 0.2%, Ng4 0.1%
- Avversario: **Nfd7** (83.9%, 45821 partite, solida)
  - Base (mossa): Il cavallo si toglie dall'attacco del pedone in e5: in d7 è al sicuro, e da lì controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco del pedone in e5: in d7 è al sicuro, e da lì controlla la casa e5 al centro [[f:1]][[f:2]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f6g8]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:f6d7]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 51,2% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:g1f3]], che compare nel 61,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f2f4]] [[f:9]], che difende il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"d7","attaccante":"e5","con":"p","da":"f6","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d7"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d7","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d7"} [3] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f6d7"} [4] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f6d7"} [6] {"a":"f6d7","b":"f6g8","distacco":"piccolo","pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":51.24592721765867,"pos":"rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f6d7"} [8] {"level":2,"percent":61.84830137907837,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f2f4"} [10] {"kind":"difende","params":{"attaccante":"d7","casa":"e5","chi":"n","con":"p","da":"f4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"}

## Posizione 66: 1. e4 e6 2. d4 d5 3. Nc3 dxe4 4. Nxe4

- FEN: `rnbqkbnr/ppp2ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.32: Nd7 Nf3 Ngf6 Nxf6+ Nxf6 Be3 Ng4 Bd2 c5 Bc3
  - +0.40: Bd7 Bd3 Bc6 Nf3 Nd7 c3 Be7 Bf4 Ngf6 Nxf6+
  - +0.41: Be7 Nf3 Nf6 Bd3 Nxe4 Bxe4 c5 c3 O-O O-O
  - +0.51: a6 Bd3 Nd7 Qe2 Ndf6 Nf3 Nxe4 Bxe4 Nf6 Bg5
  - +0.58: Nf6 Nxf6+ gxf6 Nf3 Nc6 Bc4 Ne7 O-O Bd7 Re1
- Fascia: 73818 partite; vince il Bianco 50.6%, patta 4.8%, vince il Nero 44.6%
- Mosse più giocate: Nf6 38.9%, Nd7 16.6%, Nc6 14.5%, Bd7 8.0%, Be7 6.0%
- Fine della linea: copertura

## Posizione 67: 1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5

- FEN: `rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.42: Ne7 a3 Bxc3+ bxc3 c5 Qg4 cxd4 Qxg7 Rg8 Qxh7
  - +0.42: c5 a3 Bxc3+ bxc3 Ne7 Qg4 cxd4 Qxg7 Rg8 Qxh7
  - +0.74: Bd7 a3 Bxc3+ bxc3 c5 Qg4 Qa5 Bd2 g6 dxc5
  - +0.75: Bf8 a3 b6 Nf3 h6 Ne2 c5 Nf4 Qd7 c3
- Fascia: 20587 partite; vince il Bianco 53.7%, patta 4.1%, vince il Nero 42.2%
- Mosse più giocate: c5 49.6%, Bxc3+ 15.3%, Ne7 15.3%, Nc6 8.0%, f6 3.5%
- Fine della linea: copertura

## Posizione 68: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4

- FEN: `rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.16: Bf5 Ng3 Bg6 h4 h6 Bf4 e6 Nf3 Nd7 Bd3
  - +0.29: Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O Qc2 Re8+ Ne2
  - +0.35: Nd7 Nf3 Ngf6 Nxf6+ Nxf6 c3 Bg4 h3 Bxf3 Qxf3
  - +0.43: h6 Bd3 Bf5 Ne2 e6 O-O Bxe4 Bxe4 Nf6 Bf3
  - +0.46: a5 Nf3 Nf6 Bd3 Bg4 Nxf6+ exf6 O-O Be7 Re1
- Fascia: 316173 partite; vince il Bianco 50.0%, patta 4.4%, vince il Nero 45.6%
- Mosse più giocate: Bf5 50.0%, Nf6 41.7%, Nd7 3.9%, e6 1.4%, e5 1.1%
- Avversario: **Bf5** (50.0%, 158002 partite, solida)
  - Base (mossa): L'alfiere esce in f5 e da lì attacca il cavallo in e4, che nessun pezzo protegge [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Caro-Kann Classica» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in f5 e da lì attacca il cavallo in e4, che nessun pezzo protegge [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Caro-Kann Classica» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g8f6]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori sotto i 1000 è la mossa più giocata qui: [[l:P:c8f5]] compare nel 44,6% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori sotto i 1000 è [[l:Q:f1d3]], che compare nel 32,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e4g3]] [[f:9]], che mette al sicuro il cavallo [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f5","da":"c8","pezzo":"b"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c8f5"} [2] {"kind":"attacca","params":{"casa":"e4","con":"b","da":"f5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"c8f5"} [3] {"openingId":"049a1762ed","pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c8f5"} [6] {"a":"c8f5","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":44.578705209834084,"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c8f5"} [8] {"level":1,"percent":32.72062663185379,"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4g3"} [10] {"kind":"mette-in-salvo","params":{"a":"g3","attaccante":"f5","con":"b","da":"e4","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4g3"}
- Avversario: **Nf6** (41.7%, 131911 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il cavallo in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il cavallo in e4, che nessun pezzo protegge [[f:1]]. Il Nero porta in gioco il cavallo: da f6 controlla la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi preferisce [[l:P:c8f5]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:g8f6]] compare nel 41,7% delle partite tra giocatori da 1400 a 1799 [[f:7]]. Aspettati [[l:Q:e4f6]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 55,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"c8f5"} [6] {"a":"c8f5","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":41.72114633444349,"pos":"rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq -","type":"frequenza","uci":"g8f6"} [8] {"level":3,"percent":55.46311534465368,"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4f6"} [9] {"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4f6"}

## Posizione 69: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. Nf3

- FEN: `rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.39: Nf6 d4 Bf5 Ne5 c6 Bc4 e6 g4 Bg6 h4
  - +0.44: c6 d4 Bf5 Bd2 Nf6 Bc4 Nbd7 Qe2 Qc7 O-O-O
  - +0.62: a6 d4 Nf6 Be2 g6 O-O Bg7 Re1 O-O Ne5
  - +0.66: g6 Bc4 Nf6 d4 Bg7 O-O O-O Bd2 Qb6 h3
  - +0.80: Bf5 b4 Qb6 Nd5 Qd6 Ne3 Bg6 Nc4 Qd8 g3
- Fascia: 216044 partite; vince il Bianco 47.9%, patta 4.1%, vince il Nero 48.0%
- Mosse più giocate: Nf6 39.5%, Bg4 26.8%, c6 14.1%, Bf5 8.1%, Nc6 4.2%
- Fine della linea: copertura

## Posizione 70: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qd8 4. d4

- FEN: `rnbqkbnr/ppp1pppp/8/8/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.51: e6 Nf3 Be7 Bc4 a6 O-O Nf6 a4 Nc6 Re1
  - +0.63: a6 g3 Nf6 Bg2 c6 h3 h6 Qd3 g6 Nf3
  - +0.64: Nf6 Nf3 e6 Bg5 Be7 Qd3 Nc6 O-O-O Nb4 Qd2
- Fascia: 161151 partite; vince il Bianco 53.3%, patta 5.0%, vince il Nero 41.6%
- Mosse più giocate: Nf6 34.0%, e6 21.0%, Bf5 14.1%, c6 12.2%, Nc6 6.1%
- Fine della linea: copertura

## Posizione 71: 1. e4 d5 2. exd5 Nf6 3. d4 Nxd5 4. Nf3

- FEN: `rnbqkb1r/ppp1pppp/8/3n4/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.52: Bf5 Bd3 Bxd3 Qxd3 c6 c4 Nf6 Nc3 e6 O-O
  - +0.58: e6 Be2 c5 c4 Nf6 O-O Nc6 Be3 a6 Qd2
  - +0.68: Nf6 Be2 e6 O-O c5 Nc3 a6 dxc5 Qxd1 Rxd1
- Fascia: 44097 partite; vince il Bianco 53.5%, patta 4.4%, vince il Nero 42.1%
- Mosse più giocate: Bg4 39.4%, Nc6 27.6%, Bf5 15.7%, e6 5.9%, g6 3.4%
- Fine della linea: copertura

## Posizione 72: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4

- FEN: `r1bqkbnr/pppp1ppp/8/8/3nP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 37, fonte `lichess-eval-archive`:
  - +0.53: Qxd4 Qf6 Qc4 Bd6 Nc3 Ne7 Nb5 O-O Nxd6 Qxd6
  - -2.97: Bc4 Ne6 Nc3 c6 Qe2 b5 Bxe6 dxe6 e5 Qc7
  - -3.10: Nc3 Nc6 Bc4 Nf6 Qe2 d6 f3 Be6 Bg5 Bxc4
  - -3.14: a3 Nc6 Nc3 Bc5 Bf4 d6 Qd2 Be6 O-O-O Nf6
  - -3.26: Be3 Nc6 a3 Be7 Nc3 Bf6 Bd2 Nge7 Qh5 d5
- Fascia: 459619 partite; vince il Bianco 54.8%, patta 5.2%, vince il Nero 40.0%
- Mosse più giocate: Qxd4 99.7%, Qd3 0.1%, Qd2 0.0%, Be3 0.0%, c3 0.0%
- La tua mossa: **Qxd4** (regola: identita)
  - Base (mossa): La tua donna prende il cavallo in d4 e il materiale torna uguale [[f:1]]. Dal centro controlla le case d5 ed e5 [[f:2]].
  - Approfondita: La tua donna prende il cavallo e si ritrova in piena scacchiera [[f:1]]. Da d4 guarda d5 ed e5 [[f:2]]. Il nome della posizione è «Scotch Game: Lolli Variation» [[f:3]]. L'analisi la preferisce a [[l:P:f1c4]], che resta più indietro [[f:4]][[f:5]]. Il Nero può scacciare la donna con [[l:Q:d8f6]]: attacca proprio la tua donna in d4 [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkbnr/pppp1ppp/8/8/3nP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"r1bqkbnr/pppp1ppp/8/8/3nP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"openingId":"41d703da54","pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pppp1ppp/8/8/3nP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1d4"} [5] {"a":"d1d4","b":"f1c4","distacco":"sensibile","pos":"r1bqkbnr/pppp1ppp/8/8/3nP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"migliore","uci":"d8f6"} [7] {"kind":"attacca","params":{"casa":"d4","con":"q","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"q"},"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d8f6"}

## Posizione 73: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5

- FEN: `r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.22: Nb3 Bb6 Qe2 d6 Nc3 a5 Be3 a4 Bxb6 axb3
  - +0.20: Be3 Qf6 c3 Nge7 Bb5 O-O O-O Bb6 a4 Qg6
  - +0.09: Nxc6 Qf6 Qf3 bxc6 Nc3 Bd4 Bd2 Qxf3 gxf3 d6
  - -0.02: Nf3 Nf6 Bd3 d5 exd5 Nxd5 O-O O-O Bg5 f6
  - -0.33: Nf5 d5 Nxg7+ Kf8 Nh5 Qh4 Ng3 Nf6 Be2 Be6
- Fascia: 220217 partite; vince il Bianco 49.9%, patta 4.4%, vince il Nero 45.7%
- Mosse più giocate: Nxc6 46.8%, Be3 37.8%, Nb3 6.7%, c3 4.6%, Nf5 2.2%
- La tua mossa: **Nb3** (regola: identita)
  - Base (mossa): Il cavallo in b3 attacca l'alfiere in c5, che nessun pezzo protegge, e controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in b3 attacca l'alfiere in c5, che nessun pezzo protegge, e controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:3]]. Questa mossa porta alla posizione chiamata «Scotch Game: Potter Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:c1e3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:d4b3]] compare nel 3,1% delle partite tra giocatori da 1000 a 1399 [[f:8]]. Aspettati [[l:Q:c5b6]]: è la risposta più giocata del Nero tra giocatori da 1000 a 1399 (nel 58,4% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c5","con":"n","da":"b3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4b3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"b3","pezzo":"n"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4b3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4b3"} [4] {"openingId":"7b6c5d1cfd","pos":"r1bqk1nr/pppp1ppp/2n5/2b5/4P3/1N6/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/4P3/1N6/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4b3"} [7] {"a":"d4b3","b":"c1e3","distacco":"minimo","pos":"r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":3.0591867251941536,"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d4b3"} [9] {"level":2,"percent":58.44647931796653,"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/4P3/1N6/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5b6"} [10] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/4P3/1N6/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5b6"}

## Posizione 74: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.10: Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O cxd5
  - +0.06: Nxc6 bxc6 Bd3 d5 Nc3 Bb4 exd5 O-O O-O cxd5
  - -0.18: Bb5 Nxe4 O-O Nxd4 Qxd4 Nc5 Re1+ Ne6 Nd2 Qg5
  - -0.23: Qd3 Bb4+ Bd2 Qe7 Nf5 Qxe4+ Qxe4+ Nxe4 Nxg7+ Kf8
  - -0.38: f3 Bc5 Nb3 Bb6 Nc3 a5 Bb5 Ne5 f4 Ng6
- Fascia: 122647 partite; vince il Bianco 45.9%, patta 4.9%, vince il Nero 49.2%
- Mosse più giocate: Nxc6 56.1%, Nc3 32.8%, Bg5 4.3%, e5 2.2%, f3 1.4%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in c3 difende il pedone in e4, che il cavallo in f6 attacca [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4c6]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:b1c3]] si vede nel 24,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399 è [[l:Q:c6d4]], che compare nel 45,3% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f8b4]] [[f:9]], che inchioda il cavallo in c3 al re [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d4c6","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":24.17744017265822,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [8] {"level":2,"percent":45.25369080146937,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [9] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [10] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"}

## Posizione 75: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Qf6

- FEN: `r1b1kbnr/pppp1ppp/2n2q2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 53, fonte `lichess-eval-archive`:
  - +0.23: Nb5 Bc5 Qe2 Bb6 N1c3 Nge7 Be3 Ba5 O-O-O a6
  - +0.22: c3 Bc5 Be3 Nge7 Bc4 Ne5 Be2 Qg6 O-O d6
  - +0.21: Nf3 Bb4+ c3 Bc5 Be2 h6 a4 a6 Na3 d6
  - +0.19: Ne2 Bc5 Nf4 Nge7 Nc3 O-O Be2 Nd4 O-O Nxe2+
  - +0.19: Be3 Bc5 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O d6
- Fascia: 69056 partite; vince il Bianco 50.1%, patta 4.1%, vince il Nero 45.8%
- Mosse più giocate: Nxc6 47.9%, Be3 34.9%, c3 7.2%, Nf3 3.8%, Nb5 2.7%
- La tua mossa: **Nb5** (regola: migliore)
  - Base (mossa): Il cavallo in b5 attacca il pedone in c7, che nessun pezzo protegge, e controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in b5 attacca il pedone in c7, che nessun pezzo protegge, e controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d4, la mossa apre la strada alla donna in d1 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c2c3]], è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:d4b5]] si gioca nel 2,7% dei casi [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:f8d6]], che compare nel 33,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f8c5]] [[f:9]], che attacca il pedone in f2 [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"c7","con":"n","da":"b5","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"r1b1kbnr/pppp1ppp/2n2q2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4b5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"b5","pezzo":"n"},"pos":"r1b1kbnr/pppp1ppp/2n2q2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4b5"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1b1kbnr/pppp1ppp/2n2q2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d4b5"} [4] {"pos":"r1b1kbnr/pppp1ppp/2n2q2/1N6/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1b1kbnr/pppp1ppp/2n2q2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d4b5"} [6] {"a":"d4b5","b":"c2c3","distacco":"minimo","pos":"r1b1kbnr/pppp1ppp/2n2q2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":2.678985171455051,"pos":"r1b1kbnr/pppp1ppp/2n2q2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d4b5"} [8] {"level":3,"percent":33.820346320346324,"pos":"r1b1kbnr/pppp1ppp/2n2q2/1N6/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [9] {"pos":"r1b1kbnr/pppp1ppp/2n2q2/1N6/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"f8c5"} [10] {"kind":"attacca","params":{"casa":"f2","con":"b","da":"c5","difensori":"non-ripresa","motivo":"scacco","perche":"senza-difesa","pezzo":"p"},"pos":"r1b1kbnr/pppp1ppp/2n2q2/1N6/4P3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f8c5"}

## Posizione 76: 1. e4 e5 2. Nf3 Nc6 3. d4 d6 4. d5 Nce7

- FEN: `r1bqkbnr/ppp1nppp/3p4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.72: c4 b6 Nc3 g6 Be2 Bg7 h3 Nf6 g4 O-O
  - +0.53: a4 g6 c4 f5 Nc3 Nf6 Bd3 Bg7 O-O O-O
  - +0.53: Bd3 g6 c4 f5 Nc3 Bg7 a4 Nf6 a5 O-O
  - +0.47: Nc3 g6 Bb5+ Bd7 Qd3 Bg7 a4 Nf6 Bg5 Nh5
  - +0.45: Be2 Nf6 Nfd2 h5 h4 g6 c4 Bh6 Nc3 c6
- Fascia: 60411 partite; vince il Bianco 51.8%, patta 4.2%, vince il Nero 44.0%
- Mosse più giocate: Nc3 29.1%, c4 23.4%, Bb5+ 13.6%, Bg5 8.5%, h3 6.0%
- La tua mossa: **c4** (regola: migliore)
  - Base (mossa): La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: La casa c2 si libera e si allunga la linea davanti alla donna in d1 [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:a2a4]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1000 a 1399 la mossa [[l:P:c2c4]] si gioca nel 14,1% dei casi [[f:5]]. Aspettati soprattutto [[l:Q:g8f6]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 29,9% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g7g6]] [[f:7]], che lasciando g7 apre la strada all'alfiere in f8 [[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkbnr/ppp1nppp/3p4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"c2c4"} [2] {"pos":"r1bqkbnr/ppp1nppp/3p4/3Pp3/2P1P3/5N2/PP3PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/ppp1nppp/3p4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"c2c4"} [4] {"a":"c2c4","b":"a2a4","distacco":"piccolo","pos":"r1bqkbnr/ppp1nppp/3p4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":14.093959731543624,"pos":"r1bqkbnr/ppp1nppp/3p4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"c2c4"} [6] {"level":2,"percent":29.92887956161828,"pos":"r1bqkbnr/ppp1nppp/3p4/3Pp3/2P1P3/5N2/PP3PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"r1bqkbnr/ppp1nppp/3p4/3Pp3/2P1P3/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g7g6"} [8] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"r1bqkbnr/ppp1nppp/3p4/3Pp3/2P1P3/5N2/PP3PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g7g6"}

## Posizione 77: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6

- FEN: `rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.49: Nc3 Be7 g3 O-O Bg2 Re8 O-O Bf8 h3 a5
  - +0.34: Bd3 g6 O-O Bg7 Bg5 O-O Nc3 c6 a4 Re8
  - +0.25: Qf3 d5 exd5 Qxd5 Qxd5 Nxd5 Bd2 Bd7 Nc3 Nxc3
  - +0.15: Qe2 Nc6 Nxc6 bxc6 Nc3 a5 Bf4 Be7 e5 dxe5
  - +0.13: Qd3 c5 Nf3 Be7 Nc3 O-O Bf4 Be6 O-O-O Nc6
- Fascia: 88708 partite; vince il Bianco 50.2%, patta 4.8%, vince il Nero 45.0%
- Mosse più giocate: Nc3 73.6%, Bd3 10.2%, Bg5 9.1%, Bc4 2.4%, f3 1.6%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in c3 [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in c3 [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1d3]], è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 73,6% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:f8e7]]: la trovi nel 49,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:b8c6]] [[f:9]], che porta in gioco il cavallo [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"f1d3","distacco":"minimo","pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":73.59539162195067,"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":3,"percent":49.25262278339987,"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [9] {"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [10] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b8c6"}

## Posizione 78: 1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3

- FEN: `rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5b2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.40: Qxf3 dxe5 Qb3 Nd7 Qxb7 Ngf6 Nd2 Bc5 f3 O-O
  - +0.87: gxf3 Nc6 Bb5 dxe5 Bxc6+ bxc6 Qxd8+ Rxd8 Nd2 Ne7
  - -2.82: Qd3 Bg4 Qg3 h5 Nc3 Nc6 Bb5 dxe5 Qxe5+ Qe7
- Fascia: 61593 partite; vince il Bianco 57.2%, patta 5.1%, vince il Nero 37.7%
- Mosse più giocate: Qxf3 72.8%, gxf3 27.0%, Be2 0.1%, exd6 0.1%, g3 0.0%
- La tua mossa: **Qxf3** (regola: migliore)
  - Base (mossa): Il Bianco prende in f3 un alfiere con la donna senza che l'avversario possa riprendere subito: da lì la donna difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]].
  - Approfondita: Il Bianco prende in f3 un alfiere con la donna senza che l'avversario possa riprendere subito: da lì la donna difende il pedone in e4, che prima nessun pezzo proteggeva [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]]. L'analisi la preferisce alla mossa [[l:P:g2f3]], che resta più indietro [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d1f3]] compare nel 72,8% delle partite [[f:6]]. Aspettati [[l:Q:d6e5]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 97,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f3","conto":"","pezzo":"q","preso":"b","riprende":"no"},"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5b2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1f3"} [2] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"q","da":"f3","pezzo":"p","stato":"scoperto"},"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5b2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1f3"} [3] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5Q2/PPP2PPP/RNB1KB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5b2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1f3"} [5] {"a":"d1f3","b":"g2f3","distacco":"sensibile","pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5b2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":72.79073920737747,"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5b2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1f3"} [7] {"level":3,"percent":97.59702191212858,"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5Q2/PPP2PPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d6e5"} [8] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5Q2/PPP2PPP/RNB1KB1R b KQkq -","type":"migliore","uci":"d6e5"}

## Posizione 79: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6

- FEN: `r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +1.42: Nc3 Be6 d4 Bb4 Qd3 O-O f3 b5 a3 Be7
  - +1.41: Qe2 Bc5 h3 O-O d3 Re8 g3 a5 Bg2 Qd6
  - +1.38: d3 Qe7 Qe2 Be6 Bd2 h5 a3 O-O-O Nc3 Kb8
  - +1.31: Qf3 Be6 Nc3 Qe7 Qe3 Ng4 Qe2 O-O-O h3 Nf6
  - +1.22: f3 Be6 Qe2 Bc5 c3 O-O d4 Be7 Qc2 c5
- Fascia: 143640 partite; vince il Bianco 44.0%, patta 3.3%, vince il Nero 52.6%
- Mosse più giocate: Nc3 36.4%, d3 34.8%, e5 16.5%, Bc4 3.7%, f3 2.2%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in c3 [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]].
  - Approfondita: Il pedone in e4, sotto il tiro del cavallo in f6, riceve la difesa del cavallo in c3 [[f:1]]. Il cavallo esce in c3 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d1e2]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 36,4% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:f8c5]]: la trovi nel 92% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c8e6]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"d1e2","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":36.40350877192983,"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/8/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"level":3,"percent":92.0176409943106,"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [9] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c8e6"} [10] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c8e6"}

## Posizione 80: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6 4. Bxc6 bxc6

- FEN: `r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.19: O-O Bg7 Re1 Qc7 h3 d6 d3 e5 c3 Nf6
  - +0.13: d4 Bg7 dxc5 Qa5+ Nbd2 Qxc5 O-O d6 Re1 Nf6
  - +0.07: d3 Bg7 O-O e5 a3 a5 Be3 d6 Nbd2 Ne7
  - 0.00: a3 Bg7 O-O Nf6 e5 Nd5 Re1 O-O d3 d6
  - -0.04: h3 Bg7 O-O e5 c3 Ne7 d4 cxd4 cxd4 exd4
- Fascia: 14894 partite; vince il Bianco 48.9%, patta 4.4%, vince il Nero 46.6%
- Mosse più giocate: O-O 32.4%, d4 24.2%, d3 13.1%, Nc3 10.7%, c3 7.4%
- La tua mossa: **O-O** (regola: migliore)
  - Base (mossa): Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]].
  - Approfondita: Il Bianco arrocca: il re si sistema in g1 e la torre in f1, più vicina al centro [[f:1]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e1g1]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 32,4% delle partite [[f:5]]. Aspettati [[l:Q:f8g7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nell'86,8% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g1","torre":"f1"},"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"effetto","uci":"e1g1"} [2] {"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","type":"migliore","uci":"e1g1"} [4] {"a":"e1g1","b":"d2d4","distacco":"minimo","pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":32.40902376796026,"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq -","top":true,"type":"frequenza","uci":"e1g1"} [6] {"level":3,"percent":86.83937823834196,"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","top":true,"type":"frequenza","uci":"f8g7"} [7] {"pos":"r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -","type":"migliore","uci":"f8g7"}

## Posizione 81: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.35: Nxd4 a6 f3 e5 Nb3 Be7 Be3 Be6 Qd2 O-O
  - 0.00: Qxd4 Nc6 Qd3 g6 Be2 Bg7 Nd5 O-O c3 Nh5
  - -0.20: Bb5+ Bd7 Bxd7+ Nbxd7 Qxd4 a6 e5 Nxe5 Nxe5 dxe5
  - -1.41: Nd5 Nxd5 exd5 Qa5+ Qd2 Qxd5 Nxd4 Nc6 Nb5 Qxd2+
  - -1.52: Ne2 e5 c3 Nxe4 cxd4 Nc6 Nc3 Qa5 d5 Nxc3
- Fascia: 17220 partite; vince il Bianco 44.6%, patta 4.9%, vince il Nero 50.6%
- Mosse più giocate: Nxd4 82.1%, Qxd4 17.5%, Bb5+ 0.3%, Nd5 0.1%, Nb5 0.0%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Il cavallo prende il pedone in d4 e il conto del materiale torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:d1d4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. Nelle partite tra giocatori da 1000 a 1399 è la mossa più giocata qui: [[l:P:f3d4]] compare nel 78,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:a7a6]], compare nel 37,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"d1d4","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":78.605566488614,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":2,"percent":37.20057261014792,"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"} [8] {"pos":"rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"a7a6"}

## Posizione 82: 1. e4 e6 2. d4 d5 3. Nc3 c5 4. exd5 exd5

- FEN: `rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.92: dxc5 Bxc5 Bb5+ Nd7 Qxd5 Qe7+ Qe4 a6 Be2 Ngf6
  - +0.87: Bb5+ Nc6 dxc5 Be6 Be3 Nh6 Bd4 Nf5 Nf3 Be7
  - +0.40: Nge2 Nf6 Be3 c4 Bg5 Nbd7 g3 h6 Bf4 Bb4
  - +0.32: Be3 c4 a3 Na6 g3 Nc7 Bg2 Bd6 Nge2 Ne7
  - +0.25: Bf4 Nf6 Nb5 Na6 Nf3 Be7 Be2 O-O O-O Bd7
- Fascia: 29464 partite; vince il Bianco 57.5%, patta 4.0%, vince il Nero 38.4%
- Mosse più giocate: dxc5 43.3%, Nf3 26.4%, Bb5+ 17.1%, Be3 4.6%, Qe2+ 3.8%
- La tua mossa: **dxc5** (regola: migliore)
  - Base (mossa): Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il Bianco prende in c5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. La casa d4 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1b5]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:d4c5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 43,3% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:f8c5]], compare nel 71,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d4c5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"d4c5"} [3] {"pos":"rnbqkbnr/pp3ppp/8/2Pp4/8/2N5/PPP2PPP/R1BQKBNR b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"d4c5"} [5] {"a":"d4c5","b":"f1b5","distacco":"minimo","pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":43.30708661417323,"pos":"rnbqkbnr/pp3ppp/8/2pp4/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"d4c5"} [7] {"level":3,"percent":71.25506072874494,"pos":"rnbqkbnr/pp3ppp/8/2Pp4/8/2N5/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [8] {"pos":"rnbqkbnr/pp3ppp/8/2Pp4/8/2N5/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8c5"}

## Posizione 83: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7

- FEN: `rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.39: f4 c5 Nf3 cxd4 Nb5 Qa5+ Bd2 Qb6 Nbxd4 Nc6
  - +0.24: Be3 c5 f4 cxd4 Qxd4 Nc6 Qd2 f6 exf6 Nxf6
  - +0.14: Nce2 c5 c3 Nc6 Nf3 Be7 a3 O-O Nf4 Qa5
- Fascia: 48894 partite; vince il Bianco 45.4%, patta 4.0%, vince il Nero 50.6%
- Mosse più giocate: Nf3 48.4%, f4 25.6%, Bd3 5.9%, Bb5 5.0%, a3 3.2%
- La tua mossa: **f4** (regola: migliore)
  - Base (mossa): Il pedone in f4 difende il pedone in e5, che il cavallo in d7 attacca [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il pedone in f4 difende il pedone in e5, che il cavallo in d7 attacca [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1e3]], è quasi allo stesso livello [[f:3]][[f:4]]. La mossa [[l:P:f2f4]] compare nel 25,6% delle partite tra giocatori da 1400 a 1799 [[f:5]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:c7c5]], che compare nel 77,4% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:f8e7]] [[f:7]], che porta in gioco l'alfiere [[f:8]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d7","casa":"e5","chi":"n","con":"p","da":"f4","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f2f4"} [2] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f2f4"} [4] {"a":"f2f4","b":"c1e3","distacco":"minimo","pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":25.588006708389578,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"f2f4"} [6] {"level":3,"percent":77.38907849829351,"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"c7c5"} [7] {"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8e7"} [8] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8e7"}

## Posizione 84: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5

- FEN: `rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.25: Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3
  - +0.12: Nc5 b6 Nb3 Nf6 Nf3 a5 g3 a4 Nbd2 e6
  - +0.09: Qf3 e6 c3 Nd7 Bd3 Bg6 Qe2 Ngf6 Nf3 Nxe4
- Fascia: 157896 partite; vince il Bianco 49.9%, patta 4.4%, vince il Nero 45.7%
- Mosse più giocate: Ng3 48.1%, Ng5 16.7%, Bd3 13.0%, Nc3 7.1%, f3 6.5%
- La tua mossa: **Ng3** (regola: migliore)
  - Base (mossa): Il cavallo si toglie dall'attacco dell'alfiere in f5: in g3 è al sicuro, e da lì attacca l'alfiere in f5, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo si toglie dall'attacco dell'alfiere in f5: in g3 è al sicuro, e da lì attacca l'alfiere in f5, che nessun pezzo protegge [[f:1]][[f:2]]. Da g3 il cavallo controlla la casa e4 al centro [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:e4c5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e4g3]] compare nel 48,1% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:f5g6]], compare nel 92,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"g3","attaccante":"f5","con":"b","da":"e4","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4g3"} [2] {"kind":"attacca","params":{"casa":"f5","con":"n","da":"g3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"b"},"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4g3"} [3] {"kind":"controlla-centro","params":{"case":"e4","da":"g3","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4g3"} [4] {"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4g3"} [6] {"a":"e4g3","b":"e4c5","distacco":"minimo","pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":48.110781780412424,"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4g3"} [8] {"level":3,"percent":92.49390846229832,"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f5g6"} [9] {"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f5g6"}

## Posizione 85: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6

- FEN: `rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.31: Nxf6+ exf6 c3 Bd6 Bd3 O-O Ne2 Nd7 Qc2 h6
  - +0.13: Qd3 Nxe4 Qxe4 Qd5 Bd3 Qxe4+ Bxe4 g6 Nf3 Be6
  - 0.00: Nc3 Bf5 Bd3 Bxd3 Qxd3 e6 Nf3 Be7 O-O O-O
- Fascia: 131857 partite; vince il Bianco 49.6%, patta 4.5%, vince il Nero 45.9%
- Mosse più giocate: Nxf6+ 55.5%, Ng5 21.1%, Ng3 9.0%, Bd3 5.9%, f3 2.5%
- La tua mossa: **Nxf6+** (regola: migliore)
  - Base (mossa): Il Bianco prende in f6 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco prende in f6 un cavallo con un suo cavallo (l'avversario può riprendere): da lì il cavallo dà scacco al re [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:d1d3]], resta poco indietro [[f:4]][[f:5]]. [[l:P:e4f6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 55,5% delle partite [[f:6]]. Aspettati [[l:Q:e7f6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 96,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4f6"} [2] {"kind":"scacco","params":{"da":"f6","pezzo":"n"},"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"e4f6"} [3] {"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"e4f6"} [5] {"a":"e4f6","b":"d1d3","distacco":"piccolo","pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":55.46311534465368,"pos":"rnbqkb1r/pp2pppp/2p2n2/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4f6"} [7] {"level":3,"percent":96.73391232989127,"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7f6"} [8] {"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7f6"}

## Posizione 86: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4

- FEN: `r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.69: Qf6 Qc4 Bd6 Nc3 Ne7 Nb5 Nc6 Nxd6+ Qxd6 Bd2
  - +1.03: Ne7 Nc3 Nc6 Qe3 Bb4 Bd2 d6 a3 Ba5 O-O-O
  - +1.05: d6 Nc3 Nf6 Bf4 Be7 O-O-O O-O f3 Be6 Kb1
  - +1.11: c6 Nc3 Qf6 Qd3 Bb4 Bd2 Ne7 O-O-O O-O a3
  - +1.38: d5 exd5 Nf6 Nc3 Bd6 Bb5+ Bd7 O-O O-O Bg5
- Fascia: 491957 partite; vince il Bianco 55.0%, patta 5.2%, vince il Nero 39.8%
- Mosse più giocate: d6 33.7%, Nf6 18.4%, c5 16.0%, Qf6 11.9%, b6 8.7%
- Avversario: **d6** (33.7%, 165630 partite, solida)
  - Base (mossa): Il pedone nero in d6 controlla la casa e5 e, lasciando d7, apre la strada all'alfiere in c8 [[f:1]][[f:2]]. La tua risposta è [[l:Q:c1f4]] [[f:3]][[f:4]].
  - Approfondita: Una mossa prudente di pedone, che guarda e5 [[f:1]]. La casa d7 si libera e l'alfiere in c8 ha finalmente spazio [[f:2]]. La tua mossa nel repertorio è [[l:Q:c1f4]], che mette in gioco l'alfiere [[f:3]][[f:4]]. Per l'analisi il Nero aveva di poco meglio in [[l:P:d8f6]] [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"c1f4"} [4] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [5] {"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"migliore","uci":"d8f6"} [6] {"a":"d8f6","b":"d7d6","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","secondo":false,"type":"confronto"}
- Avversario: **Nf6** (18.4%, 90302 partite, errore-utile: vantaggio)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, ma è un errore [[f:1]]. La tua mossa è [[l:Q:e4e5]], che attacca proprio quel cavallo [[f:2]][[f:3]].
  - Approfondita: La mossa [[l:P:g8f6]] pare naturale, ma è un errore [[f:1]]. La tua mossa è [[l:Q:e4e5]]: il pedone avanza e attacca il cavallo in f6 [[f:2]][[f:3]]. Intanto la casa e4 si libera e la tua donna in d4 ha più strada [[f:4]]. Il cavallo attaccato vale più del pedone che lo caccia [[f:3]]. Ora il Bianco ha un vantaggio chiaro [[f:5]].
  - Fatti: [1] {"minCp":106,"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"perdita","uci":"g8f6"} [2] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"e4e5"} [3] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"e4e5"} [4] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"e4e5"} [5] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}
- Avversario: **c5** (16.0%, 78725 partite, errore-utile: vantaggio)
  - Base (mossa): Il Nero attacca la tua donna con il pedone in c5, ma è un errore [[f:1]]. La tua mossa è [[l:Q:d4e3]]: la donna si mette al sicuro [[f:2]][[f:3]].
  - Approfondita: La spinta in c5 scaccia la donna, ma costa cara: è un errore [[f:1]]. La tua mossa è [[l:Q:d4e3]] [[f:2]]. La donna si salva dal pedone [[f:3]]. Da e3 continua a controllare la casa d4 [[f:4]]. Dopo la spinta in c5 il Bianco ha un vantaggio chiaro [[f:5]].
  - Fatti: [1] {"minCp":77,"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"perdita","uci":"c7c5"} [2] {"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"d4e3"} [3] {"kind":"mette-in-salvo","params":{"a":"e3","attaccante":"c5","con":"p","da":"d4","pezzo":"q"},"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"d4e3"} [4] {"kind":"controlla-centro","params":{"case":"d4","da":"e3","pezzo":"q"},"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"d4e3"} [5] {"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}
- Avversario: **Qf6** (11.9%, 58371 partite, solida)
  - Base (mossa): La donna in f6 attacca la donna in d4, che nessun pezzo protegge, e controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: La donna in f6 attacca la donna in d4, che nessun pezzo protegge, e controlla la casa e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:g8e7]], resta poco indietro [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d8f6]] si vede nell'11,9% delle partite [[f:6]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799 è [[l:Q:e4e5]], che compare nel 37,6% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:d4e3]] [[f:8]], che mette al sicuro la donna [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d4","con":"q","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"q"},"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d8f6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f6","pezzo":"q"},"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d8f6"} [3] {"pos":"r1b1kbnr/pppp1ppp/5q2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"migliore","uci":"d8f6"} [5] {"a":"d8f6","b":"g8e7","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":11.865061377315497,"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"frequenza","uci":"d8f6"} [7] {"level":3,"percent":37.597271262555275,"pos":"r1b1kbnr/pppp1ppp/5q2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [8] {"pos":"r1b1kbnr/pppp1ppp/5q2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"d4e3"} [9] {"kind":"mette-in-salvo","params":{"a":"e3","attaccante":"f6","con":"q","da":"d4","pezzo":"q"},"pos":"r1b1kbnr/pppp1ppp/5q2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"d4e3"}
- Avversario: **b6** (8.7%, 42899 partite, errore-utile: vantaggio)
  - Base (mossa): La spinta [[l:P:b7b6]] è un errore [[f:1]]. La tua mossa è [[l:Q:b1c3]], che porta in gioco il cavallo [[f:2]][[f:3]].
  - Approfondita: Il pedone in b6 sembra una mossa tranquilla, ed è invece un errore [[f:1]]. La tua mossa è [[l:Q:b1c3]] [[f:2]]. Il cavallo esce e intanto si mette al lavoro [[f:3]]. Da c3 controlla la casa d5, al centro [[f:4]]. Ora il Bianco ha un vantaggio chiaro [[f:5]].
  - Fatti: [1] {"minCp":77,"pos":"r1bqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KB1R b KQkq -","type":"perdita","uci":"b7b6"} [2] {"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"b1c3"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"}

## Posizione 87: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nb3

- FEN: `r1bqk1nr/pppp1ppp/2n5/2b5/4P3/1N6/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.15: Bb6 Nc3 Qf6 Qe2 Nge7 h4 d6 Bg5 Qe6 a4
  - +0.21: Be7 Nc3 Nf6 f4 Bb4 Bd3 d5 exd5 Nxd5 O-O
  - +0.32: Bb4+ c3 Be7 f4 d6 N1d2 Nh6 Nf3 f5 Bd3
- Fascia: 14658 partite; vince il Bianco 53.2%, patta 3.5%, vince il Nero 43.3%
- Mosse più giocate: Bb6 83.8%, Bxf2+ 4.9%, d6 2.2%, Qf6 1.8%, Bb4+ 1.7%
- Avversario: **Bb6** (83.8%, 12287 partite, solida)
  - Base (mossa): Così l'alfiere si toglie dall'attacco del cavallo in b3 e in b6 è al sicuro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Così l'alfiere si toglie dall'attacco del cavallo in b3 e in b6 è al sicuro [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:c5e7]], che però è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:c5b6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 58,4% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399 è [[l:Q:b1c3]], che compare nel 67,7% delle partite [[f:6]]. L'analisi risponde con [[l:Q:d1e2]] [[f:7]], che difende il pedone in f2 [[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"b6","attaccante":"b3","con":"n","da":"c5","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/4P3/1N6/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"c5b6"} [2] {"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP2PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/4P3/1N6/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"c5b6"} [4] {"a":"c5b6","b":"c5e7","distacco":"minimo","pos":"r1bqk1nr/pppp1ppp/2n5/2b5/4P3/1N6/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":58.44647931796653,"pos":"r1bqk1nr/pppp1ppp/2n5/2b5/4P3/1N6/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5b6"} [6] {"level":2,"percent":67.7122769064359,"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1e2"} [8] {"kind":"difende","params":{"attaccante":"b6","casa":"f2","chi":"b","con":"q","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1e2"}

## Posizione 88: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Bb4 Nxc6 bxc6 Bd3 O-O O-O d5 exd5 cxd5 h3
  - +0.15: Nxe4 Nxe4 Qe7 f3 d5 Bb5 Bd7 Bxc6 bxc6 O-O
  - +0.30: Bc5 Be3 Bb6 Qd2 O-O O-O-O Re8 f3 d5 exd5
- Fascia: 195936 partite; vince il Bianco 50.1%, patta 4.9%, vince il Nero 45.0%
- Mosse più giocate: Nxd4 35.3%, Bb4 32.6%, Bc5 18.4%, d6 4.4%, Ne5 2.7%
- Avversario: **Nxd4** (35.3%, 69255 partite, errore-utile: vantaggio, tattica)
  - Base (errore-avversario): Il Nero scambia i cavalli, ma è un errore [[f:1]]. Con [[l:Q:d1d4]] la tua donna si installa in d4 [[f:2]]. Il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Lo scambio sembra innocuo, ma l'analisi lo considera un errore [[f:1]]. Riprendi con [[l:Q:d1d4]]: la donna si piazza al centro e il materiale torna uguale [[f:2]]. Da lì controlla le case d5 ed e5 e difende e4 dal cavallo in f6 [[f:4]][[f:5]]. Il Bianco ha un leggero vantaggio [[f:3]]. La risposta più frequente del Nero è [[l:r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -:d7d6]], e a quel punto continui con [[l:r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -:f2f3]] [[f:6]].
  - Fatti: [1] {"minCp":74,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"perdita","uci":"c6d4"} [2] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [5] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [6] {"level":2,"percent":24.78612267648574,"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"}
- Avversario: **Bb4** (32.6%, 63897 partite, solida)
  - Base (mossa): L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f6e4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1000 a 1399 [[l:P:f8b4]] si vede nel 21,4% delle partite [[f:7]]. La risposta più giocata del Bianco tra giocatori da 1000 a 1399, [[l:Q:d4c6]], compare nel 59,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"f6e4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":21.426165255936564,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":2,"percent":59.218579895971935,"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4c6"}

## Posizione 89: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Qf6 5. Nb5

- FEN: `r1b1kbnr/pppp1ppp/2n2q2/1N6/4P3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.21: Bc5 Qe2 Bb6 N1c3 Nge7 Be3 Ba5 O-O-O a6 Nd4
  - +0.73: Qd8 N1c3 a6 Nd4 Nf6 Nxc6 dxc6 Qxd8+ Kxd8 f3
  - +1.40: Kd8 Be3 a6 N5c3 Qe6 Nd2 Nf6 a3 h6 Bc4
  - +1.41: Bb4+ N1c3 Kd8 a3 Ba5 Be3 a6 Qd2 Qe5 b4
  - +2.19: Qe5 N1c3 Bb4 Qf3 Nd4 Nxd4 Qxd4 Bd2 Nf6 O-O-O
- Fascia: 1848 partite; vince il Bianco 60.0%, patta 2.8%, vince il Nero 37.2%
- Mosse più giocate: Bd6 33.8%, Bc5 27.3%, Qe5 15.9%, Qd8 11.7%, Bb4+ 5.7%
- Fine della linea: copertura

## Posizione 90: 1. e4 e5 2. Nf3 Nc6 3. d4 d6 4. d5 Nce7 5. c4

- FEN: `r1bqkbnr/ppp1nppp/3p4/3Pp3/2P1P3/5N2/PP3PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-cloud-eval`:
  - +0.80: g6 Nc3 f5 exf5 gxf5 Ng5 Nf6 Be2 Bd7 Ne6
  - +0.85: a6 Nc3 g6 h3 Bg7 g4 Nf6 Be3 O-O a4
  - +0.86: b6 h3 g6 Nc3 Bg7 g4 Nf6 Be3 c5 Nd2
  - +0.94: Nf6 Nc3 h6 g3 c6 a4 g6 h3 Bg7 Be3
  - +0.96: f5 exf5 Nxf5 Nc3 g6 h3 Bh6 g4 Nh4 c5
- Fascia: 14870 partite; vince il Bianco 53.8%, patta 4.2%, vince il Nero 42.0%
- Mosse più giocate: Nf6 24.4%, Bg4 19.9%, Ng6 14.7%, c6 13.3%, f5 6.9%
- Fine della linea: copertura

## Posizione 91: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3

- FEN: `rnbqkb1r/ppp2ppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.51: Nc6 Bb5 Bd7 Bxc6 bxc6 Qf3 Qb8 O-O Qb6 Be3
  - +0.56: Be7 Bf4 O-O Qd2 Nc6 O-O-O Nxd4 Qxd4 a6 e5
  - +0.65: a6 Bf4 Be7 Qf3 Bg4 Qg3 Qd7 Qe3 Nc6 h3
  - +0.67: g6 Be3 Ng4 Bf4 Bg7 f3 Ne5 h4 h5 Bg5
  - +0.75: c6 Bf4 Be7 h3 O-O Qf3 Be6 O-O-O Nbd7 Qe3
- Fascia: 86168 partite; vince il Bianco 51.5%, patta 4.8%, vince il Nero 43.8%
- Mosse più giocate: Be7 49.3%, c5 9.4%, Bd7 6.9%, c6 6.4%, Bg4 4.8%
- Fine della linea: copertura

## Posizione 92: 1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3

- FEN: `rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5Q2/PPP2PPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.53: dxe5 Qb3 Nd7 Be3 Bc5 Bxc5 Nxc5 Qb5+ Nd7 Qxb7
  - +1.78: Nd7 exd6 Bxd6 Nc3 Ngf6 Bf4 Qe7 O-O-O Bxf4+ Qxf4
  - +2.10: Nc6 Qb3 Rb8 e6 fxe6 Qxe6+ Qe7 Qxe7+ Bxe7 Bd2
- Fascia: 44861 partite; vince il Bianco 58.2%, patta 4.7%, vince il Nero 37.0%
- Mosse più giocate: dxe5 97.6%, Nd7 1.0%, Nc6 0.9%, d5 0.1%, Be7 0.1%
- Avversario: **dxe5** (97.6%, 43783 partite, solida)
  - Base (mossa): Il Nero prende in e5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d6, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]].
  - Approfondita: Il Nero prende in e5 un pedone con un suo pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d4 al centro [[f:1]][[f:2]]. Lasciando d6, la mossa apre la strada all'alfiere in f8 e alla donna in d8 [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:b8d7]], resta poco indietro [[f:5]][[f:6]]. [[l:P:d6e5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 97,6% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:f1c4]]: la trovi nel 72,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f3b3]] [[f:9]], che attacca il pedone in b7 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"uguale","pezzo":"p","preso":"p","riprende":"no"},"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5Q2/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d6e5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e5","pezzo":"p"},"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5Q2/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d6e5"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5Q2/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d6e5"} [4] {"pos":"rn1qkbnr/ppp2ppp/8/4p3/4P3/5Q2/PPP2PPP/RNB1KB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5Q2/PPP2PPP/RNB1KB1R b KQkq -","type":"migliore","uci":"d6e5"} [6] {"a":"d6e5","b":"b8d7","distacco":"piccolo","pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5Q2/PPP2PPP/RNB1KB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":97.59702191212858,"pos":"rn1qkbnr/ppp2ppp/3p4/4P3/4P3/5Q2/PPP2PPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d6e5"} [8] {"level":3,"percent":72.6564641388762,"pos":"rn1qkbnr/ppp2ppp/8/4p3/4P3/5Q2/PPP2PPP/RNB1KB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"rn1qkbnr/ppp2ppp/8/4p3/4P3/5Q2/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"f3b3"} [10] {"kind":"attacca","params":{"casa":"b7","con":"q","da":"b3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rn1qkbnr/ppp2ppp/8/4p3/4P3/5Q2/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"f3b3"}

## Posizione 93: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6 5. Nc3

- FEN: `r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +1.92: Be6 d3 Qe7 Be2 O-O-O Be3 Rg8 f4 h5 Bxh5
  - +1.92: Qe7 d3 Be6 Be2 O-O-O Be3 Rg8 f4 h5 Bxh5
  - +1.96: Bc5 h3 b5 a3 a5 d3 O-O Be2 Qd6 Bd2
- Fascia: 52378 partite; vince il Bianco 41.0%, patta 3.3%, vince il Nero 55.7%
- Mosse più giocate: Bc5 92.0%, Bb4 3.1%, Ng4 1.3%, Bd6 0.7%, Bg4 0.7%
- Avversario: **Bc5** (92.0%, 48197 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in c5, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]].
  - Approfondita: Il Nero sviluppa l'alfiere in c5, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Questa mossa porta alla posizione chiamata «Petrov's Defense: Stafford Gambit Accepted» [[f:4]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:5]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:c8e6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:6]][[f:7]]. [[l:P:f8c5]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 92% delle partite [[f:8]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Bianco è [[l:Q:f1c4]]: la trovi nel 37,1% delle partite [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [4] {"openingId":"bcc7e57c21","pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c8e6"} [7] {"a":"c8e6","b":"f8c5","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [8] {"level":3,"percent":92.0176409943106,"pos":"r1bqkb1r/ppp2ppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f8c5"} [9] {"level":3,"percent":37.05126144946168,"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"}

## Posizione 94: 1. e4 c5 2. Nf3 Nc6 3. Bb5 g6 4. Bxc6 bxc6 5. O-O

- FEN: `r1bqkbnr/p2ppp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-cloud-eval`:
  - +0.31: Bg7 Re1 Qc7 d3 d6 e5 dxe5 Na3 Nh6 Nc4
  - +0.40: Nh6 d4 cxd4 Qxd4 f6 c4 Nf7 c5 e5 Qc3
  - +0.42: d6 Re1 Bg7 e5 Nh6 exd6 Qxd6 d3 c4 dxc4
  - +0.57: Qc7 d4 cxd4 Qxd4 f6 c4 e5 Qd3 Nh6 Nc3
  - +0.60: f6 c3 Bg7 d4 cxd4 cxd4 Nh6 Nc3 O-O h3
- Fascia: 4825 partite; vince il Bianco 50.5%, patta 4.6%, vince il Nero 44.8%
- Mosse più giocate: Bg7 86.8%, d5 5.4%, Ba6 3.3%, d6 1.6%, Nf6 0.9%
- Fine della linea: copertura

## Posizione 95: 1. e4 c5 2. Nf3 d6 3. Nc3 Nf6 4. d4 cxd4 5. Nxd4

- FEN: `rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 54, fonte `lichess-eval-archive`:
  - +0.17: a6 Be2 e5 Nb3 Be7 O-O O-O Qd3 Be6 Be3
  - +0.30: Nc6 Bg5 Bd7 f3 a6 Qd2 Nxd4 Qxd4 e6 O-O-O
  - +0.45: Bd7 h3 a6 g4 h6 Be3 Nc6 Qd2 Nxd4 Bxd4
- Fascia: 175046 partite; vince il Bianco 46.5%, patta 4.6%, vince il Nero 48.8%
- Mosse più giocate: a6 54.0%, g6 28.4%, Nc6 7.1%, e5 4.5%, e6 3.8%
- Fine della linea: copertura

## Posizione 96: 1. e4 e6 2. d4 d5 3. Nc3 c5 4. exd5 exd5 5. dxc5

- FEN: `rnbqkbnr/pp3ppp/8/2Pp4/8/2N5/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-eval-archive`:
  - +1.11: Bxc5 Qxd5 Qe7+ Qe4 Nf6 Bb5+ Nbd7 Qxe7+ Kxe7 Bf4
  - +1.14: Nf6 Be3 Nc6 Bb5 Be7 Nge2 O-O Qd2 a6 Bxc6
  - +1.22: Be6 Be3 Nh6 Nf3 Nf5 Bg5 Be7 Qd2 O-O O-O-O
  - +1.27: Nc6 Qxd5 Be6 Qxd8+ Rxd8 Be3 Nh6 Nb5 Rd7 Nd6+
  - +1.37: d4 Bb5+ Nc6 Qe2+ Be6 Ne4 Qd5 Nh3 Nf6 Nxf6+
- Fascia: 12844 partite; vince il Bianco 58.5%, patta 4.0%, vince il Nero 37.5%
- Mosse più giocate: Bxc5 71.3%, Nf6 12.6%, d4 12.0%, Be6 2.2%, Nc6 1.2%
- Fine della linea: copertura

## Posizione 97: 1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4

- FEN: `rnbqkb1r/pppn1ppp/4p3/3pP3/3P1P2/2N5/PPP3PP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.43: Be7 Nf3 c5 a3 O-O Be3 Nc6 dxc5 Nxc5 Be2
  - +0.44: c5 Nf3 Nc6 Be3 a6 Ne2 Qb6 Qc1 cxd4 Nexd4
  - +0.46: a6 Nce2 c5 c3 Be7 Nf3 Nc6 Be3 O-O Qc2
- Fascia: 12892 partite; vince il Bianco 51.1%, patta 4.2%, vince il Nero 44.7%
- Mosse più giocate: c5 77.4%, Bb4 6.1%, a6 3.7%, Be7 3.6%, Nc6 2.4%
- Fine della linea: copertura

## Posizione 98: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3

- FEN: `rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 51, fonte `lichess-eval-archive`:
  - +0.14: Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3
  - +0.61: Be6 Be2 g6 Nf3 Bg4 c3 Nd7 O-O Ngf6 Bc4
  - +0.82: Nd7 Nxf5 Qa5+ c3 Qxf5 Nf3 Ngf6 a4 a5 Bd3
  - +0.83: Bc8 Bc4 e6 Qe2 Be7 Nf3 Nf6 O-O O-O Re1
  - +0.84: Nf6 Nxf5 Qa5+ c3 Qxf5 Nf3 Qc8 Bf4 e6 h4
- Fascia: 75925 partite; vince il Bianco 53.1%, patta 4.8%, vince il Nero 42.2%
- Mosse più giocate: Bg6 92.5%, e6 3.7%, Nf6 0.9%, Bd7 0.5%, Qd7 0.5%
- Avversario: **Bg6** (92.5%, 70226 partite, solida)
  - Base (mossa): Così l'alfiere si toglie dall'attacco del cavallo in g3 e in g6 è al sicuro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: Così l'alfiere si toglie dall'attacco del cavallo in g3 e in g6 è al sicuro [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la preferisce alla mossa [[l:P:f5e6]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:f5g6]] compare nel 92,5% delle partite [[f:5]]. La risposta più giocata del Bianco tra giocatori da 1400 a 1799, [[l:Q:g1f3]], compare nel 61,2% delle partite ed è anche quella dell'analisi [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"g6","attaccante":"g3","con":"n","da":"f5","pezzo":"b"},"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f5g6"} [2] {"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f5g6"} [4] {"a":"f5g6","b":"f5e6","distacco":"piccolo","pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":92.49390846229832,"pos":"rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f5g6"} [6] {"level":3,"percent":61.20359426398758,"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 99: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+

- FEN: `rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.30: exf6 c3 Bd6 Bd3 O-O Qc2 h6 Ne2 Re8 O-O
  - +0.84: gxf6 Nf3 Bf5 Be2 Nd7 Be3 Qc7 O-O Bg7 a4
- Fascia: 73115 partite; vince il Bianco 48.5%, patta 5.0%, vince il Nero 46.5%
- Mosse più giocate: exf6 96.7%, gxf6 3.3%
- Avversario: **exf6** (96.7%, 70727 partite, solida)
  - Base (mossa): Il Nero prende in f6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]].
  - Approfondita: Il Nero prende in f6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa e5 al centro [[f:1]][[f:2]]. Il pezzo preso era quello che dava scacco al re [[f:3]]. Lasciando e7, la mossa apre la strada all'alfiere in f8 [[f:4]]. Questa mossa porta alla posizione chiamata «Caro-Kann Tartakower» [[f:5]]. Dopo questa mossa le due parti sono in equilibrio [[f:6]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:g7f6]], la differenza è sensibile [[f:7]][[f:8]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:e7f6]] compare nel 96,7% delle partite [[f:9]]. Aspettati soprattutto [[l:Q:g1f3]], la risposta più giocata del Bianco tra giocatori da 1400 a 1799: compare nel 50,8% delle partite [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"f6","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7f6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f6","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7f6"} [3] {"kind":"para-scacco","params":{"a":"f6","modo":"prende","pezzo":"p"},"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7f6"} [4] {"kind":"apre","params":{"pezzi":"bf8"},"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"e7f6"} [5] {"openingId":"a72d5c3f51","pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"nome"} [6] {"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [7] {"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"e7f6"} [8] {"a":"e7f6","b":"g7f6","distacco":"sensibile","pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [9] {"level":3,"percent":96.73391232989127,"pos":"rnbqkb1r/pp2pppp/2p2N2/8/3P4/8/PPP2PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7f6"} [10] {"level":3,"percent":50.81037506364202,"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"}

## Posizione 100: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6

- FEN: `r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.89: Bf4 Nf6 Nc3 Be7 O-O-O O-O f3 Be6 Kb1 Nd7
  - +0.89: Nc3 Nf6 Bf4 Be7 O-O-O O-O f3 Be6 Kb1 Nd7
  - +0.83: Be3 Nf6 Nc3 c6 f3 Be7 O-O-O O-O g4 Qa5
  - +0.80: f3 Be7 Nc3 Bh4+ g3 Bf6 Qd3 Ne7 Be3 Nc6
  - +0.76: Be2 c6 O-O Nf6 c4 Be7 Nc3 O-O Bf4 Bg4
- Fascia: 165537 partite; vince il Bianco 52.5%, patta 5.5%, vince il Nero 42.1%
- Mosse più giocate: Nc3 44.5%, Bc4 27.3%, e5 7.5%, Bd3 4.8%, Bf4 3.7%
- La tua mossa: **Bf4** (regola: migliore)
  - Base (mossa): Il tuo alfiere esce in f4 e controlla la casa e5 [[f:1]][[f:2]]. Un pezzo esce e intanto guarda il centro [[f:2]].
  - Approfondita: L'alfiere entra in partita [[f:1]]. Da f4 tiene d'occhio e5 [[f:2]]. Non è l'unica strada: [[l:P:b1c3]] è quasi allo stesso livello [[f:3]][[f:4]]. Il Nero può rispondere con [[l:Q:g8f6]] [[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"c1f4"} [4] {"a":"c1f4","b":"b1c3","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/3p4/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QPB2/8/PPP2PPP/RN2KB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 101: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 Nf6

- FEN: `r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 32, fonte `lichess-eval-archive`:
  - +1.75: e5 c5 Qe3 Nd5 Qf3 Nc7 Bc4 d5 exd6 Ne6
  - +1.08: Nc3 d6 Bf4 Be7 O-O-O O-O f3 Be6 Kb1 Nd7
  - +0.65: Bf4 c6 Nc3 Qb6 Qxb6 axb6 e5 Nh5 Be3 d5
  - +0.61: Bg5 h6 Bh4 g5 Bg3 Bg7 Nc3 d6 Bb5+ Bd7
  - +0.58: Be2 d5 Nc3 dxe4 Qxd8+ Kxd8 Bg5 Bd7 O-O-O Ke8
- Fascia: 90263 partite; vince il Bianco 59.1%, patta 4.5%, vince il Nero 36.4%
- Mosse più giocate: e5 37.0%, Nc3 26.2%, Bg5 16.8%, Bc4 9.1%, Bd3 4.0%
- La tua mossa: **e5** (regola: punizione)
  - Base (mossa): Il pedone in e5 attacca il cavallo in f6, che vale più del pedone [[f:1]]. Lasciando e4, la mossa dà più spazio alla donna in d4 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il pedone in e5 attacca il cavallo in f6, che vale più del pedone [[f:1]]. Lasciando e4, la mossa dà più spazio alla donna in d4 [[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. L'analisi la preferisce alla mossa [[l:P:b1c3]], che resta più indietro [[f:4]][[f:5]]. [[l:P:e4e5]] è la scelta più giocata tra giocatori sotto i 1000 in questa posizione, nel 37,8% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:f6h5]], la risposta più giocata del Nero tra giocatori sotto i 1000: compare nel 40,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c7c5]] [[f:8]], che attacca la donna in d4 [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"f6","con":"p","da":"e5","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"e4e5"} [2] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"e4e5"} [3] {"pos":"r1bqkb1r/pppp1ppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"e4e5"} [5] {"a":"e4e5","b":"b1c3","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":1,"percent":37.80255020233641,"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","top":true,"type":"frequenza","uci":"e4e5"} [7] {"level":1,"percent":40.691543297505575,"pos":"r1bqkb1r/pppp1ppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"f6h5"} [8] {"pos":"r1bqkb1r/pppp1ppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KB1R b KQkq -","type":"migliore","uci":"c7c5"} [9] {"kind":"attacca","params":{"casa":"d4","con":"p","da":"c5","perche":"vale-di-piu","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"c7c5"}

## Posizione 102: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 c5

- FEN: `r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +1.46: Qe3 a6 Nc3 d6 Qg3 Be6 Bf4 Qb6 O-O-O O-O-O
  - +1.42: Qd3 d5 Qxd5 Qxd5 exd5 Bf5 Bf4 O-O-O c4 h5
  - +1.39: Qc3 a6 Qg3 d5 Nc3 Ne7 Nxd5 Nxd5 exd5 Qxd5
  - +1.32: Qc4 a6 Nc3 d6 Bf4 Be6 Qd3 Qb6 Be2 Ne7
  - +1.27: Qe5+ Qe7 Qxe7+ Nxe7 Nc3 a6 Be3 d6 O-O-O Nc6
- Fascia: 78693 partite; vince il Bianco 56.0%, patta 5.2%, vince il Nero 38.8%
- Mosse più giocate: Qe5+ 29.4%, Qd1 21.4%, Qe3 14.2%, Qd3 11.3%, Qc3 6.0%
- La tua mossa: **Qe3** (regola: punizione)
  - Base (mossa): La donna si toglie dall'attacco del pedone in c5: in e3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]].
  - Approfondita: La donna si toglie dall'attacco del pedone in c5: in e3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d4d3]], è quasi allo stesso livello [[f:4]][[f:5]]. Tra giocatori da 1400 a 1799 [[l:P:d4e3]] si vede nel 14,2% delle partite [[f:6]]. Aspettati [[l:Q:d7d6]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 32% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e3","attaccante":"c5","con":"p","da":"d4","pezzo":"q"},"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"d4e3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e3","pezzo":"q"},"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"d4e3"} [3] {"pos":"r1bqkbnr/pp1p1ppp/8/2p5/4P3/4Q3/PPP2PPP/RNB1KB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"d4e3"} [5] {"a":"d4e3","b":"d4d3","distacco":"minimo","pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":14.153736672893396,"pos":"r1bqkbnr/pp1p1ppp/8/2p5/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"frequenza","uci":"d4e3"} [7] {"level":3,"percent":32.00611181017437,"pos":"r1bqkbnr/pp1p1ppp/8/2p5/4P3/4Q3/PPP2PPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [8] {"pos":"r1bqkbnr/pp1p1ppp/8/2p5/4P3/4Q3/PPP2PPP/RNB1KB1R b KQkq -","type":"migliore","uci":"d7d6"}

## Posizione 103: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 Qf6

- FEN: `r1b1kbnr/pppp1ppp/5q2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.52: Qe3 Bb4+ c3 Be7 Bd3 Qh6 Qxh6 Nxh6 Bxh6 gxh6
  - +0.49: Qc4 c6 Nc3 b5 Qd3 b4 Na4 Qe6 Qd4 Nf6
  - +0.33: Qc3 Bd6 Bd3 Be5 Qb3 Ne7 Nd2 O-O O-O d6
  - +0.32: e5 Qb6 Qxb6 axb6 Nc3 f6 Nb5 Kd8 Bc4 fxe5
  - +0.27: Be3 Qxd4 Bxd4 b6 Nc3 Bb7 Bc4 Ne7 O-O Nc6
- Fascia: 58342 partite; vince il Bianco 50.2%, patta 6.7%, vince il Nero 43.1%
- Mosse più giocate: e5 37.6%, Be3 22.2%, Qxf6 19.1%, Qe3 5.1%, Qc4 4.3%
- La tua mossa: **Qe3** (regola: migliore)
  - Base (mossa): La donna si toglie dall'attacco della donna in f6: in e3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: La donna si toglie dall'attacco della donna in f6: in e3 è al sicuro, e da lì controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:d4c4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 la mossa [[l:P:d4e3]] si gioca nel 5,1% dei casi [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:b7b6]], che compare nel 35,7% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f8b4]] [[f:8]], che dà scacco al re [[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"e3","attaccante":"f6","con":"q","da":"d4","pezzo":"q"},"pos":"r1b1kbnr/pppp1ppp/5q2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"d4e3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e3","pezzo":"q"},"pos":"r1b1kbnr/pppp1ppp/5q2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"d4e3"} [3] {"pos":"r1b1kbnr/pppp1ppp/5q2/8/4P3/4Q3/PPP2PPP/RNB1KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1b1kbnr/pppp1ppp/5q2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"d4e3"} [5] {"a":"d4e3","b":"d4c4","distacco":"minimo","pos":"r1b1kbnr/pppp1ppp/5q2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":5.0821020876898295,"pos":"r1b1kbnr/pppp1ppp/5q2/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"frequenza","uci":"d4e3"} [7] {"level":3,"percent":35.733333333333334,"pos":"r1b1kbnr/pppp1ppp/5q2/8/4P3/4Q3/PPP2PPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"b7b6"} [8] {"pos":"r1b1kbnr/pppp1ppp/5q2/8/4P3/4Q3/PPP2PPP/RNB1KB1R b KQkq -","type":"migliore","uci":"f8b4"} [9] {"kind":"scacco","params":{"da":"b4","pezzo":"b"},"pos":"r1b1kbnr/pppp1ppp/5q2/8/4P3/4Q3/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"f8b4"}

## Posizione 104: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 b6

- FEN: `r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +1.46: Nc3 Bb7 Nb5 Ne7 Bg5 a6 Qxb6 axb5 Qxb7 c6
  - +0.92: Be3 Bb7 Nc3 Nf6 O-O-O Bc5 Qd2 Bb4 f3 Qe7
  - +0.83: Bf4 Qf6 e5 Bc5 Qd2 Qe6 Nc3 Ne7 O-O-O O-O
  - +0.76: Bd2 Nf6 f3 Bc5 Qe5+ Be7 Nc3 d6 Qf4 c6
  - +0.60: Qd3 Bd6 Nc3 Bb7 Nb5 Be5 f4 Bf6 Qc4 Bc6
- Fascia: 42873 partite; vince il Bianco 57.2%, patta 4.1%, vince il Nero 38.8%
- Mosse più giocate: Nc3 38.0%, Bc4 26.4%, Qd5 10.6%, Bd3 4.8%, Qe5+ 3.1%
- La tua mossa: **Nc3** (regola: punizione)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:c1e3]], che resta più indietro [[f:4]][[f:5]]. [[l:P:b1c3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 38% delle partite [[f:6]]. Aspettati [[l:Q:c8b7]]: è la risposta più giocata del Nero tra giocatori da 1400 a 1799 (nel 38,3% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c1e3","distacco":"sensibile","pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":37.979614209409185,"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/8/PPP2PPP/RNB1KB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":3,"percent":38.34037417018708,"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"c8b7"} [8] {"pos":"r1bqkbnr/p1pp1ppp/1p6/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","type":"migliore","uci":"c8b7"}

## Posizione 105: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nb3 Bb6

- FEN: `r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.25: Qe2 a5 a4 Nf6 Nc3 O-O Be3 Bxe3 Qxe3 d5
  - +0.15: Nc3 Qf6 Qe2 Nge7 h4 d6 a4 Nd4 Nxd4 Bxd4
  - +0.09: a4 a6 Nc3 Nf6 Bd3 d6 O-O Be6 Nd5 Bxd5
  - 0.00: Be2 Nf6 Nc3 h6 Qd3 a5 Qg3 a4 Nd2 d6
  - -0.04: Bd3 Nge7 Nc3 O-O Bg5 f6 Bf4 a5 a4 Kh8
- Fascia: 12280 partite; vince il Bianco 51.0%, patta 3.6%, vince il Nero 45.4%
- Mosse più giocate: Nc3 74.1%, Qe2 10.8%, Bc4 3.8%, Bd3 3.5%, a4 2.1%
- La tua mossa: **Qe2** (regola: migliore)
  - Base (mossa): La donna in e2 difende il pedone in f2, che l'alfiere in b6 attacca [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]].
  - Approfondita: La donna in e2 difende il pedone in f2, che l'alfiere in b6 attacca [[f:1]]. Dopo questa mossa le due parti sono in equilibrio [[f:2]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:3]][[f:4]]. Tra giocatori da 1000 a 1399 [[l:P:d1e2]] si vede nell'8,2% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:d7d6]], la risposta più giocata del Nero tra giocatori da 1000 a 1399: compare nel 31,8% delle partite [[f:6]]. Per l'analisi la risposta è [[l:Q:a7a5]] [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"b6","casa":"f2","chi":"b","con":"q","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1e2"} [2] {"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP1QPPP/RNB1KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1e2"} [4] {"a":"d1e2","b":"b1c3","distacco":"minimo","pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":8.166576527852893,"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP2PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d1e2"} [6] {"level":2,"percent":31.788079470198678,"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP1QPPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP1QPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"a7a5"}

## Posizione 106: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Nxd4

- FEN: `r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.78: Qxd4 d6 Bf4 Be7 O-O-O O-O f3 a6 g4 b5
  - -1.17: e5 Ne6 exf6 Qxf6 Bd3 b6 Ne4 Qd4 Qf3 Bb7
  - -3.14: g4 Bc5 g5 Ng4 b4 Nxc2+ Qxc2 Bxf2+ Ke2 Bb6
- Fascia: 69229 partite; vince il Bianco 54.9%, patta 4.9%, vince il Nero 40.2%
- Mosse più giocate: Qxd4 99.5%, e5 0.2%, Qd3 0.1%, Be3 0.1%, Qd2 0.0%
- La tua mossa: **Qxd4** (regola: punizione)
  - Base (mossa): La donna riprende in d4 e si siede al centro: il materiale torna uguale [[f:1]]. Da lì difende e4 dal cavallo in f6 [[f:2]].
  - Approfondita: La donna in d4 riprende il cavallo e si mette al centro della scena [[f:1]][[f:3]]. Da lì sostiene anche il pedone in e4 [[f:2]]. Il Nero continua più spesso con [[l:Q:d7d6]] [[f:4]]. Se il Nero gioca [[l:Q:d7d6]], la tua mossa è [[l:r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -:f2f3]]: lasciando f2, il pedone apre una strada alla donna [[f:5]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [4] {"level":2,"percent":24.78612267648574,"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [5] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f2f3"}

## Posizione 107: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4

- FEN: `r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.10: Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O c6 h3 O-O
  - -0.10: f3 O-O Nxc6 bxc6 Bd3 Re8 O-O d5 Kh1 Bxc3
  - -0.25: Bg5 h6 Nxc6 bxc6 Bd2 Qe7 f3 d5 Bd3 dxe4
  - -0.25: Bc4 Nxe4 O-O Nxc3 bxc3 Be7 Qh5 O-O Nf3 d5
  - -0.30: Be3 Qe7 f3 d5 Bb5 Bd7 Bxc6 bxc6 O-O O-O
- Fascia: 64790 partite; vince il Bianco 43.2%, patta 5.2%, vince il Nero 51.6%
- Mosse più giocate: Nxc6 71.2%, Bg5 6.0%, f3 4.5%, Bd2 3.3%, Bd3 3.2%
- La tua mossa: **Nxc6** (regola: migliore)
  - Base (mossa): Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f2f3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:d4c6]] è la scelta più giocata tra giocatori da 1000 a 1399 in questa posizione, nel 59,2% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1000 a 1399, [[l:Q:b7c6]], compare nel 75,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4c6"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4c6"} [3] {"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4c6"} [5] {"a":"d4c6","b":"f2f3","distacco":"piccolo","pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":59.218579895971935,"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [7] {"level":2,"percent":75.25950143032284,"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b7c6"}

## Posizione 108: 1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5

- FEN: `rn1qkbnr/ppp2ppp/8/4p3/4P3/5Q2/PPP2PPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +1.77: Qb3 Nd7 Be3 Bc5 Bxc5 Nxc5 Qb5+ Nd7 Qxb7 Ngf6
  - +1.27: Bc4 Qf6 Qb3 Nd7 Qxb7 Rb8 Qa6 Qxa6 Bxa6 Nc5
  - +1.21: Nd2 Nd7 Nc4 Bc5 Bd2 Qe7 Ne3 Ngf6 Nf5 Qf8
  - +1.07: a4 Bc5 a5 a6 Nd2 Nf6 Bc4 O-O Ba2 Qd7
  - +1.05: Nc3 Nd7 Bc4 Qf6 Qe2 c6 Bd2 Bd6 h4 Qe7
- Fascia: 43780 partite; vince il Bianco 58.3%, patta 4.7%, vince il Nero 37.0%
- Mosse più giocate: Bc4 72.7%, Nc3 13.9%, Bd3 5.1%, Qb3 3.6%, Bb5+ 2.1%
- La tua mossa: **Qb3** (regola: migliore)
  - Base (mossa): La donna in b3 attacca il pedone in b7, che nessun pezzo protegge, e controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]].
  - Approfondita: La donna in b3 attacca il pedone in b7, che nessun pezzo protegge, e controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio del Bianco è chiaro [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f1c4]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. La mossa [[l:P:f3b3]] compare nel 3,6% delle partite tra giocatori da 1400 a 1799 [[f:6]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:b7b6]]: la trovi nel 76,3% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:b8d7]] [[f:8]], che porta in gioco il cavallo [[f:9]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"b7","con":"q","da":"b3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rn1qkbnr/ppp2ppp/8/4p3/4P3/5Q2/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"f3b3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"b3","pezzo":"q"},"pos":"rn1qkbnr/ppp2ppp/8/4p3/4P3/5Q2/PPP2PPP/RNB1KB1R w KQkq -","type":"effetto","uci":"f3b3"} [3] {"pos":"rn1qkbnr/ppp2ppp/8/4p3/4P3/1Q6/PPP2PPP/RNB1KB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [4] {"pos":"rn1qkbnr/ppp2ppp/8/4p3/4P3/5Q2/PPP2PPP/RNB1KB1R w KQkq -","type":"migliore","uci":"f3b3"} [5] {"a":"f3b3","b":"f1c4","distacco":"piccolo","pos":"rn1qkbnr/ppp2ppp/8/4p3/4P3/5Q2/PPP2PPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":3.554134307903152,"pos":"rn1qkbnr/ppp2ppp/8/4p3/4P3/5Q2/PPP2PPP/RNB1KB1R w KQkq -","type":"frequenza","uci":"f3b3"} [7] {"level":3,"percent":76.2853470437018,"pos":"rn1qkbnr/ppp2ppp/8/4p3/4P3/1Q6/PPP2PPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"b7b6"} [8] {"pos":"rn1qkbnr/ppp2ppp/8/4p3/4P3/1Q6/PPP2PPP/RNB1KB1R b KQkq -","type":"migliore","uci":"b8d7"} [9] {"kind":"sviluppa","params":{"a":"d7","da":"b8","pezzo":"n"},"pos":"rn1qkbnr/ppp2ppp/8/4p3/4P3/1Q6/PPP2PPP/RNB1KB1R b KQkq -","type":"effetto","uci":"b8d7"}

## Posizione 109: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6 5. Nc3 Bc5

- FEN: `r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +1.45: h3 O-O d3 b5 Be2 Qd6 Bf3 Nd7 Bg4 Bb7
  - +1.08: Qf3 Ng4 Nd1 O-O h3 Ne5 Qg3 Nd7 Be2 f5
  - +1.05: f3 O-O a4 Re8 Bc4 Qd6 d3 Nd5 Qe2 Nf4
  - +1.02: Qe2 O-O g3 Ng4 Nd1 Ne5 Ne3 Bxe3 Qxe3 f5
  - +0.16: Be2 Qd4 O-O Nxe4 Bf3 Ng5 d3 Nxf3+ Qxf3 Qg4
- Fascia: 62230 partite; vince il Bianco 39.6%, patta 3.2%, vince il Nero 57.2%
- Mosse più giocate: Bc4 37.1%, h3 21.3%, d3 17.3%, Be2 9.9%, d4 5.4%
- La tua mossa: **h3** (regola: migliore)
  - Base (mossa): Dopo questa mossa il vantaggio del Bianco è chiaro [[f:1]].
  - Approfondita: Dopo questa mossa il vantaggio del Bianco è chiaro [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:d1f3]], resta poco indietro [[f:2]][[f:3]]. La mossa [[l:P:h2h3]] compare nel 21,3% delle partite tra giocatori da 1400 a 1799 [[f:4]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:d8d4]], che compare nel 32,1% delle partite [[f:5]]. L'analisi risponde con [[l:Q:c8e6]] [[f:6]], che porta in gioco l'alfiere [[f:7]].
  - Fatti: [1] {"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N4P/PPPP1PP1/R1BQKB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [2] {"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"h2h3"} [3] {"a":"h2h3","b":"d1f3","distacco":"piccolo","pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [4] {"level":3,"percent":21.28394664952595,"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"h2h3"} [5] {"level":3,"percent":32.115756583841694,"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N4P/PPPP1PP1/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"d8d4"} [6] {"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N4P/PPPP1PP1/R1BQKB1R b KQkq -","type":"migliore","uci":"c8e6"} [7] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N4P/PPPP1PP1/R1BQKB1R b KQkq -","type":"effetto","uci":"c8e6"}

## Posizione 110: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6

- FEN: `rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.28: Nf3 Nd7 h4 h6 h5 Bh7 Bd3 Bxd3 Qxd3 e6
  - +0.24: h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6
  - +0.15: Bf4 e6 h4 h6 Nf3 Nd7 Bd3 Bxd3 Qxd3 Ngf6
  - +0.14: N1e2 Nf6 c3 Nbd7 h4 h6 Nf4 Bh7 Bd3 Bxd3
  - +0.13: Be3 Qb6 Nf3 e6 Bd3 Nf6 O-O Qc7 c4 Be7
- Fascia: 70223 partite; vince il Bianco 52.3%, patta 4.8%, vince il Nero 42.9%
- Mosse più giocate: Nf3 61.2%, h4 21.0%, c3 4.8%, Bc4 4.2%, Bd3 3.2%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il cavallo in f3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il cavallo in f3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa e5 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:h2h4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:g1f3]] compare nel 61,2% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e7e6]], compare nel 34,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"n","da":"f3","pezzo":"p","stato":"attaccato"},"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"f3","pezzo":"n"},"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"h2h4","distacco":"minimo","pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":61.20359426398758,"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":3,"percent":34.139254012576906,"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e7e6"} [9] {"pos":"rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e7e6"}

## Posizione 111: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6

- FEN: `rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.22: c3 Bd6 Bd3 O-O Ne2 Re8 Qc2 h6 O-O Nd7
  - +0.18: Bc4 Bd6 Qe2+ Qe7 Qxe7+ Bxe7 Bd3 Na6 Bxa6 bxa6
  - +0.18: Be3 Bd6 Bd3 Nd7 Ne2 f5 O-O Nf6 g3 O-O
  - +0.09: Nf3 Bd6 c4 O-O Be2 Re8 O-O Na6 Re1 Nc7
- Fascia: 70708 partite; vince il Bianco 48.3%, patta 5.0%, vince il Nero 46.7%
- Mosse più giocate: Nf3 50.8%, Bc4 14.6%, c3 12.4%, Qe2+ 6.8%, Be3 4.3%
- La tua mossa: **c3** (regola: migliore)
  - Base (mossa): Il pedone in c3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il pedone in c3 difende il pedone in d4, che la donna in d8 attacca [[f:1]]. Lasciando c2, la mossa apre la strada alla donna in d1 [[f:2]]. Ora l'alfiere in f8 non ha più libera la casa b4, controllata dal pedone in c3 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f1c4]], è quasi allo stesso livello [[f:5]][[f:6]]. Tra giocatori da 1400 a 1799 [[l:P:c2c3]] si vede nel 12,4% delle partite [[f:7]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:f8d6]], compare nel 69,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d8","casa":"d4","chi":"q","con":"p","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [3] {"kind":"controlla-casa","params":{"casa":"b4","chi":"f8","da":"c3","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"c2c3"} [4] {"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"c2c3"} [6] {"a":"c2c3","b":"f1c4","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":12.418679640210444,"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/8/PPP2PPP/R1BQKBNR w KQkq -","type":"frequenza","uci":"c2c3"} [8] {"level":3,"percent":69.12736386420598,"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [9] {"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8d6"}

## Posizione 112: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4

- FEN: `r1bqkbnr/ppp2ppp/3p4/8/3QPB2/8/PPP2PPP/RN2KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-eval-archive`:
  - +0.98: Nf6 Nc3 Be7 O-O-O O-O Kb1 a6 e5 dxe5 Qxe5
  - +0.99: Be7 Nc3 Nf6 O-O-O O-O Kb1 a6 e5 dxe5 Qxe5
  - +1.24: Be6 Nc3 Ne7 O-O-O Nc6 Qe3 Qd7 Nd5 Be7 Qg3
  - +1.29: Ne7 Nc3 Be6 O-O-O Nc6 Qe3 Qd7 Nd5 Be7 Qg3
  - +1.36: Bg4 Nc3 Ne7 f3 Nc6 Qe3 Be6 O-O-O Be7 h4
- Fascia: 6293 partite; vince il Bianco 57.4%, patta 5.6%, vince il Nero 37.0%
- Mosse più giocate: Nf6 45.9%, Be6 18.8%, Qf6 9.2%, c5 8.2%, Be7 6.4%
- Avversario: **Nf6** (45.9%, 2888 partite, solida)
  - Base (mossa): Il cavallo nero esce in f6 e controlla le case d5 ed e4 [[f:1]][[f:2]]. La tua risposta è [[l:Q:b1c3]], che difende il pedone in e4 [[f:3]][[f:4]].
  - Approfondita: Il Nero mette in gioco un cavallo, che guarda il centro e il tuo pedone in e4 [[f:1]][[f:2]]. La tua mossa è [[l:Q:b1c3]]: esce anche il tuo cavallo, e il pedone è difeso [[f:3]][[f:4]]. Per il Nero c'era anche [[l:P:f8e7]], che per l'analisi vale quasi lo stesso [[f:5]][[f:6]]. Il pedone in e4 adesso ha il suo guardiano [[f:4]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QPB2/8/PPP2PPP/RN2KB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QPB2/8/PPP2PPP/RN2KB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"migliore","uci":"b1c3"} [4] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"r1bqkbnr/ppp2ppp/3p4/8/3QPB2/8/PPP2PPP/RN2KB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"f8e7","distacco":"minimo","pos":"r1bqkbnr/ppp2ppp/3p4/8/3QPB2/8/PPP2PPP/RN2KB1R b KQkq -","secondo":true,"type":"confronto"}

## Posizione 113: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 Nf6 6. e5

- FEN: `r1bqkb1r/pppp1ppp/5n2/4P3/3Q4/8/PPP2PPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +1.75: c5 Qe3 Nd5 Qf3 Nc7 Bc4 d5 exd6 Ne6 Bb5+
  - +2.02: Ng8 Nc3 c6 Ne4 Qb6 Nd6+ Bxd6 Qxd6 c5 Bd3
  - +3.10: Qe7 Be3 Ng8 Nc3 c6 O-O-O f6 Bf4 fxe5 Bxe5
- Fascia: 33488 partite; vince il Bianco 63.8%, patta 4.2%, vince il Nero 32.1%
- Mosse più giocate: Qe7 43.5%, c5 23.5%, Ng8 18.8%, Nh5 12.8%, Ng4 0.6%
- Fine della linea: copertura

## Posizione 114: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 c5 6. Qe3

- FEN: `r1bqkbnr/pp1p1ppp/8/2p5/4P3/4Q3/PPP2PPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +1.38: d6 Nc3 Nf6 Qg3 Bd7 Bd2 Be7 Qxg7 Rg8 Qh6
  - +1.52: a6 Nc3 d6 Qg3 Be6 Bf4 Qb6 O-O-O O-O-O Rd2
  - +1.59: Nf6 e5 Nd5 Qf3 Nc7 Bc4 d5 exd6 Ne6 Bb5+
  - +1.65: Be7 Qg3 d5 Qxg7 Bf6 Qg3 Ne7 Nc3 a6 Qf3
  - +1.66: d5 exd5+ Be7 Bb5+ Kf8 O-O Qxd5 Re1 Qd4 Qf3
- Fascia: 11126 partite; vince il Bianco 57.0%, patta 4.5%, vince il Nero 38.5%
- Mosse più giocate: d6 32.0%, Nf6 28.3%, Be7 8.0%, b6 7.5%, Qe7 4.9%
- Fine della linea: copertura

## Posizione 115: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 Qf6 6. Qe3

- FEN: `r1b1kbnr/pppp1ppp/5q2/8/4P3/4Q3/PPP2PPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +0.48: Bb4+ c3 Be7 Bd3 Qh6 O-O Qxe3 Bxe3 d6 f4
  - +0.57: b6 Nc3 Bb7 Nb5 Bc5 Qg3 Kf8 f3 a6 Nc3
  - +0.82: Qh6 Nc3 Qxe3+ Bxe3 Bb4 Bd4 Nf6 O-O-O Bxc3 Bxc3
  - +1.05: Qe5 Nc3 Bc5 Qf3 Nf6 Bf4 Qe7 O-O-O d6 Bb5+
  - +1.26: Qb6 Qg3 Qg6 Qxc7 Qxe4+ Be3 Qc6 Qe5+ Qe6 Qd4
- Fascia: 3000 partite; vince il Bianco 53.1%, patta 4.9%, vince il Nero 42.0%
- Mosse più giocate: b6 35.7%, Bb4+ 15.9%, d6 15.2%, Qb6 9.9%, Bd6 7.5%
- Fine della linea: copertura

## Posizione 116: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 b6 6. Nc3

- FEN: `r1bqkbnr/p1pp1ppp/1p6/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 27, fonte `lichess-cloud-eval`:
  - +1.42: Bb7 Nb5 Ne7 Bg5 a6 Qxb6 axb5 Qxb7 Rb8 Qa7
  - +1.74: c6 Bf4 Nf6 e5 Nh5 Be3 Bc5 Qe4 O-O O-O-O
  - +2.02: Ne7 Bf4 Nc6 Qe3 Bc5 Qg3 O-O Bxc7 Qf6 Bf4
  - +2.05: Qf6 e5 Qc6 Bc4 Ne7 Bf4 Bb7 e6 fxe6 Bb5
  - +2.11: a6 Nd5 d6 Bg5 f6 Qc3 Ra7 Be3 Ne7 Bc4
- Fascia: 16570 partite; vince il Bianco 59.1%, patta 4.2%, vince il Nero 36.6%
- Mosse più giocate: Bb7 38.3%, Bc5 33.4%, Nf6 13.4%, c5 3.6%, Qf6 3.4%
- Fine della linea: copertura

## Posizione 117: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nb3 Bb6 6. Qe2

- FEN: `r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP1QPPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.14: a5 a4 Nf6 Nc3 O-O Be3 Bxe3 Qxe3 d5 O-O-O
  - +0.14: Nf6 Nc3 a5 a4 O-O Be3 Bxe3 Qxe3 d5 O-O-O
  - +0.23: Nge7 a4 d5 a5 Bd4 c3 Bf6 g3 dxe4 Bg2
  - +0.24: d6 Nc3 a5 Be3 a4 Bxb6 axb3 Be3 bxa2 Rxa2
  - +0.39: Nd4 Nxd4 Bxd4 g3 Ne7 Bg2 O-O c3 Bb6 c4
- Fascia: 1320 partite; vince il Bianco 54.6%, patta 3.3%, vince il Nero 42.1%
- Mosse più giocate: d6 44.8%, Nf6 17.3%, Nge7 17.0%, Qf6 11.4%, Qe7 3.8%
- Avversario: **d6** (44.8%, 592 partite, solida)
  - Base (mossa): Il pedone in d6 tiene d'occhio la casa e5 al centro [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il pedone in d6 tiene d'occhio la casa e5 al centro [[f:1]]. La casa d7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. L'analisi preferisce [[l:P:a7a5]], ma questa mossa è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:d7d6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 44,8% delle partite [[f:6]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 64,6% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP1QPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP1QPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1N6/PPP1QPPP/RNB1KB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP1QPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"a7a5"} [5] {"a":"a7a5","b":"d7d6","distacco":"minimo","pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP1QPPP/RNB1KB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":3,"percent":44.84848484848485,"pos":"r1bqk1nr/pppp1ppp/1bn5/8/4P3/1N6/PPP1QPPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"level":3,"percent":64.64646464646465,"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1N6/PPP1QPPP/RNB1KB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [8] {"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1N6/PPP1QPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 118: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Nxd4 6. Qxd4

- FEN: `r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.94: d6 Bf4 Be7 O-O-O O-O f3 Be6 Kb1 Nd7 h4
  - +1.54: Bd6 Nb5 O-O Nxd6 cxd6 Bd3 Qa5+ c3 Re8 O-O
  - +1.80: Qe7 Bf4 Qb4 O-O-O Qxd4 Rxd4 c6 e5 Nh5 Bd2
  - +1.83: d5 Bg5 dxe4 Qxd8+ Kxd8 O-O-O+ Bd6 Nxe4 Ke7 g3
  - +1.88: c5 Qd3 d6 Bf4 a6 O-O-O Be6 Bxd6 Bxd6 Qxd6
- Fascia: 97149 partite; vince il Bianco 55.9%, patta 4.8%, vince il Nero 39.2%
- Mosse più giocate: d6 35.2%, c5 18.2%, b6 16.8%, Be7 12.2%, Qe7 5.6%
- Fine della linea: copertura

## Posizione 119: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 6. Nxc6

- FEN: `r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.08: bxc6 Bd3 d5 Bd2 O-O O-O a5 Re1 Re8 a3
  - +0.39: Bxc3+ bxc3 bxc6 Bd3 O-O O-O Re8 Re1 d6 Bg5
  - +0.58: dxc6 Qxd8+ Kxd8 Bd2 Be6 Be2 Re8 a3 Bf8 f4
  - +6.60: O-O Nxd8 Bxc3+ bxc3 Rxd8 f3 d6 c4 Be6 Qd2
- Fascia: 46115 partite; vince il Bianco 46.0%, patta 5.8%, vince il Nero 48.2%
- Mosse più giocate: bxc6 80.2%, Bxc3+ 13.6%, dxc6 6.1%, b6 0.1%, Nxe4 0.0%
- Fine della linea: copertura

## Posizione 120: 1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Qb3

- FEN: `rn1qkbnr/ppp2ppp/8/4p3/4P3/1Q6/PPP2PPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-cloud-eval`:
  - +1.46: Nd7 Qxb7 Ngf6 Qc6 Rb8 Bb5 Rb6 Qc4 a6 Ba4
  - +1.87: b6 Nc3 a6 Nd5 Bd6 Qg3 Kf8 Bg5 Qe8 O-O-O
  - +2.11: c6 Qxb7 Nd7 Be3 Ngf6 Qxc6 Bc5 Bxc5 Rc8 Qa4
  - +2.18: Nf6 Bc4 Qe7 Qxb7 Qb4+ Qxb4 Bxb4+ Bd2 Bxd2+ Nxd2
  - +2.26: Qd6 Qxb7 Qb4+ Qxb4 Bxb4+ Nd2 Nf6 f3 Nfd7 a3
- Fascia: 1556 partite; vince il Bianco 75.8%, patta 1.8%, vince il Nero 22.4%
- Mosse più giocate: b6 76.3%, Nf6 5.3%, Qc8 4.4%, Nc6 4.0%, Nd7 3.6%
- Fine della linea: copertura

## Posizione 121: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6 5. Nc3 Bc5 6. h3

- FEN: `r1bqk2r/ppp2ppp/2p2n2/2b5/4P3/2N4P/PPPP1PP1/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +1.46: Be6 d3 Qd7 f4 O-O-O Qf3 Qd4 Be2 g6 a3
  - +1.47: b5 a3 a5 g3 Ba6 Bg2 O-O d3 b4 axb4
  - +1.55: Qe7 d3 Be6 g3 Bd4 Bg2 O-O-O Ne2 Bb6 a4
- Fascia: 13442 partite; vince il Bianco 52.9%, patta 3.6%, vince il Nero 43.5%
- Mosse più giocate: Qd4 32.1%, O-O 26.6%, h5 20.2%, Be6 7.5%, Qe7 3.0%
- Fine della linea: copertura

## Posizione 122: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3

- FEN: `rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.20: e6 h4 h6 Ne5 Bh7 Bd3 Bxd3 Qxd3 Nd7 Qe2
  - +0.20: Nd7 h4 h6 Bd3 Bxd3 Qxd3 e6 Bf4 Ngf6 O-O-O
  - +0.43: Nf6 h4 Nh5 Nxh5 Bxh5 Bf4 e6 Be2 Nd7 Qd2
  - +1.05: Qd6 h4 h6 Ne5 Nd7 Nc4 Qd5 Be2 Ngf6 O-O
  - +1.85: Qa5+ Bd2 Qb6 h4 Nf6 Bc4 e6 Qe2 Nbd7 h5
- Fascia: 44049 partite; vince il Bianco 51.7%, patta 4.9%, vince il Nero 43.4%
- Mosse più giocate: e6 34.1%, Nf6 31.4%, Nd7 19.5%, h6 11.6%, c5 1.0%
- Fine della linea: copertura

## Posizione 123: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3

- FEN: `rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.29: Bd6 Bd3 O-O Ne2 Re8 Qc2 h6 O-O Nd7 h3
  - +0.40: g6 Bd3 Bg7 Ne2 O-O O-O Re8 Nf4 Nd7 a4
  - +0.43: Bf5 Ne2 Nd7 Ng3 Be6 Bd3 g6 Ne2 Bg7 Nf4
  - +0.43: Nd7 Bd3 Bd6 Qe2+ Qe7 Qxe7+ Bxe7 Ne2 Nb6 h4
  - +0.45: Na6 Bxa6 bxa6 Ne2 Be7 O-O O-O Qa4 Qb6 Qc2
- Fascia: 8778 partite; vince il Bianco 57.1%, patta 4.9%, vince il Nero 37.9%
- Mosse più giocate: Bd6 69.1%, Be7 11.3%, Bf5 8.1%, Be6 5.4%, c5 3.3%
- Avversario: **Bd6** (69.1%, 6068 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in d6, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in d6, da dove controlla la casa e5 al centro [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:g7g6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f8d6]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 69,1% delle partite [[f:7]]. Aspettati [[l:Q:f1d3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 67,5% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d6","da":"f8","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8d6"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"b"},"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8d6"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"f8d6"} [4] {"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"f8d6"} [6] {"a":"f8d6","b":"g7g6","distacco":"minimo","pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":69.12736386420598,"pos":"rnbqkb1r/pp3ppp/2p2p2/8/3P4/2P5/PP3PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"f8d6"} [8] {"level":3,"percent":67.52390372568414,"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 124: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4 Nf6

- FEN: `r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.88: Nc3 Be7 O-O-O O-O f3 a6 g4 b5 g5 Nh5
  - +0.82: f3 Be7 Nc3 Be6 O-O-O Nd7 Qd2 Bf6 h4 h5
  - +0.82: Be2 Be7 Nc3 O-O O-O-O Be6 h4 Ng4 Bg3 Bf6
  - +0.74: h4 c6 Nc3 Be6 O-O-O Qa5 Bc4 O-O-O Qd3 Rd7
  - +0.70: a3 Be7 Nc3 O-O O-O-O Be6 Be2 Re8 h4 a6
- Fascia: 3125 partite; vince il Bianco 56.2%, patta 6.1%, vince il Nero 37.8%
- Mosse più giocate: Nc3 46.8%, e5 38.2%, Bc4 4.9%, Bd3 2.7%, Nd2 1.7%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il tuo cavallo esce in c3 e difende il pedone in e4, attaccato dal cavallo in f6 [[f:1]][[f:2]]. Con questa mossa anche l'arrocco lungo è più vicino [[f:3]].
  - Approfondita: Sviluppo e difesa nella stessa mossa: il cavallo in c3 protegge il pedone in e4 [[f:1]][[f:2]]. Guarda anche la casa d5 [[f:4]]. In più si libera la strada per l'arrocco lungo [[f:3]]. L'alternativa [[l:P:f2f3]] per l'analisi vale quasi lo stesso [[f:5]][[f:6]]. Il Nero può rispondere con [[l:Q:f8e7]] [[f:7]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","type":"migliore","uci":"b1c3"} [6] {"a":"b1c3","b":"f2f3","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/8/PPP2PPP/RN2KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R b KQkq -","type":"migliore","uci":"f8e7"}

## Posizione 125: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nb3 Bb6 6. Qe2 d6

- FEN: `r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1N6/PPP1QPPP/RNB1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-cloud-eval`:
  - +0.33: Nc3 a5 Be3 a4 Bxb6 axb3 Be3 bxa2 Rxa2 Rxa2
  - +0.21: Be3 Qf6 Nc3 Nge7 Qd2 Be6 O-O-O O-O-O Nd5 Qg6
  - 0.00: a4 Be6 Nc3 Nge7 Nd5 O-O a5 Bc5 Qd1 Re8
  - 0.00: a3 Nf6 Be3 O-O Nc3 Na5 Bxb6 Nxb3 cxb3 axb6
  - -0.14: f3 a5 a4 Be6 Be3 Bxe3 Qxe3 Qh4+ g3 Qh6
- Fascia: 594 partite; vince il Bianco 55.9%, patta 3.0%, vince il Nero 41.1%
- Mosse più giocate: Nc3 64.6%, Be3 29.3%, a4 2.4%, Bf4 1.5%, f3 1.0%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa il cavallo in c3, da dove controlla la casa d5 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c1e3]], è quasi allo stesso livello [[f:4]][[f:5]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:b1c3]] compare nel 64,6% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799 è [[l:Q:g8f6]], che compare nel 60,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:a7a5]] [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1N6/PPP1QPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1N6/PPP1QPPP/RNB1KB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1NN5/PPP1QPPP/R1B1KB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1N6/PPP1QPPP/RNB1KB1R w KQkq -","type":"migliore","uci":"b1c3"} [5] {"a":"b1c3","b":"c1e3","distacco":"minimo","pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1N6/PPP1QPPP/RNB1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":64.64646464646465,"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1N6/PPP1QPPP/RNB1KB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [7] {"level":3,"percent":60.3448275862069,"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1NN5/PPP1QPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1NN5/PPP1QPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"a7a5"}

## Posizione 126: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6

- FEN: `rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.30: Bd3 O-O Qc2 Re8+ Ne2 h6 O-O Nd7 Ng3 Nb6
  - +0.18: Be3 Na6 Bxa6 bxa6 Ne2 O-O O-O Re8 Re1 Be6
  - 0.00: Nf3 O-O Bd3 Re8+ Be3 Bf4 O-O Bxe3 fxe3 Rxe3
  - 0.00: Qc2 Qe7+ Be3 Bf4 Qe2 Bd6 Qc2
  - -0.02: Bc4 O-O Ne2 Re8 O-O Qc7 Ng3 Be6 Re1 Nd7
- Fascia: 6066 partite; vince il Bianco 55.1%, patta 5.1%, vince il Nero 39.8%
- Mosse più giocate: Bd3 67.5%, Nf3 19.0%, Bc4 3.9%, h3 2.3%, Be3 2.2%
- La tua mossa: **Bd3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3, da dove controlla la casa e4 al centro [[f:1]][[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c1e3]], che però è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:f1d3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 67,5% delle partite [[f:6]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:e8g8]], compare nell'88,9% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"controlla-centro","params":{"case":"e4","da":"d3","pezzo":"b"},"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"f1d3"} [3] {"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"f1d3"} [5] {"a":"f1d3","b":"c1e3","distacco":"minimo","pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":3,"percent":67.52390372568414,"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2P5/PP3PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [7] {"level":3,"percent":88.92531023179583,"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [8] {"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e8g8"}

## Posizione 127: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4 Nf6 7. Nc3

- FEN: `r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-cloud-eval`:
  - +0.95: Be7 O-O-O O-O f3 Be6 Kb1 Nd7 Qd2 Bf6 h4
  - +1.43: c6 O-O-O Be6 Bc4 Qb6 Bxe6 fxe6 Bxd6 O-O-O Qxb6
  - +1.43: Be6 O-O-O c6 Bc4 Qb6 Bxe6 fxe6 Bxd6 O-O-O Qxb6
  - +1.47: Bg4 h3 Be6 O-O-O c6 Bc4 Qb6 Bxe6 fxe6 Bxd6
  - +1.53: Nh5 Be3 Nf6 O-O-O Ng4 Bf4 Be7 h3 Bf6 Bb5+
- Fascia: 9197 partite; vince il Bianco 60.9%, patta 4.5%, vince il Nero 34.7%
- Mosse più giocate: Be7 63.0%, Be6 12.0%, c5 10.6%, g6 3.6%, Qe7 2.1%
- Avversario: **Be7** (63.0%, 5791 partite, solida)
  - Base (mossa): L'alfiere nero esce in e7 e il Nero si avvicina all'arrocco corto [[f:1]][[f:2]]. La tua risposta nel repertorio è [[l:Q:f2f3]] [[f:3]].
  - Approfondita: L'alfiere nero esce in e7 [[f:1]]. Con la stessa mossa l'arrocco corto del Nero è più vicino [[f:2]]. La tua mossa nel repertorio è [[l:Q:f2f3]], che lasciando f2 apre la strada alla donna in d4 [[f:6]]. Per l'analisi il Nero aveva anche [[l:P:c7c6]], poco indietro rispetto all'alfiere [[f:4]][[f:5]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"kind":"controlla-casa","params":{"casa":"g4","chi":"c8","da":"f3","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -","type":"effetto","uci":"f2f3"} [4] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R b KQkq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c7c6","distacco":"piccolo","pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -","type":"effetto","uci":"f2f3"}

## Posizione 128: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nb3 Bb6 6. Qe2 d6 7. Nc3

- FEN: `r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1NN5/PPP1QPPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-cloud-eval`:
  - +0.16: a5 Be3 a4 Bxb6 axb3 Be3 bxa2 Rxa2 Rxa2 Nxa2
  - +0.25: Nf6 Be3 Be6 O-O-O Qe7 g3 O-O-O Bg2 Kb8 Rhe1
  - +0.28: Nge7 Be3 O-O O-O-O f5 Bxb6 axb6 f4 fxe4 Qxe4
  - +0.29: Be6 Be3 Nf6 O-O-O Qe7 g3 O-O-O Bg2 Kb8 Rhe1
  - +0.45: Bd7 Be3 Bxe3 Qxe3 Qh4 Nb5 O-O-O g3 Qh6 Nxa7+
- Fascia: 1334 partite; vince il Bianco 56.9%, patta 3.3%, vince il Nero 39.8%
- Mosse più giocate: Nf6 60.3%, Be6 14.8%, Nge7 10.0%, h6 5.6%, a6 3.2%
- Avversario: **Nf6** (60.3%, 805 partite, solida)
  - Base (mossa): Il cavallo esce in f6 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il cavallo esce in f6 e tiene d'occhio le case d5 ed e4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:a7a5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:g8f6]] compare nel 60,3% delle partite [[f:7]]. Aspettati [[l:Q:c1e3]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 70,7% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1NN5/PPP1QPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1NN5/PPP1QPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1NN5/PPP1QPPP/R1B1KB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"pos":"r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN5/PPP1QPPP/R1B1KB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1NN5/PPP1QPPP/R1B1KB1R b KQkq -","type":"migliore","uci":"a7a5"} [6] {"a":"a7a5","b":"g8f6","distacco":"minimo","pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1NN5/PPP1QPPP/R1B1KB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":60.3448275862069,"pos":"r1bqk1nr/ppp2ppp/1bnp4/8/4P3/1NN5/PPP1QPPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":3,"percent":70.68676716917923,"pos":"r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN5/PPP1QPPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [9] {"pos":"r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN5/PPP1QPPP/R1B1KB1R w KQkq -","type":"migliore","uci":"c1e3"}

## Posizione 129: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3

- FEN: `rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.25: O-O Ne2 Na6 Qc2 g6 h4 h5 Bh6 Re8 O-O-O
  - +0.32: c5 Qe2+ Qe7 Qxe7+ Kxe7 Ne2 Nc6 Be3 cxd4 Nxd4
  - +0.35: Na6 Qc2 h5 Ne2 O-O O-O Nc7 c4 Ne6 b3
  - +0.37: Nd7 Ne2 O-O Qc2 h6 O-O Re8 Ng3 Nb6 Bd2
  - +0.44: Qc7 Qc2 h6 Ne2 O-O h3 Re8 O-O Nd7 Re1
- Fascia: 4271 partite; vince il Bianco 58.4%, patta 5.0%, vince il Nero 36.6%
- Mosse più giocate: O-O 88.9%, Be6 6.2%, Nd7 1.6%, Qe7+ 1.2%, Qc7 0.7%
- Avversario: **O-O** (88.9%, 3798 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa la posizione è in equilibrio [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c6c5]], è quasi allo stesso livello [[f:3]][[f:4]]. [[l:P:e8g8]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nell'88,9% delle partite [[f:5]]. Aspettati [[l:Q:d1c2]]: è la risposta più giocata del Bianco tra giocatori da 1400 a 1799 (nel 45,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [3] {"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","type":"migliore","uci":"e8g8"} [4] {"a":"e8g8","b":"c6c5","distacco":"minimo","pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","secondo":true,"type":"confronto"} [5] {"level":3,"percent":88.92531023179583,"pos":"rnbqk2r/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":3,"percent":45.91675447839832,"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -","top":true,"type":"frequenza","uci":"d1c2"} [7] {"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -","type":"migliore","uci":"d1c2"}

## Posizione 130: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4 Nf6 7. Nc3 Be7

- FEN: `r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 38, fonte `lichess-cloud-eval`:
  - +0.93: f3 O-O O-O-O Be6 Kb1 Nd7 h4 Bf6 Qd2 Re8
  - +0.92: O-O-O O-O f3 Be6 Kb1 Nd7 h4 Bf6 Qd2 Re8
  - +0.86: Be2 O-O O-O-O Be6 h4 Ng4 Bg3 Re8 f3 Bf6
  - +0.86: h4 Be6 O-O-O O-O Be2 Ng4 Bg3 Re8 Qd2 Nf6
  - +0.74: Qd2 O-O O-O-O Be6 f3 a6 Kb1 b5 Be2 Nd7
- Fascia: 6560 partite; vince il Bianco 59.0%, patta 4.7%, vince il Nero 36.2%
- Mosse più giocate: O-O-O 73.4%, e5 6.5%, Bc4 6.5%, f3 4.8%, Be2 2.8%
- La tua mossa: **f3** (regola: migliore)
  - Base (mossa): Il tuo pedone in f3 controlla la casa g4: se l'alfiere in c8 si mette lì, può essere preso [[f:1]]. Lasciando f2, apri anche la strada alla tua donna in d4 [[f:2]].
  - Approfondita: Una mossa di pedone che mette ordine: la casa g4 ora è sorvegliata [[f:1]]. La casa f2 si libera e si apre la strada alla donna in d4 [[f:2]]. Con [[l:P:e1c1]] la differenza sarebbe minima [[f:3]][[f:4]]. Il Nero può rispondere con [[l:Q:c8e6]], che mette in gioco l'alfiere [[f:5]][[f:6]].
  - Fatti: [1] {"kind":"controlla-casa","params":{"casa":"g4","chi":"c8","da":"f3","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -","type":"effetto","uci":"f2f3"} [2] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -","type":"effetto","uci":"f2f3"} [3] {"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -","type":"migliore","uci":"f2f3"} [4] {"a":"f2f3","b":"e1c1","distacco":"minimo","pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N5/PPP2PPP/R3KB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"migliore","uci":"c8e6"} [6] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"effetto","uci":"c8e6"}

## Posizione 131: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nb3 Bb6 6. Qe2 d6 7. Nc3 Nf6

- FEN: `r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN5/PPP1QPPP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.43: Be3 Be6 O-O-O Qe7 Kb1 Bxe3 Qxe3 a6 g3 O-O-O
  - +0.31: Bg5 h6 Be3 Be6 O-O-O Qe7 g3 O-O-O Bxb6 axb6
  - +0.16: Bf4 O-O O-O-O Ng4 Bg3 Qg5+ Qd2 Qxd2+ Rxd2 f5
  - +0.04: f3 Be6 Be3 Qe7 O-O-O O-O-O Bxb6 axb6 Nd4 Rhe8
  - -0.06: h3 Qe7 Bg5 Be6 O-O-O h6 Be3 O-O-O Bxb6 axb6
- Fascia: 1194 partite; vince il Bianco 55.1%, patta 3.2%, vince il Nero 41.7%
- Mosse più giocate: Be3 70.7%, Bg5 13.3%, f3 11.2%, Bf4 1.5%, Nd5 1.4%
- La tua mossa: **Be3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e3, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e3, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c1g5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:c1e3]] è la scelta più giocata tra giocatori da 1400 a 1799 in questa posizione, nel 70,7% delle partite [[f:7]]. Tra giocatori da 1400 a 1799 la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nel 47,5% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c8e6]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN5/PPP1QPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e3","pezzo":"b"},"pos":"r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN5/PPP1QPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN5/PPP1QPPP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1e3"} [4] {"pos":"r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN1B3/PPP1QPPP/R3KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN5/PPP1QPPP/R1B1KB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"c1g5","distacco":"minimo","pos":"r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN5/PPP1QPPP/R1B1KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":3,"percent":70.68676716917923,"pos":"r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN5/PPP1QPPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [8] {"level":3,"percent":47.50542299349241,"pos":"r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN1B3/PPP1QPPP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN1B3/PPP1QPPP/R3KB1R b KQkq -","type":"migliore","uci":"c8e6"} [10] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN1B3/PPP1QPPP/R3KB1R b KQkq -","type":"effetto","uci":"c8e6"}

## Posizione 132: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O

- FEN: `rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -`
- Valutazione (dal Bianco), profondità 42, fonte `lichess-eval-archive`:
  - +0.29: Qc2 h6 Ne2 Re8 O-O Nd7 Be3 Nf8 Rfe1 Bg4
  - +0.27: Ne2 Re8 Qc2 h6 O-O Nd7 Be3 Nf8 Rfe1 Bg4
  - +0.24: Be3 Na6 Ne2 Nc7 O-O Nd5 Bd2 f5 c4 Nf6
  - +0.05: h3 Nd7 Ne2 Re8 b3 Nf8 O-O f5 Bf4 Ng6
  - 0.00: a4 c5 dxc5 Bxc5 Ne2 Nd7 O-O Ne5 Be4 a5
- Fascia: 3796 partite; vince il Bianco 58.4%, patta 5.2%, vince il Nero 36.4%
- Mosse più giocate: Qc2 45.9%, Ne2 35.0%, Nf3 11.4%, Be3 3.6%, h3 1.6%
- La tua mossa: **Qc2** (regola: migliore)
  - Base (mossa): Dopo questa mossa le due parti sono in equilibrio [[f:1]].
  - Approfondita: Dopo questa mossa le due parti sono in equilibrio [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:g1e2]], è quasi allo stesso livello [[f:2]][[f:3]]. Nelle partite tra giocatori da 1400 a 1799 è la mossa più giocata qui: [[l:P:d1c2]] compare nel 45,9% delle partite [[f:4]]. La risposta più giocata del Nero tra giocatori da 1400 a 1799, [[l:Q:f8e8]], compare nel 52,3% delle partite ed è anche quella dell'analisi [[f:5]][[f:6]].
  - Fatti: [1] {"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","scale":"equilibrio","side":"w","type":"valutazione"} [2] {"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -","type":"migliore","uci":"d1c2"} [3] {"a":"d1c2","b":"g1e2","distacco":"minimo","pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -","secondo":true,"type":"confronto"} [4] {"level":3,"percent":45.91675447839832,"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PP3PPP/R1BQK1NR w KQ -","top":true,"type":"frequenza","uci":"d1c2"} [5] {"level":3,"percent":52.334851936218676,"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","top":true,"type":"frequenza","uci":"f8e8"} [6] {"pos":"rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -","type":"migliore","uci":"f8e8"}

## Posizione 133: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4 Nf6 7. Nc3 Be7 8. f3

- FEN: `r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.88: Be6 O-O-O Nd7 Nd5 Bf6 Nxf6+ Qxf6 Qd2 Qe7 Be3
  - +0.88: O-O O-O-O a6 Qd2 b5 g4 b4 Ne2 a5 h4
  - +0.88: a6 Qd2 O-O g4 b5 O-O-O b4 Ne2 a5 h4
  - +1.19: Bd7 O-O-O O-O Kb1 Be6 g4 c6 Bxd6 Bxd6 Qxd6
  - +1.24: a5 O-O-O O-O g4 Be6 h4 Nd7 g5 f6 Bc4
- Fascia: 441 partite; vince il Bianco 63.9%, patta 4.5%, vince il Nero 31.5%
- Mosse più giocate: O-O 68.9%, c5 11.6%, Be6 10.0%, h6 2.7%, b6 1.8%
- Avversario: **O-O** (68.9%, 304 partite, solida)
  - Base (mossa): Con l'arrocco il re nero si ritrova in g8 e la torre gli sta accanto in f8 [[f:1]]. La risposta del repertorio è [[l:Q:g2g4]], la spinta proprio da quella parte [[f:2]].
  - Approfondita: Il re nero ora è in g8, con la torre in f8 [[f:1]]. La tua risposta è [[l:Q:g2g4]] [[f:2]]. Lasciando g2, quel pedone apre la strada all'alfiere in f1 [[f:3]]. Un'alternativa è l'arrocco lungo, [[l:Q:e1c1]], ma nel repertorio c'è la spinta [[f:4]][[f:2]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"migliore","uci":"g2g4"} [3] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"g2g4"} [4] {"kind":"arrocco","params":{"lato":"lungo","re":"c1","torre":"d1"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"e1c1"}

## Posizione 134: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nb3 Bb6 6. Qe2 d6 7. Nc3 Nf6 8. Be3

- FEN: `r1bqk2r/ppp2ppp/1bnp1n2/8/4P3/1NN1B3/PPP1QPPP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.37: Be6 O-O-O Qe7 g3 O-O-O Bg2 Kb8 Bxb6 axb6 Rhe1
  - +0.40: Qe7 O-O-O Be6 g3 O-O-O Bg2 Kb8 Bxb6 axb6 Rhe1
  - +0.45: O-O O-O-O Be6 f3 Nd7 f4 f5 Bxb6 axb6 exf5
  - +0.46: Bd7 O-O-O Qe7 g3 O-O-O Bg2 Kb8 Rhe1 Bg4 f3
  - +0.54: h6 O-O-O Qe7 g3 Be6 Bxb6 axb6 Bg2 O-O-O Nd4
- Fascia: 922 partite; vince il Bianco 56.2%, patta 2.9%, vince il Nero 40.9%
- Mosse più giocate: O-O 47.5%, Bxe3 18.9%, Bg4 12.6%, Be6 11.3%, Qe7 3.0%
- Fine della linea: copertura

## Posizione 135: 1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. c3 Bd6 7. Bd3 O-O 8. Qc2

- FEN: `rnbq1rk1/pp3ppp/2pb1p2/8/3P4/2PB4/PPQ2PPP/R1B1K1NR b KQ -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.25: Re8+ Ne2 h6 O-O Nd7 Be3 Nf8 h3 Be6 Rad1
  - +0.28: h6 Ne2 Re8 O-O Nd7 Ng3 Nb6 Bd2 a5 Rfe1
  - +0.31: h5 Ne2 Re8 Be3 Nd7 O-O-O Nf8 c4 Be6 Kb1
  - +0.32: c5 Ne2 h6 Be3 Qc7 dxc5 Bxc5 Bf4 Qb6 O-O
  - +0.44: Kh8 Ne2 Nd7 O-O Re8 Bd2 Nf8 Rae1 g6 c4
- Fascia: 1756 partite; vince il Bianco 59.0%, patta 4.4%, vince il Nero 36.6%
- Mosse più giocate: Re8+ 52.3%, g6 24.8%, h6 12.7%, h5 5.3%, f5 2.4%
- Fine della linea: copertura

## Posizione 136: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4 Nf6 7. Nc3 Be7 8. f3 O-O

- FEN: `r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - +0.82: g4 c6 O-O-O Be6 Bxd6 Bxd6 Qxd6 Qa5 a3 Rfd8
  - +0.81: O-O-O a6 Qf2 c6 h4 Be6 h5 h6 Qg3 Kh8
  - +0.78: Qd2 Be6 O-O-O a6 g4 b5 Kb1 c6 h4 d5
  - +0.52: a3 Be6 O-O-O a6 Qd2 b5 g4 Rb8 g5 Nh5
  - +0.51: Rg1 c6 O-O-O Ne8 Qd2 b5 Ne2 Be6 Nd4 Qb6
- Fascia: 311 partite; vince il Bianco 64.3%, patta 3.9%, vince il Nero 31.8%
- Mosse più giocate: O-O-O 82.6%, g4 8.7%, Bc4 2.3%, Be2 1.9%, Bd3 1.3%
- La tua mossa: **g4** (regola: migliore)
  - Base (mossa): Il pedone in g4 parte all'attacco dalla parte del re nero [[f:2]]. Lasciando g2, apre anche la strada all'alfiere in f1 [[f:1]].
  - Approfondita: Una spinta energica dalla parte dove sta il re nero [[f:2]]. Il pedone controlla la casa h5, dove il cavallo nero non potrà andare tranquillo [[f:2]]. Una possibile continuazione è [[l:P:g2g4 c7c6 e1c1 c8e6 f4d6 e7d6 d4d6]], in cui il Bianco guadagna materiale [[f:3]]. Per l'analisi, [[l:P:g2g4]] è la prima scelta in questa posizione [[f:4]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"g2g4"} [2] {"kind":"controlla-casa","params":{"casa":"h5","chi":"f6","da":"g4","pezzo":"n"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"g2g4"} [3] {"base":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","line":["g2g4","c7c6","e1c1","c8e6","f4d6","e7d6","d4d6"],"points":1,"side":"w","type":"materiale"} [4] {"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"migliore","uci":"g2g4"}

## Posizione 137: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Bf4 Nf6 7. Nc3 Be7 8. f3 O-O 9. g4

- FEN: `r1bq1rk1/ppp1bppp/3p1n2/8/3QPBP1/2N2P2/PPP4P/R3KB1R b KQ -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.88: Be6 O-O-O c6 Bxd6 Bxd6 Qxd6 Qa5 a3 Rad8 Qf4
  - +0.91: c6 O-O-O Be6 Bxd6 Bxd6 Qxd6 Qa5 a3 Rad8 Qf4
  - +0.98: Nd7 O-O-O Ne5 Qe3 f6 h4 c6 Ne2 Qa5 Qb3+
  - +0.99: Ne8 O-O-O c6 h4 Be6 Qd2 b5 Kb1 b4 Na4
  - +1.01: a6 O-O-O b5 Qd2 b4 Ne2 a5 h4 Be6 Kb1
- Fascia: 30 partite; vince il Bianco 70.0%, patta 0.0%, vince il Nero 30.0%
- Mosse più giocate: c5 43.3%, Be6 13.3%, Nd7 13.3%, h6 13.3%, d5 6.7%
- Fine della linea: dati-insufficienti
