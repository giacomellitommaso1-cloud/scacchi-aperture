# Scheda dei fatti: Three Knights Opening (Bianco, livello 1)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w1-three-knights-opening` (classica-tattica), albero `w1-three-knights-opening`
- Metriche: solidità -7 cp, popolarità 11.0%, posizioni da imparare 12, copertura alla mossa 5 16.6%, S 0.54, T 0.06
- Pro: Scelta più comune: i giocatori della tua fascia fanno queste mosse di partenza con una frequenza dell'11%, contro una del 4% per «Sistema Londra accelerato» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"popularity","treeId":"w1-three-knights-opening","type":"metrica","value":0.11047229272058502} [2] {"metric":"popularity","treeId":"w1-queen-s-pawn-game-accelerated-london-system","type":"metrica","value":0.037090418529330905}
- Pro: Più prevedibile: il 17% delle partite segue le tue linee fino alla tua 5ª mossa, contro il 3% di «Sistema Londra accelerato» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w1-three-knights-opening","type":"metrica","value":0.16620767707680367} [2] {"metric":"coverage5","treeId":"w1-queen-s-pawn-game-accelerated-london-system","type":"metrica","value":0.02713630646996216}
- Pro: Schema più ripetitivo: le tue prime 5 mosse sono le stesse nel 54% delle linee, contro il 29% di «Sistema Londra accelerato» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"S","treeId":"w1-three-knights-opening","type":"metrica","value":0.5430484628728836} [2] {"metric":"S","treeId":"w1-queen-s-pawn-game-accelerated-london-system","type":"metrica","value":0.2850610501251969}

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
- La tua mossa: **e4** (regola: identita)
  - Base (mossa): Il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il pedone in e4 occupa il centro e controlla la casa d5 [[f:1]][[f:2]]. Lasciando e2, la mossa dà più spazio all'alfiere in f1 e alla donna in d1 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Apertura di pedone di Re» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:e2e4]] è la scelta più giocata della tua fascia in questa posizione, nel 68,8% delle partite [[f:8]]. La risposta più giocata del Nero, [[l:Q:e7e5]], compare nel 60% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"e4","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [3] {"kind":"apre","params":{"pezzi":"bf1 qd1"},"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e2e4"} [4] {"openingId":"596d40279b","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e2e4"} [7] {"a":"e2e4","b":"d2d4","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":68.7772562996538,"pos":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e2e4"} [9] {"level":2,"percent":60.0237314154908,"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [10] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"}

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
- Avversario: **e5** (66.9%, 10249468 partite, solida)
  - Base (mossa): Con questa mossa il pedone in e5 occupa il centro e controlla la casa d4 [[f:1]][[f:2]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in e5 occupa il centro e controlla la casa d4 [[f:1]][[f:2]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «Apertura di pedone di Re» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c6]], è quasi allo stesso livello [[f:6]][[f:7]]. Nella tua fascia è la mossa più giocata qui: [[l:P:e7e5]] compare nel 60% delle partite [[f:8]]. La risposta più giocata del Bianco, [[l:Q:g1f3]], compare nel 65,1% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [4] {"openingId":"83ef9e2dee","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [7] {"a":"e7e5","b":"c7c6","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":60.0237314154908,"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [9] {"level":2,"percent":65.13952765056794,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [10] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 2: 1. e4 e5

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5
  - +0.13: Nc3 Nc6 Nf3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6
  - +0.11: Bc4 Nf6 Nc3 Nc6 d3 Bb4 Nf3 d6 O-O Bxc3
  - -0.03: d3 Nc6 Nf3 Nf6 c4 Bc5 Be2 O-O O-O d6
  - -0.04: d4 exd4 Qxd4 Nc6 Qe3 Nf6 Bd2 Be7 Nc3 d5
- Fascia: 10205714 partite; vince il Bianco 50.5%, patta 5.1%, vince il Nero 44.4%
- Mosse più giocate: Nf3 52.7%, Bc4 14.3%, Qh5 10.6%, Nc3 5.9%, d4 5.0%
- La tua mossa: **Nf3** (regola: identita)
  - Base (mossa): Con questa mossa il cavallo in f3 mette sotto tiro il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f3 mette sotto tiro il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Apertura del Cavallo di Re» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:g1f3]] è la scelta più giocata della tua fascia in questa posizione, nel 65,1% delle partite [[f:8]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero (nel 67,3% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"openingId":"9d9ff38504","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":65.13952765056794,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 3: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 5370451 partite; vince il Bianco 52.0%, patta 5.0%, vince il Nero 43.0%
- Mosse più giocate: Nc6 52.7%, Nf6 17.6%, d6 9.0%, Bc5 6.8%, f6 3.4%
- Avversario: **Nc6** (52.7%, 2827794 partite, solida)
  - Base (mossa): Il cavallo in c6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «King's Knight Opening: Normal Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nella tua fascia è la mossa più giocata qui: [[l:P:b8c6]] compare nel 67,3% delle partite [[f:8]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:f1c4]], che compare nel 43,7% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:f1b5]] [[f:10]], che porta in gioco l'alfiere [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"openingId":"cf18235af4","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"level":2,"percent":43.690646542346514,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [10] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [11] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"}
- Avversario: **Nf6** (17.6%, 947883 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Difesa Russa» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. L'analisi preferisce [[l:P:b8c6]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:g8f6]] compare nel 9,5% delle partite di questa fascia [[f:8]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco: compare nel 36,8% delle partite [[f:9]]. L'analisi risponde con [[l:Q:f3e5]] [[f:10]], che prende il pedone in e5 senza che si possa riprendere [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"fac576489f","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":9.503014844650522,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":36.84290232861764,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [11] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"}

## Posizione 4: 1. e4 e5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.22: Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7
  - +0.19: Bc4 Nf6 d3 Bc5 c3 O-O O-O d6 Re1 a5
  - +0.08: Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5
  - +0.07: d4 exd4 Nxd4 Nf6 Nxc6 bxc6 Nc3 Bb4 Bd3 O-O
  - 0.00: h3 Nf6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 2862585 partite; vince il Bianco 49.7%, patta 4.8%, vince il Nero 45.4%
- Mosse più giocate: Bc4 38.9%, Nc3 30.1%, d4 10.9%, Bb5 9.8%, d3 3.0%
- La tua mossa: **Nc3** (regola: identita)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Partita dei Tre Cavalli» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi preferisce [[l:P:f1b5]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite di questa fascia la mossa [[l:P:b1c3]] si gioca nel 17,5% dei casi [[f:8]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero (nel 55,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"8dd17036a8","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [7] {"a":"f1b5","b":"b1c3","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":2,"percent":17.47753190861205,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":55.75816840776947,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [10] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 5: 1. e4 e5 2. Nf3 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.31: Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O
  - +0.22: d4 Nxe4 Nxe5 d5 Bd3 Nd7 Nxd7 Bxd7 O-O Bd6
  - +0.17: Nc3 Nc6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O
  - -0.01: d3 Nc6 g3 d5 exd5 Nxd5 Bg2 Bc5 O-O O-O
  - -0.10: Be2 Nc6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 952408 partite; vince il Bianco 55.1%, patta 5.3%, vince il Nero 39.6%
- Mosse più giocate: Nc3 34.4%, Nxe5 29.3%, Bc4 17.5%, d3 6.5%, d4 5.2%
- La tua mossa: **Nxe5** (regola: migliore)
  - Base (mossa): Il Bianco prende il pedone in e5 senza che l'avversario possa riprendere subito [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende il pedone in e5 senza che l'avversario possa riprendere subito [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Russa» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia [[l:P:f3e5]] si vede nel 30,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f6e4]], la risposta più giocata del Nero: compare nel 37,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d6]] [[f:9]], che attacca il cavallo in e5 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"openingId":"ec1ccfe453","pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [6] {"a":"f3e5","b":"d2d4","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":30.47927728073002,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [8] {"level":2,"percent":37.74228492139011,"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [9] {"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [10] {"kind":"attacca","params":{"casa":"e5","con":"p","da":"d6","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 6: 1. e4 e5 2. Nf3 Nc6 3. Nc3

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O
  - +0.44: Bb4 Nd5 Nf6 Nxb4 Nxb4 d4 exd4 e5 Ne4 Nxd4
  - +0.56: Be7 d4 exd4 Nxd4 Nf6 Nxc6 dxc6 Qxd8+ Bxd8 Bf4
- Fascia: 962891 partite; vince il Bianco 47.5%, patta 5.4%, vince il Nero 47.1%
- Mosse più giocate: Nf6 61.9%, Bc5 18.1%, d6 5.8%, Bb4 5.4%, Nd4 1.4%
- Avversario: **Nf6** (61.9%, 595978 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Partita dei Quattro Cavalli» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Partita dei Quattro Cavalli» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:f8b4]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata della tua fascia in questa posizione, nel 55,8% delle partite [[f:7]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:f1c4]], che compare nel 45,5% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d2d4]] [[f:9]], che sfida il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"8810204e4c","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"f8b4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":55.75816840776947,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":2,"percent":45.48394046181425,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [10] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"}
- Avversario: **Bc5** (18.1%, 174000 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in c5, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in c5, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:g8f6]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nella tua fascia [[l:P:f8c5]] si vede nel 21,9% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:f1c4]]: la trovi nel 47,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f3e5]] [[f:8]], che prende il pedone in e5 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"f8c5","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":21.887179732924412,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8c5"} [7] {"level":2,"percent":47.72754501266516,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [9] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"}

## Posizione 7: 1. e4 e5 2. Nf3 Nf6 3. Nxe5

- FEN: `rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 59, fonte `lichess-eval-archive`:
  - +0.24: d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O c4
  - +0.44: Nxe4 Qe2 Qe7 Qxe4 d6 d4 dxe5 dxe5 Nc6 Nc3
  - +0.57: Qe7 d4 d6 Nf3 Qxe4+ Be2 Bf5 Na3 Qe7 O-O
- Fascia: 278808 partite; vince il Bianco 57.4%, patta 5.0%, vince il Nero 37.6%
- Mosse più giocate: Nxe4 62.5%, d6 9.7%, Qe7 9.0%, Nc6 7.8%, Bc5 5.3%
- Avversario: **Nxe4** (62.5%, 174181 partite, solida)
  - Base (mossa): Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:2]]. Questa mossa porta alla posizione chiamata «Petrov's Defense: Damiano Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. La prima scelta dell'analisi è [[l:P:d7d6]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. [[l:P:f6e4]] è la scelta più giocata della tua fascia in questa posizione, nel 37,7% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:d1e2]], compare nel 59% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"openingId":"5c8907881b","pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"f6e4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":37.74228492139011,"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [8] {"level":2,"percent":58.96629998253885,"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1e2"} [9] {"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1e2"}

## Posizione 8: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.05: d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O d5
  - 0.00: h3 Bb4 Nd5 Nxd5 exd5 e4 dxc6 exf3 Qxf3 dxc6
  - 0.00: Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5
  - 0.00: a4 Bb4 Bd3 O-O O-O a5 Nd5 Bc5 c3 d6
  - 0.00: Nd5 d6 d4 Nxe4 Bb5 Nf6 Bg5 Be7 Nxe7 Qxe7
- Fascia: 868962 partite; vince il Bianco 49.1%, patta 5.7%, vince il Nero 45.3%
- Mosse più giocate: Bc4 51.3%, Bb5 16.6%, d4 12.6%, d3 8.5%, Nxe5 2.1%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Ora l'alfiere in f8 non ha più libera la casa c5, controllata dal pedone in d4 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Scotch Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:h2h3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:d2d4]] compare nel 17,4% delle partite di questa fascia [[f:8]]. Aspettati [[l:Q:e5d4]]: è la risposta più giocata del Nero (nel 60,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"openingId":"634f78d5d9","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [7] {"a":"d2d4","b":"h2h3","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":17.434018300488248,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [9] {"level":2,"percent":60.79108488178987,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 9: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Bc5

- FEN: `r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.46: Nxe5 Nxe5 d4 Bd6 dxe5 Bxe5 Bd3 Nf6 O-O O-O
  - +0.14: Bc4 Nf6 d3 O-O O-O a6 a4 d6 Bg5 h6
  - +0.12: Na4 Bd6 Bc4 Nf6 Nc3 Bc5 d3 a6 O-O d6
  - +0.09: a3 d6 Na4 a5 Nxc5 dxc5 Bc4 Qd6 d3 Be6
  - +0.02: Bb5 Nd4 O-O c6 Be2 Qc7 Bc4 Nf6 Nxd4 Bxd4
- Fascia: 190228 partite; vince il Bianco 45.4%, patta 4.8%, vince il Nero 49.8%
- Mosse più giocate: Bc4 53.7%, Bb5 12.1%, d3 9.4%, d4 7.7%, Nxe5 4.2%
- La tua mossa: **Nxe5** (regola: migliore)
  - Base (mossa): Il Bianco prende il pedone in e5 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco prende il pedone in e5 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:f1c4]], resta poco indietro [[f:4]][[f:5]]. Nelle partite di questa fascia la mossa [[l:P:f3e5]] si gioca nel 10,3% dei casi [[f:6]]. Aspettati [[l:Q:c6e5]]: è la risposta più giocata del Nero (nell'83,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"f1c4","distacco":"piccolo","pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":10.327668241254193,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [7] {"level":2,"percent":83.88768003315718,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6e5"} [8] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c6e5"}

## Posizione 10: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nxe4

- FEN: `rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.52: Qe2 Qe7 Qxe4 d6 d4 dxe5 dxe5 Nc6 Nc3 Qxe5
  - +0.31: d4 d6 Nf3 d5 Bd3 Be7 O-O Nc6 c4 Nb4
  - +0.15: d3 Nf6 d4 d6 Nf3 d5 Bd3 c5 c3 Bd6
  - 0.00: Nc3 Qe7 Qe2 Nxc3 dxc3 d6 Nf3 Qxe2+ Bxe2 Nc6
  - 0.00: Be2 d5 Nc3 Qf6 Nf3 c6 O-O Bb4 a3 Bd6
- Fascia: 173926 partite; vince il Bianco 60.6%, patta 5.2%, vince il Nero 34.2%
- Mosse più giocate: Qe2 38.3%, Bc4 14.3%, Qf3 11.3%, d3 8.3%, Bd3 5.9%
- La tua mossa: **Qe2** (regola: migliore)
  - Base (mossa): La donna in e2 attacca il cavallo in e4, che nessun pezzo protegge, e difende il pedone in f2, che il cavallo in e4 attacca [[f:1]][[f:2]]. Seguendo la linea [[l:P:d1e2 d8e7 e2e4 d7d6 d2d4 d6e5 d4e5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: La donna in e2 attacca il cavallo in e4, che nessun pezzo protegge, e difende il pedone in f2, che il cavallo in e4 attacca [[f:1]][[f:2]]. Seguendo la linea [[l:P:d1e2 d8e7 e2e4 d7d6 d2d4 d6e5 d4e5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:d2d4]], resta poco indietro [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d1e2]] compare nel 59% delle partite [[f:7]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:d7d5]]: la trovi nel 37,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d8e7]] [[f:9]], che attacca il cavallo in e5 [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"q","da":"e2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1e2"} [2] {"kind":"difende","params":{"attaccante":"e4","casa":"f2","chi":"n","con":"q","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1e2"} [3] {"base":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","line":["d1e2","d8e7","e2e4","d7d6","d2d4","d6e5","d4e5"],"points":1,"side":"w","type":"materiale"} [4] {"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1e2"} [6] {"a":"d1e2","b":"d2d4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":58.96629998253885,"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1e2"} [8] {"level":2,"percent":37.2800196447573,"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [9] {"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"d8e7"} [10] {"kind":"attacca","params":{"casa":"e5","con":"q","da":"e7","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d8e7"}

## Posizione 11: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.11: exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O
  - +0.27: Bb4 Nxe5 Bxc3+ bxc3 Qe7 f3 Nxe5 dxe5 Qxe5 Qd4
  - +0.54: d6 Bb5 exd4 Nxd4 Bd7 Bxc6 bxc6 Qf3 Qb8 O-O
  - +0.84: Bd6 dxe5 Nxe5 Nb5 Nxf3+ gxf3 Be7 Rg1 O-O Bh6
  - +0.93: d5 Nxe5 Nxe4 Qh5 Nxe5 Qxe5+ Be6 Nxe4 dxe4 Qxe4
- Fascia: 119290 partite; vince il Bianco 51.5%, patta 5.6%, vince il Nero 43.0%
- Mosse più giocate: exd4 49.9%, d5 14.5%, d6 14.0%, Bb4 10.2%, Bd6 4.0%
- Avversario: **exd4** (49.9%, 59467 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Scotch Variation Accepted» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Scotch Variation Accepted» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f8b4]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:e5d4]] compare nel 60,8% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:f3d4]], compare nel 96,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [3] {"openingId":"f5f7ceecb7","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e5d4"} [6] {"a":"e5d4","b":"f8b4","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":60.79108488178987,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [8] {"level":2,"percent":96.08165084354164,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [9] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 12: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Bc5 4. Nxe5

- FEN: `r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.55: Nxe5 d4 Bd6 dxe5 Bxe5 Bd3 d6 h3 Bxc3+ bxc3
  - +0.90: Bxf2+ Kxf2 Nxe5 d4 Ng6 Be2 d6 Rf1 N8e7 Kg1
  - +1.33: Qf6 Ng4 Qg6 Ne3 Nge7 h4 d6 h5 Qf6 Qf3
- Fascia: 7982 partite; vince il Bianco 57.8%, patta 4.2%, vince il Nero 38.0%
- Mosse più giocate: Nxe5 90.5%, Nf6 2.7%, Qf6 2.1%, Qh4 1.1%, d6 1.0%
- Avversario: **Nxe5** (90.5%, 7225 partite, solida)
  - Base (mossa): Il Nero prende in e5 un cavallo con un suo cavallo, senza che l'avversario possa riprendere subito [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in e5 un cavallo con un suo cavallo, senza che l'avversario possa riprendere subito [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:c5f2]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. [[l:P:c6e5]] è la scelta più giocata della tua fascia in questa posizione, nell'83,9% delle partite [[f:5]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco (nel 98,5% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"n","riprende":"no"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c6e5"} [2] {"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c6e5"} [4] {"a":"c6e5","b":"c5f2","distacco":"piccolo","pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":83.88768003315718,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6e5"} [6] {"level":2,"percent":98.53579175704989,"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [7] {"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 13: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nxe4 4. Qe2

- FEN: `rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.61: Qe7 Qxe4 d6 d4 dxe5 dxe5 Nc6 Nc3 Qxe5 Qxe5+
  - +1.17: d5 d3 Qe7 dxe4 Qxe5 exd5 Bd6 Nc3 Nd7 Be3
  - +1.24: d6 Nxf7 Kxf7 Qxe4 c6 d4 Nd7 Qd3 d5 Be2
- Fascia: 66465 partite; vince il Bianco 68.6%, patta 4.2%, vince il Nero 27.1%
- Mosse più giocate: d5 25.2%, Qe7 19.5%, d6 8.5%, Nf6 7.2%, Qh4 5.8%
- Fine della linea: copertura

## Posizione 14: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.09: Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O cxd5
  - -0.23: Nd5 Nb4 Nxf6+ Qxf6 a3 Nc6 Bd3 d6 Bb5 Bg4
  - -1.28: Nb5 Nxe4 Bd3 Bb4+ c3 dxc3 O-O d5 bxc3 Nxc3
  - -1.77: Ne2 Nxe4 Nfxd4 Bc5 Be3 O-O g3 d5 Bg2 Ne5
- Fascia: 59515 partite; vince il Bianco 49.5%, patta 5.3%, vince il Nero 45.2%
- Mosse più giocate: Nxd4 89.5%, Nd5 3.3%, Nb5 2.2%, e5 1.3%, Ne2 0.9%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c3d5]], resta poco indietro [[f:4]][[f:5]]. [[l:P:f3d4]] è la scelta più giocata della tua fascia in questa posizione, nel 96,1% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:c6d4]]: la trovi nel 45,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f8b4]] [[f:8]], che inchioda il cavallo in c3 al re [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"c3d5","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":96.08165084354164,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":2,"percent":45.25369080146937,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [8] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [9] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"}

## Posizione 15: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Bc5 4. Nxe5 Nxe5

- FEN: `r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.65: d4 Bd6 dxe5 Bxe5 Bd3 d6 h3 Ne7 f4 Bxc3+
  - -2.55: h4 Nc6 Nd5 Nge7 c3 Nxd5 exd5 Ne7 d4 Bd6
  - -2.62: a3 Bd4 Ne2 c5 d3 Nc6 c3 Bf6 Nf4 d6
  - -2.66: Be2 Nc6 Na4 Be7 d4 d5 e5 f6 O-O fxe5
  - -2.67: Bb5 Nc6 O-O a6 Ba4 Nge7 Qh5 d6 Nd5 b5
- Fascia: 7404 partite; vince il Bianco 57.5%, patta 4.3%, vince il Nero 38.1%
- Mosse più giocate: d4 88.1%, Nd5 2.5%, Bc4 1.7%, Qh5 1.5%, f4 1.4%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d4 attacca insieme l'alfiere in c5, che nessun pezzo protegge, e il cavallo in e5, che nessun pezzo protegge [[f:1]]. Il pedone occupa d4 al centro e controlla la casa e5 [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Con questa mossa il pedone in d4 attacca insieme l'alfiere in c5, che nessun pezzo protegge, e il cavallo in e5, che nessun pezzo protegge [[f:1]]. Il pedone occupa d4 al centro e controlla la casa e5 [[f:2]][[f:3]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. L'analisi la preferisce alla mossa [[l:P:h2h4]], che resta più indietro [[f:6]][[f:7]]. [[l:P:d2d4]] è la scelta più giocata della tua fascia in questa posizione, nel 98,5% delle partite [[f:8]]. La risposta più giocata del Nero nella tua fascia è [[l:Q:c5d4]], che compare nel 52,6% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:c5d6]] [[f:10]], che mette al sicuro l'alfiere [[f:11]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"c5","casa2":"e5","chi":"","chiPezzo":"","con":"p","da":"d4","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"n","scacco":"no"},"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/3PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [7] {"a":"d2d4","b":"h2h4","distacco":"sensibile","pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":98.53579175704989,"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [9] {"level":2,"percent":52.60499132926185,"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/3PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [10] {"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/3PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d6"} [11] {"kind":"mette-in-salvo","params":{"a":"d6","attaccante":"d4","con":"p","da":"c5","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/3PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d6"}

## Posizione 16: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Bb4 Nxc6 bxc6 Bd3 O-O O-O d5 exd5 cxd5 h3
  - +0.15: Nxe4 Nxe4 Qe7 f3 d5 Bb5 Bd7 Bxc6 bxc6 O-O
  - +0.30: Bc5 Be3 Bb6 Qd2 O-O O-O-O Re8 f3 d5 exd5
- Fascia: 55558 partite; vince il Bianco 51.0%, patta 5.2%, vince il Nero 43.8%
- Mosse più giocate: Nxd4 55.0%, Bc5 18.4%, Bb4 10.2%, d5 5.0%, Ne5 2.5%
- Avversario: **Nxd4** (55.0%, 30560 partite, errore-utile: vantaggio, tattica)
  - Base (errore-avversario): Giocare [[l:P:c6d4]] è un errore [[f:1]]. Il cavallo in d4 è indifeso: con [[l:Q:d1d4]] il Bianco lo riprende e il materiale dei due colori torna uguale [[f:2]][[f:3]][[f:4]]. Dopo [[l:P:c6d4]] il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Giocare [[l:P:c6d4]] è un errore [[f:1]]. Il cavallo in d4 è indifeso: con [[l:Q:d1d4]] il Bianco lo riprende e il materiale dei due colori torna uguale [[f:2]][[f:3]][[f:4]]. Dopo [[l:P:c6d4]] il vantaggio è del Bianco, ma è leggero [[f:5]]. Nelle partite di questa fascia la mossa [[l:P:c6d4]] si gioca nel 45,3% dei casi [[f:6]].
  - Fatti: [1] {"minCp":74,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"perdita","uci":"c6d4"} [2] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1d4"} [3] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [4] {"kind":"indifeso","params":{"casa":"d4"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"statico"} [5] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"level":2,"percent":45.25369080146937,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"c6d4"}

## Posizione 17: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Bc5 4. Nxe5 Nxe5 5. d4

- FEN: `r1bqk1nr/pppp1ppp/8/2b1n3/3PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.49: Bd6 dxe5 Bxe5 Bd3 Nf6 Nb5 a6 f4 Bxf4 Bxf4
  - +1.55: Bxd4 Qxd4 d6 Be3 Ne7 Qd2 O-O O-O-O Re8 f4
  - +1.73: Bb4 dxe5 Qe7 f4 Bxc3+ bxc3 Nh6 Bd3 d6 Ba3
  - +2.22: Bb6 dxe5 Ne7 Bg5 h6 Bh4 g5 Bg3 Ng6 Nd5
  - +2.43: d5 dxc5 dxe4 Qxd8+ Kxd8 Nxe4 Bf5 Bf4 Ng6 O-O-O+
- Fascia: 6492 partite; vince il Bianco 61.8%, patta 4.3%, vince il Nero 33.9%
- Mosse più giocate: Bxd4 48.6%, Bd6 10.7%, Bb4 10.4%, Bb6 7.1%, d6 3.5%
- Fine della linea: copertura

## Posizione 18: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4

- FEN: `r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.78: Qxd4 d6 Bf4 Be7 O-O-O O-O f3 a6 g4 b5
  - -1.17: e5 Ne6 exf6 Qxf6 Bd3 b6 Ne4 Qd4 Qf3 Bb7
  - -3.14: g4 Bc5 g5 Ng4 b4 Nxc2+ Qxc2 Bxf2+ Ke2 Bb6
- Fascia: 30539 partite; vince il Bianco 54.0%, patta 5.5%, vince il Nero 40.5%
- Mosse più giocate: Qxd4 96.8%, Be3 0.6%, e5 0.6%, Qd3 0.4%, Bg5 0.4%
- La tua mossa: **Qxd4** (regola: punizione)
  - Base (mossa): Il Bianco prende in d4 un cavallo con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un cavallo con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Da d4 la donna controlla le case d5 ed e5 al centro [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:e4e5]], che resta più indietro [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d1d4]] compare nel 99,1% delle partite [[f:7]]. La risposta più giocata del Nero, [[l:Q:d7d6]], compare nel 24,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [4] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1d4"} [6] {"a":"d1d4","b":"e4e5","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":99.11352756929259,"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [8] {"level":2,"percent":24.78612267648574,"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [9] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","type":"migliore","uci":"d7d6"}

## Posizione 19: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4

- FEN: `r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.94: d6 Bf4 Be7 O-O-O O-O f3 Be6 Kb1 Nd7 h4
  - +1.54: Bd6 Nb5 O-O Nxd6 cxd6 Bd3 Qa5+ c3 Re8 O-O
  - +1.80: Qe7 Bf4 Qb4 O-O-O Qxd4 Rxd4 c6 e5 Nh5 Bd2
  - +1.83: d5 Bg5 dxe4 Qxd8+ Kxd8 O-O-O+ Bd6 Nxe4 Ke7 g3
  - +1.88: c5 Qd3 d6 Bf4 a6 O-O-O Be6 Bxd6 Bxd6 Qxd6
- Fascia: 36074 partite; vince il Bianco 54.8%, patta 5.4%, vince il Nero 39.8%
- Mosse più giocate: d6 18.2%, c5 17.2%, b6 13.6%, Bd6 11.4%, d5 9.4%
- Avversario: **d6** (18.2%, 6577 partite, solida)
  - Base (mossa): Il pedone in d6 tiene d'occhio la casa e5 al centro [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in d6 tiene d'occhio la casa e5 al centro [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f8d6]], la differenza è sensibile [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d7d6]] compare nel 24,8% delle partite [[f:6]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:c1g5]], che compare nel 35,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f2f3]] [[f:8]], che lasciando f2 apre la strada alla donna in d4 [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","type":"migliore","uci":"d7d6"} [5] {"a":"d7d6","b":"f8d6","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":24.78612267648574,"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"level":2,"percent":35.810442767099836,"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"migliore","uci":"f2f3"} [9] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f2f3"}

## Posizione 20: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6

- FEN: `r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.92: f3 Be7 Bf4 Be6 O-O-O Nd7 Nd5 Bf6 Nxf6+ Qxf6
  - +0.85: Bf4 Be7 O-O-O O-O f3 Be6 Kb1 Nd7 h4 Bf6
  - +0.83: Be2 Be7 Bf4 O-O O-O-O Re8 h4 Ng4 Bxg4 Bxg4
- Fascia: 8409 partite; vince il Bianco 49.2%, patta 5.6%, vince il Nero 45.2%
- Mosse più giocate: e5 25.3%, Bg5 21.5%, Bb5+ 11.4%, Bc4 10.2%, Nd5 7.8%
- La tua mossa: **f3** (regola: migliore)
  - Base (mossa): Lasciando f2, la mossa apre la strada alla donna in d4 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Lasciando f2, la mossa apre la strada alla donna in d4 [[f:1]]. Il pedone in f3 controlla la casa g4: se l'alfiere in c8 si mette lì, può essere preso [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c1f4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia [[l:P:f2f3]] si vede nell'1% delle partite [[f:6]]. Aspettati [[l:Q:f8e7]]: è la risposta più giocata del Nero (nel 36,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f2f3"} [2] {"kind":"controlla-casa","params":{"casa":"g4","chi":"c8","da":"f3","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f2f3"} [3] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"migliore","uci":"f2f3"} [5] {"a":"f2f3","b":"c1f4","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":1.0291027935569217,"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"frequenza","uci":"f2f3"} [7] {"level":2,"percent":36.92528735632184,"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [8] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","type":"migliore","uci":"f8e7"}

## Posizione 21: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6 7. f3

- FEN: `r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +0.82: Be7 Be3 a6 g4 b5 g5 c5 Qd2 b4 Na4
  - +0.83: Be6 Bf4 Be7 O-O-O Nd7 Nd5 O-O Nxe7+ Qxe7 h4
  - +0.92: a6 g4 Be6 Bd2 Nd7 O-O-O c6 Nd5 Ne5 f4
  - +1.14: Nd7 Be3 c6 O-O-O Qb6 Qd2 Qa5 Kb1 Nb6 f4
  - +1.14: c6 Bf4 Be6 O-O-O Qa5 Bxd6 O-O-O Qe5 Qxe5 Bxe5
- Fascia: 186 partite; vince il Bianco 46.2%, patta 5.4%, vince il Nero 48.4%
- Mosse più giocate: c5 40.9%, Be7 20.4%, Be6 16.1%, d5 9.7%, c6 3.2%
- Avversario: **c5** (40.9%, 76 partite, errore-utile: vantaggio)
  - Base (errore-avversario): Giocare [[l:P:c7c5]] è un errore [[f:1]]. La risposta migliore è [[l:Q:f1b5]] [[f:2]], che dà scacco al re [[f:3]] e porta in gioco l'alfiere [[f:4]]. Dopo [[l:P:c7c5]] il Bianco ha un vantaggio chiaro [[f:5]].
  - Approfondita: Giocare [[l:P:c7c5]] è un errore [[f:1]]. La risposta migliore è [[l:Q:f1b5]] [[f:2]], che dà scacco al re [[f:3]] e porta in gioco l'alfiere [[f:4]]. Dopo [[l:P:c7c5]] il Bianco ha un vantaggio chiaro [[f:5]]. Nelle partite di questa fascia la mossa [[l:P:c7c5]] si gioca nel 40,9% dei casi [[f:6]].
  - Fatti: [1] {"minCp":119,"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","type":"perdita","uci":"c7c5"} [2] {"pos":"r1bqkb1r/pp3ppp/3p1n2/2p5/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"migliore","uci":"f1b5"} [3] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/3p1n2/2p5/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/3p1n2/2p5/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"f1b5"} [5] {"pos":"r1bqkb1r/pp3ppp/3p1n2/2p5/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"level":1,"percent":40.86021505376344,"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","type":"frequenza","uci":"c7c5"}

## Posizione 22: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6 7. f3 c5

- FEN: `r1bqkb1r/pp3ppp/3p1n2/2p5/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 21, fonte `lichess-cloud-eval`:
  - +2.01: Bb5+ Bd7 Qd3 Bxb5 Nxb5 a6 Nc3 Be7 Bf4 b5
  - +1.81: Qf2 a6 Bf4 b5 O-O-O b4 Na4 Be6 Qe3 Qa5
  - +1.60: Qd3 a6 Bf4 Be6 O-O-O Qa5 g4 h6 h4 O-O-O
  - +1.51: Qg1 Be6 g4 a6 g5 Nd7 Bf4 g6 O-O-O Qa5
  - +1.31: Qa4+ Bd7 Qb3 Rb8 a4 Be7 Bc4 O-O O-O a6
- Fascia: 76 partite; vince il Bianco 48.7%, patta 3.9%, vince il Nero 47.4%
- Mosse più giocate: Qa4+ 39.5%, Qd1 15.8%, Qc4 14.5%, Qe3 13.2%, Qf2 6.6%
- La tua mossa: **Bb5+** (regola: punizione)
  - Base (mossa): L'alfiere esce in b5 e da lì dà scacco al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]].
  - Approfondita: L'alfiere esce in b5 e da lì dà scacco al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]]. L'analisi la preferisce alla mossa [[l:P:d4f2]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. La mossa [[l:P:f1b5]] compare nell'1,3% delle partite di questa fascia [[f:7]]. Per l'analisi la risposta è [[l:Q:c8d7]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/3p1n2/2p5/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"scacco","params":{"da":"b5","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/3p1n2/2p5/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pp3ppp/3p1n2/2p5/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"pos":"r1bqkb1r/pp3ppp/3p1n2/1Bp5/3QP3/2N2P2/PPP3PP/R1B1K2R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pp3ppp/3p1n2/2p5/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"migliore","uci":"f1b5"} [6] {"a":"f1b5","b":"d4f2","distacco":"piccolo","pos":"r1bqkb1r/pp3ppp/3p1n2/2p5/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":1,"percent":1.3157894736842104,"pos":"r1bqkb1r/pp3ppp/3p1n2/2p5/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"frequenza","uci":"f1b5"} [8] {"pos":"r1bqkb1r/pp3ppp/3p1n2/1Bp5/3QP3/2N2P2/PPP3PP/R1B1K2R b KQkq -","type":"migliore","uci":"c8d7"} [9] {"kind":"sviluppa","params":{"a":"d7","da":"c8","pezzo":"b"},"pos":"r1bqkb1r/pp3ppp/3p1n2/1Bp5/3QP3/2N2P2/PPP3PP/R1B1K2R b KQkq -","type":"effetto","uci":"c8d7"}

## Posizione 23: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6 7. f3 c5 8. Bb5+

- FEN: `r1bqkb1r/pp3ppp/3p1n2/1Bp5/3QP3/2N2P2/PPP3PP/R1B1K2R b KQkq -`
- Valutazione (dal Bianco), profondità 21, fonte `lichess-cloud-eval`:
  - +1.15: Bd7 Qd3 Bxb5 Nxb5 a6 Nc3 Be7 Bf4 b5 O-O-O
  - +1.42: Nd7 Qd3 a6 Bxd7+ Bxd7 Bf4 Be6 O-O-O Qa5 Nd5
  - +1.72: Ke7 Qd3 a6 Bc4 b5 Bd5 Ra7 Bg5 Ke8 Bc6+
  - +5.65: Qd7 Bxd7+ Bxd7 Qd3 O-O-O Bg5 d5 Nxd5 Nxd5 Bxd8
- Fascia: 1 partite; vince il Bianco 0.0%, patta 0.0%, vince il Nero 100.0%
- Mosse più giocate: Bd7 100.0%
- Fine della linea: dati-insufficienti
