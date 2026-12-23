# Scheda dei fatti: Three Knights Opening (Bianco, livello 2)

Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.

- Proposta: `prop:w2-three-knights-opening` (classica-tattica), albero `w2-three-knights-opening`
- Metriche: solidità -7 cp, popolarità 7.8%, posizioni da imparare 27, copertura alla mossa 5 26.4%, S 0.23, T 0.10
- Pro: Più prevedibile: il 26% delle partite segue le tue linee fino alla tua 5ª mossa, contro l'8% di «Sistema Londra accelerato» [[f:1]][[f:2]].
  - Fatti: [1] {"metric":"coverage5","treeId":"w2-three-knights-opening","type":"metrica","value":0.26395548475399866} [2] {"metric":"coverage5","treeId":"w2-queen-s-pawn-game-accelerated-london-system","type":"metrica","value":0.07853100231253073}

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
- Fascia: 38973655 partite; vince il Bianco 50.3%, patta 4.0%, vince il Nero 45.7%
- Mosse più giocate: e5 60.0%, d5 9.5%, c5 7.7%, e6 6.6%, c6 6.4%
- Avversario: **e5** (60.0%, 23393442 partite, solida)
  - Base (mossa): Con questa mossa il pedone in e5 occupa il centro e controlla la casa d4 [[f:1]][[f:2]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il pedone in e5 occupa il centro e controlla la casa d4 [[f:1]][[f:2]]. La casa e7 si libera e si allunga la linea davanti all'alfiere in f8 e alla donna in d8 [[f:3]]. Questa mossa porta alla posizione chiamata «Apertura di pedone di Re» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c7c6]], è quasi allo stesso livello [[f:6]][[f:7]]. Nella tua fascia è la mossa più giocata qui: [[l:P:e7e5]] compare nel 60% delle partite [[f:8]]. La risposta più giocata del Bianco, [[l:Q:g1f3]], compare nel 65,1% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"e5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"e5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [3] {"kind":"apre","params":{"pezzi":"bf8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"e7e5"} [4] {"openingId":"83ef9e2dee","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [7] {"a":"e7e5","b":"c7c6","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":60.0237314154908,"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"e7e5"} [9] {"level":2,"percent":65.13952765056794,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [10] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}
- Avversario: **d5** (9.5%, 3683409 partite, solida)
  - Base (mossa): Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Nel centro il pedone in d5 contesta quello avversario in e4 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 e alla donna in d8 [[f:2]]. Il pedone in d5 controlla la casa c4: se l'alfiere in f1 si mette lì, può essere preso [[f:3]]. Questa mossa porta alla posizione chiamata «Difesa Scandinava» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. La prima scelta dell'analisi è [[l:P:e7e5]], con una differenza piccola rispetto a questa [[f:6]][[f:7]]. Nelle partite di questa fascia la mossa [[l:P:d7d5]] si gioca nel 9,5% dei casi [[f:8]]. La risposta più giocata del Bianco, [[l:Q:e4d5]], compare nel 52,5% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [2] {"kind":"apre","params":{"pezzi":"bc8 qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [3] {"kind":"controlla-casa","params":{"casa":"c4","chi":"f1","da":"d5","pezzo":"b"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d7d5"} [4] {"openingId":"b0ce1978c2","pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [7] {"a":"e7e5","b":"d7d5","distacco":"piccolo","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [8] {"level":2,"percent":9.451022748572079,"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"d7d5"} [9] {"level":2,"percent":52.528098225803774,"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [10] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4d5"}
- Avversario: **c5** (7.7%, 2988364 partite, solida)
  - Base (mossa): Da c5 il pedone controlla la casa d4 al centro [[f:1]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Da c5 il pedone controlla la casa d4 al centro [[f:1]]. La casa c7 si libera e si allunga la linea davanti alla donna in d8 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Difesa Siciliana» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. La prima scelta dell'analisi è [[l:P:e7e5]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. Nella tua fascia [[l:P:c7c5]] si vede nel 7,7% delle partite [[f:7]]. Aspettati [[l:Q:g1f3]]: è la risposta più giocata del Bianco (nel 40,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"p"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"c7c5"} [3] {"openingId":"a69fe854d7","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"e7e5"} [6] {"a":"e7e5","b":"c7c5","distacco":"minimo","pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":7.667651391690105,"pos":"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"frequenza","uci":"c7c5"} [8] {"level":2,"percent":40.884358329818305,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 2: 1. e4 e5

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.20: Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5
  - +0.13: Nc3 Nc6 Nf3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6
  - +0.11: Bc4 Nf6 Nc3 Nc6 d3 Bb4 Nf3 d6 O-O Bxc3
  - -0.03: d3 Nc6 Nf3 Nf6 c4 Bc5 Be2 O-O O-O d6
  - -0.04: d4 exd4 Qxd4 Nc6 Qe3 Nf6 Bd2 Be7 Nc3 d5
- Fascia: 23348562 partite; vince il Bianco 51.1%, patta 4.1%, vince il Nero 44.9%
- Mosse più giocate: Nf3 65.1%, Bc4 10.7%, d4 5.8%, Nc3 5.5%, Qh5 4.1%
- La tua mossa: **Nf3** (regola: identita)
  - Base (mossa): Con questa mossa il cavallo in f3 mette sotto tiro il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f3 mette sotto tiro il pedone in e5, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f3 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Apertura del Cavallo di Re» [[f:4]]. Dopo questa mossa la posizione è in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. [[l:P:g1f3]] è la scelta più giocata della tua fascia in questa posizione, nel 65,1% delle partite [[f:8]]. Aspettati [[l:Q:b8c6]]: è la risposta più giocata del Nero (nel 67,3% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e5","con":"n","da":"f3","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [4] {"openingId":"9d9ff38504","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"nome"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [7] {"a":"g1f3","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":65.13952765056794,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [10] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"}

## Posizione 3: 1. e4 d5

- FEN: `rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.59: exd5 Nf6 Nf3 Nxd5 d4 Bf5 Bd3 Bxd3 Qxd3 e6
  - 0.00: e5 c5 c3 Bf5 d4 e6 Bb5+ Nd7 Ne2 a6
  - 0.00: d3 dxe4 dxe4 Qxd1+ Kxd1 Nc6 Nf3 e5 Bd3 Bc5
- Fascia: 3672029 partite; vince il Bianco 50.9%, patta 4.1%, vince il Nero 45.0%
- Mosse più giocate: exd5 52.5%, e5 19.9%, Nc3 8.2%, Nf3 5.7%, d3 3.6%
- La tua mossa: **exd5** (regola: migliore)
  - Base (mossa): Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Bianco prende in d5 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:e4e5]], la differenza è sensibile [[f:3]][[f:4]]. Nella tua fascia è la mossa più giocata qui: [[l:P:e4d5]] compare nel 52,5% delle partite [[f:5]]. Aspettati soprattutto [[l:Q:d8d5]], la risposta più giocata del Nero: compare nel 78,9% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g8f6]] [[f:7]], che attacca il pedone in d5 [[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"e4d5"} [2] {"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"e4d5"} [4] {"a":"e4d5","b":"e4e5","distacco":"sensibile","pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":52.528098225803774,"pos":"rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"e4d5"} [6] {"level":2,"percent":78.89401314295837,"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d8d5"} [7] {"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [8] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"g8f6"}

## Posizione 4: 1. e4 c5

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.32: Nf3 d6 d4 Nf6 Nc3 cxd4 Nxd4 a6 Be3 e5
  - +0.27: Nc3 d6 Nf3 e5 Bc4 Be7 d3 Nc6 O-O Nf6
  - +0.07: Be2 Nc6 Nf3 Nf6 Nc3 e5 O-O Be7 Re1 O-O
- Fascia: 2980059 partite; vince il Bianco 46.6%, patta 3.7%, vince il Nero 49.7%
- Mosse più giocate: Nf3 40.9%, Bc4 19.0%, d4 11.7%, Nc3 9.3%, c3 3.8%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Siciliana» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Siciliana» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:b1c3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:g1f3]] è la scelta più giocata della tua fascia in questa posizione, nel 40,9% delle partite [[f:7]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:b8c6]]: la trovi nel 47,5% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d6]] [[f:9]], che controlla la casa e5 al centro [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"openingId":"1c0bde5867","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [6] {"a":"g1f3","b":"b1c3","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":40.884358329818305,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [8] {"level":2,"percent":47.540742247076764,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [10] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 5: 1. e4 e5 2. Nf3

- FEN: `rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.13: Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1
  - +0.27: Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O
  - +0.52: d6 d4 exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2
- Fascia: 15197798 partite; vince il Bianco 51.8%, patta 4.1%, vince il Nero 44.1%
- Mosse più giocate: Nc6 67.3%, d6 11.6%, Nf6 9.5%, Bc5 3.0%, Qf6 2.4%
- Avversario: **Nc6** (67.3%, 10220565 partite, solida)
  - Base (mossa): Il cavallo in c6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il cavallo in c6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Il cavallo esce in c6 e tiene d'occhio la casa d4 al centro [[f:2]][[f:3]]. Questa mossa porta alla posizione chiamata «King's Knight Opening: Normal Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:g8f6]], che però è quasi allo stesso livello [[f:6]][[f:7]]. Nella tua fascia è la mossa più giocata qui: [[l:P:b8c6]] compare nel 67,3% delle partite [[f:8]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:f1c4]], che compare nel 43,7% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:f1b5]] [[f:10]], che porta in gioco l'alfiere [[f:11]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"n","da":"c6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"kind":"controlla-centro","params":{"case":"d4","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [4] {"openingId":"cf18235af4","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":67.25030165554247,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [9] {"level":2,"percent":43.690646542346514,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [10] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [11] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"}
- Avversario: **d6** (11.6%, 1768037 partite, solida)
  - Base (mossa): Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il pedone in d6 difende il pedone in e5, che il cavallo in f3 attacca [[f:1]]. Lasciando d7, la mossa dà più spazio all'alfiere in c8 [[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Philidor» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. La prima scelta dell'analisi è [[l:P:b8c6]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nelle partite di questa fascia la mossa [[l:P:d7d6]] si gioca nell'11,6% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:f1c4]], la risposta più giocata del Bianco: compare nel 41,8% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d2d4]] [[f:9]], che sfida il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"f3","casa":"e5","chi":"n","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"openingId":"106a46202f","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [6] {"a":"b8c6","b":"d7d6","distacco":"piccolo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":11.633507696312321,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"d7d6"} [8] {"level":2,"percent":41.81468336686267,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [10] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"}
- Avversario: **Nf6** (9.5%, 1444249 partite, solida)
  - Base (mossa): Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Con questa mossa il cavallo in f6 mette sotto tiro il pedone in e4, che nessun pezzo protegge [[f:1]]. Il cavallo esce in f6 e tiene d'occhio la casa d5 al centro [[f:2]][[f:3]]. Con questa mossa si arriva alla posizione chiamata «Difesa Russa» [[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. L'analisi preferisce [[l:P:b8c6]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:g8f6]] compare nel 9,5% delle partite di questa fascia [[f:8]]. Aspettati soprattutto [[l:Q:b1c3]], la risposta più giocata del Bianco: compare nel 36,8% delle partite [[f:9]]. L'analisi risponde con [[l:Q:f3e5]] [[f:10]], che prende il pedone in e5 senza che si possa riprendere [[f:11]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"n","da":"f6","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"p"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [4] {"openingId":"fac576489f","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"b8c6"} [7] {"a":"b8c6","b":"g8f6","distacco":"minimo","pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":9.503014844650522,"pos":"rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"frequenza","uci":"g8f6"} [9] {"level":2,"percent":36.84290232861764,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [10] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [11] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"}

## Posizione 6: 1. e4 d5 2. exd5

- FEN: `rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.51: Nf6 Nf3 Nxd5 d4 e6 Be2 c5 O-O cxd4 Nxd4
  - +0.62: Qxd5 Nc3 Qd6 Nf3 Nc6 d4 Nf6 Nb5 Qd8 c4
  - +0.66: c6 dxc6 Nxc6 Bc4 Nf6 Nf3 Bg4 O-O e5 h3
  - +0.89: g6 Bb5+ Bd7 Bc4 Bg7 Nc3 Nf6 Nf3 Bc8 Ne5
  - +1.11: e5 dxe6 Bxe6 Nf3 Nf6 d4 c5 Bb5+ Nc6 O-O
- Fascia: 1924833 partite; vince il Bianco 54.4%, patta 4.0%, vince il Nero 41.6%
- Mosse più giocate: Qxd5 78.9%, Nf6 12.5%, c6 3.4%, e6 2.9%, e5 0.7%
- Avversario: **Qxd5** (78.9%, 1518578 partite, solida)
  - Base (mossa): Il Nero prende in d5 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d4, e4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Mieses-Kotrč Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Nero prende in d5 un pedone con la donna e il materiale dei due colori torna uguale: da lì la donna controlla le case d4, e4 ed e5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinavian Defense: Mieses-Kotrč Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi preferisce [[l:P:g8f6]], ma questa mossa è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d8d5]] compare nel 78,9% delle partite [[f:7]]. Aspettati [[l:Q:b1c3]]: è la risposta più giocata del Bianco (nell'82,9% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d5","conto":"uguale","pezzo":"q","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d8d5"} [2] {"kind":"controlla-centro","params":{"case":"d4 e4 e5","da":"d5","pezzo":"q"},"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"effetto","uci":"d8d5"} [3] {"openingId":"044813f576","pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"d8d5","distacco":"minimo","pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":78.89401314295837,"pos":"rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d8d5"} [8] {"level":2,"percent":82.8563727712698,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"}

## Posizione 7: 1. e4 c5 2. Nf3

- FEN: `rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.24: d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3
  - +0.25: Nc6 d4 cxd4 Nxd4 e6 Nc3 a6 Be3 Qc7 Qd2
  - +0.27: e6 d4 cxd4 Nxd4 Nc6 Nc3 a6 Be3 Qc7 Qd2
  - +0.37: g6 d4 cxd4 Nxd4 Nc6 c4 Bg7 Be3 d6 Be2
  - +0.44: a6 c4 Nf6 Nc3 Nc6 d4 cxd4 Nxd4 e5 Nf5
- Fascia: 1229375 partite; vince il Bianco 48.1%, patta 3.7%, vince il Nero 48.2%
- Mosse più giocate: Nc6 47.5%, d6 24.2%, e6 13.8%, g6 5.2%, a6 2.8%
- Avversario: **Nc6** (47.5%, 584454 partite, solida)
  - Base (mossa): Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Old Sicilian» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo esce in c6 e tiene d'occhio le case d4 ed e5 al centro [[f:1]][[f:2]]. Questa mossa porta alla posizione chiamata «Sicilian Defense: Old Sicilian» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:d7d6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:5]][[f:6]]. [[l:P:b8c6]] è la scelta più giocata della tua fascia in questa posizione, nel 47,5% delle partite [[f:7]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:f1c4]], che compare nel 33,6% delle partite [[f:8]]. L'analisi risponde con [[l:Q:f1b5]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c6","da":"b8","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"c6","pezzo":"n"},"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"b8c6"} [3] {"openingId":"d7f88454cc","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"b8c6","distacco":"minimo","pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":47.540742247076764,"pos":"rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b8c6"} [8] {"level":2,"percent":33.60549718442327,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [10] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"}

## Posizione 8: 1. e4 e5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 65, fonte `lichess-eval-archive`:
  - +0.22: Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7
  - +0.19: Bc4 Nf6 d3 Bc5 c3 O-O O-O d6 Re1 a5
  - +0.08: Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5
  - +0.07: d4 exd4 Nxd4 Nf6 Nxc6 bxc6 Nc3 Bb4 Bd3 O-O
  - 0.00: h3 Nf6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 10351124 partite; vince il Bianco 50.9%, patta 4.1%, vince il Nero 45.0%
- Mosse più giocate: Bc4 43.7%, Nc3 17.5%, d4 16.4%, Bb5 15.2%, c3 3.2%
- La tua mossa: **Nc3** (regola: identita)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da c3 controlla la casa d5 al centro [[f:1]][[f:2]]. Il cavallo in c3 difende il pedone in e4, che prima nessun pezzo proteggeva [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Partita dei Tre Cavalli» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi preferisce [[l:P:f1b5]], ma questa mossa è quasi allo stesso livello [[f:6]][[f:7]]. Nelle partite di questa fascia la mossa [[l:P:b1c3]] si gioca nel 17,5% dei casi [[f:8]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero (nel 55,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c3","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"difende","params":{"attaccante":"","casa":"e4","chi":"","con":"n","da":"c3","pezzo":"p","stato":"scoperto"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"b1c3"} [4] {"openingId":"8dd17036a8","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"nome"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [7] {"a":"f1b5","b":"b1c3","distacco":"minimo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":false,"type":"confronto"} [8] {"level":2,"percent":17.47753190861205,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":55.75816840776947,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [10] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 9: 1. e4 e5 2. Nf3 d6

- FEN: `rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.55: d4 exd4 Nxd4 Nf6 Nc3 Be7 Bf4 Nc6 Qd2 Nxd4
  - +0.29: Nc3 c5 Bc4 Be7 d3 Nc6 a4 Nf6 Bg5 O-O
  - +0.23: Bc4 Nf6 Nc3 Be7 d4 exd4 Nxd4 O-O O-O Nxe4
  - +0.20: h3 Nf6 Nc3 c5 Bc4 Be7 d3 O-O Bg5 Nfd7
  - +0.13: a4 f5 exf5 Bxf5 Nc3 Be7 a5 Nf6 d4 Nc6
- Fascia: 1814829 partite; vince il Bianco 51.7%, patta 4.5%, vince il Nero 43.8%
- Mosse più giocate: Bc4 41.8%, d4 24.0%, Nc3 18.6%, h3 4.1%, Bb5+ 3.5%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Philidor» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:b1c3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nella tua fascia [[l:P:d2d4]] si vede nel 24% delle partite [[f:7]]. La risposta più giocata del Nero, [[l:Q:e5d4]], compare nel 32% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"openingId":"91fd43d834","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [6] {"a":"d2d4","b":"b1c3","distacco":"piccolo","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":23.953771953170243,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [8] {"level":2,"percent":31.95296391752577,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [9] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 10: 1. e4 e5 2. Nf3 Nf6

- FEN: `rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.31: Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O
  - +0.22: d4 Nxe4 Nxe5 d5 Bd3 Nd7 Nxd7 Bxd7 O-O Bd6
  - +0.17: Nc3 Nc6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O
  - -0.01: d3 Nc6 g3 d5 exd5 Nxd5 Bg2 Bc5 O-O O-O
  - -0.10: Be2 Nc6 Nc3 d5 exd5 Nxd5 Bb5 Nxc3 bxc3 Bd6
- Fascia: 1446094 partite; vince il Bianco 54.4%, patta 3.7%, vince il Nero 41.9%
- Mosse più giocate: Nc3 36.8%, Nxe5 30.5%, Bc4 16.4%, d3 6.3%, d4 5.3%
- La tua mossa: **Nxe5** (regola: migliore)
  - Base (mossa): Il Bianco prende il pedone in e5 senza che l'avversario possa riprendere subito [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco prende il pedone in e5 senza che l'avversario possa riprendere subito [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Difesa Russa» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:d2d4]], è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia [[l:P:f3e5]] si vede nel 30,5% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:f6e4]], la risposta più giocata del Nero: compare nel 37,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d6]] [[f:9]], che attacca il cavallo in e5 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"openingId":"ec1ccfe453","pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [6] {"a":"f3e5","b":"d2d4","distacco":"minimo","pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":30.47927728073002,"pos":"rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [8] {"level":2,"percent":37.74228492139011,"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [9] {"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [10] {"kind":"attacca","params":{"casa":"e5","con":"p","da":"d6","perche":"vale-di-piu","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"d7d6"}

## Posizione 11: 1. e4 d5 2. exd5 Qxd5

- FEN: `rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.52: Nc3 Qd6 Nf3 Nf6 d4 c6 Bd3 Bg4 Be3 Nbd7
  - +0.30: Nf3 Bg4 Nc3 Qe6+ Qe2 Qxe2+ Bxe2 Nc6 h3 Bh5
  - +0.16: d4 e5 Nc3 Qxd4 Qxd4 exd4 Nb5 Bb4+ Bd2 Bxd2+
  - 0.00: h3 c5 Nf3 Nc6 Nc3 Qd8 Bb5 Bd7 O-O e6
  - 0.00: d3 Bf5 Nf3 Nc6 Nc3 Qd7 d4 Nb4 Bb5 Nxc2+
- Fascia: 1517456 partite; vince il Bianco 55.2%, patta 4.1%, vince il Nero 40.7%
- Mosse più giocate: Nc3 82.9%, Nf3 6.9%, d4 3.8%, Qf3 1.7%, c4 1.6%
- La tua mossa: **Nc3** (regola: migliore)
  - Base (mossa): Il cavallo in c3 attacca la donna in d5, che vale più del cavallo [[f:1]]. Il pedone in a2, sotto il tiro della donna in d5, riceve la difesa del cavallo in c3 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]].
  - Approfondita: Il cavallo in c3 attacca la donna in d5, che vale più del cavallo [[f:1]]. Il pedone in a2, sotto il tiro della donna in d5, riceve la difesa del cavallo in c3 [[f:2]]. Il cavallo esce in c3 e tiene d'occhio la casa e4 al centro [[f:3]][[f:4]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:5]]. L'analisi la preferisce alla mossa [[l:P:g1f3]], anche se la differenza tra le due è piccola [[f:6]][[f:7]]. [[l:P:b1c3]] è la scelta più giocata della tua fascia in questa posizione, nell'82,9% delle partite [[f:8]]. La risposta più giocata del Nero, [[l:Q:d5a5]], compare nel 27,6% delle partite ed è anche quella dell'analisi [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"d5","con":"n","da":"c3","perche":"vale-di-piu","pezzo":"q"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [2] {"kind":"difende","params":{"attaccante":"d5","casa":"a2","chi":"q","con":"n","da":"c3","pezzo":"p","stato":"attaccato"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [3] {"kind":"sviluppa","params":{"a":"c3","da":"b1","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [4] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"c3","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"effetto","uci":"b1c3"} [5] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","type":"migliore","uci":"b1c3"} [7] {"a":"b1c3","b":"g1f3","distacco":"piccolo","pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":82.8563727712698,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq -","top":true,"type":"frequenza","uci":"b1c3"} [9] {"level":2,"percent":27.625969547152284,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5a5"} [10] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5a5"}

## Posizione 12: 1. e4 c5 2. Nf3 Nc6

- FEN: `r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.27: Bb5 d6 O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4
  - +0.19: d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5
  - +0.16: Nc3 e5 Bc4 Be7 d3 d6 Nd2 Nf6 Nf1 Bg4
- Fascia: 583717 partite; vince il Bianco 48.1%, patta 3.7%, vince il Nero 48.2%
- Mosse più giocate: Bc4 33.6%, d4 24.3%, Nc3 16.1%, Bb5 11.4%, c3 7.2%
- La tua mossa: **Bb5** (regola: migliore)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in b5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in b5 [[f:1]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Sicilian Defense: Nyezhmetdinov-Rossolimo Attack» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:f1b5]] compare nell'11,4% delle partite di questa fascia [[f:7]]. Aspettati soprattutto [[l:Q:a7a6]], la risposta più giocata del Nero: compare nel 20,4% delle partite [[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"openingId":"744c0b8024","pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","type":"nome"} [4] {"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [6] {"a":"f1b5","b":"d2d4","distacco":"minimo","pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":11.362184072076023,"pos":"r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -","type":"frequenza","uci":"f1b5"} [8] {"level":2,"percent":20.399252336448598,"pos":"r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -","top":true,"type":"frequenza","uci":"a7a6"}

## Posizione 13: 1. e4 e5 2. Nf3 Nc6 3. Nc3

- FEN: `r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.12: Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O
  - +0.44: Bb4 Nd5 Nf6 Nxb4 Nxb4 d4 exd4 e5 Ne4 Nxd4
  - +0.56: Be7 d4 exd4 Nxd4 Nf6 Nxc6 dxc6 Qxd8+ Bxd8 Bf4
- Fascia: 2003328 partite; vince il Bianco 47.4%, patta 4.6%, vince il Nero 47.9%
- Mosse più giocate: Nf6 55.8%, Bc5 21.9%, Bb4 7.4%, d6 6.3%, a6 1.8%
- Avversario: **Nf6** (55.8%, 1117019 partite, solida)
  - Base (mossa): Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Partita dei Quattro Cavalli» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa il cavallo in f6, da dove controlla le case d5 ed e4 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Partita dei Quattro Cavalli» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la preferisce alla mossa [[l:P:f8b4]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:g8f6]] è la scelta più giocata della tua fascia in questa posizione, nel 55,8% delle partite [[f:7]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:f1c4]], che compare nel 45,5% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d2d4]] [[f:9]], che sfida il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f6","da":"g8","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [2] {"kind":"controlla-centro","params":{"case":"d5 e4","da":"f6","pezzo":"n"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"g8f6"} [3] {"openingId":"8810204e4c","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [6] {"a":"g8f6","b":"f8b4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":55.75816840776947,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"level":2,"percent":45.48394046181425,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [9] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [10] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"}
- Avversario: **Bc5** (21.9%, 438472 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in c5, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in c5, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. La prima scelta dell'analisi è [[l:P:g8f6]], con una differenza piccola rispetto a questa [[f:4]][[f:5]]. Nella tua fascia [[l:P:f8c5]] si vede nel 21,9% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:f1c4]]: la trovi nel 47,7% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f3e5]] [[f:8]], che prende il pedone in e5 [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"f8c5","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":21.887179732924412,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8c5"} [7] {"level":2,"percent":47.72754501266516,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [9] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"}
- Avversario: **Bb4** (7.4%, 148756 partite, solida)
  - Base (mossa): L'alfiere esce dalla casa di partenza e si sistema in b4 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Partita dei Tre Cavalli» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: L'alfiere esce dalla casa di partenza e si sistema in b4 [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Partita dei Tre Cavalli» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. L'analisi preferisce [[l:P:g8f6]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nelle partite di questa fascia la mossa [[l:P:f8b4]] si gioca nel 7,4% dei casi [[f:6]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:f1c4]], che compare nel 28,5% delle partite [[f:7]]. L'analisi risponde con [[l:Q:c3d5]] [[f:8]], che occupa la casa d5 al centro [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"openingId":"c91f404dd7","pos":"r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"nome"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"} [5] {"a":"g8f6","b":"f8b4","distacco":"piccolo","pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":7.425444061082359,"pos":"r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8b4"} [7] {"level":2,"percent":28.487912059167808,"pos":"r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1c4"} [8] {"pos":"r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c3d5"} [9] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"n"},"pos":"r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c3d5"}

## Posizione 14: 1. e4 e5 2. Nf3 d6 3. d4

- FEN: `rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.47: exd4 Nxd4 Be7 Nc3 Nf6 g3 O-O Bg2 Re8 O-O
  - +0.62: Nd7 c4 Ne7 Be3 exd4 Nxd4 Nc6 f4 Be7 Nc3
  - +0.70: Nf6 dxe5 Nxe4 Qd5 Nc5 Bg5 Qd7 exd6 Qxd6 Nc3
- Fascia: 465600 partite; vince il Bianco 53.5%, patta 4.3%, vince il Nero 42.2%
- Mosse più giocate: exd4 32.0%, Bg4 21.7%, Nc6 14.0%, f6 8.8%, Nf6 6.9%
- Avversario: **exd4** (32.0%, 148773 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone, e l'avversario può riprendere [[f:1]]. Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:b8d7]], è quasi allo stesso livello [[f:4]][[f:5]]. [[l:P:e5d4]] è la scelta più giocata della tua fascia in questa posizione, nel 32% delle partite [[f:6]]. Aspettati [[l:Q:f3d4]]: è la risposta più giocata del Bianco (nel 65,7% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"openingId":"86e73a7d84","pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"nome"} [3] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"e5d4"} [5] {"a":"e5d4","b":"b8d7","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":31.95296391752577,"pos":"rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [7] {"level":2,"percent":65.66757673752849,"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"}

## Posizione 15: 1. e4 e5 2. Nf3 Nf6 3. Nxe5

- FEN: `rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 59, fonte `lichess-eval-archive`:
  - +0.24: d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O c4
  - +0.44: Nxe4 Qe2 Qe7 Qxe4 d6 d4 dxe5 dxe5 Nc6 Nc3
  - +0.57: Qe7 d4 d6 Nf3 Qxe4+ Be2 Bf5 Na3 Qe7 O-O
- Fascia: 440339 partite; vince il Bianco 55.7%, patta 3.6%, vince il Nero 40.7%
- Mosse più giocate: Nxe4 37.7%, Nc6 21.5%, Qe7 16.7%, d6 13.5%, Bc5 6.0%
- Avversario: **Nxe4** (37.7%, 166194 partite, solida)
  - Base (mossa): Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con la presa del pedone in e4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f6, la mossa apre la strada alla donna in d8 [[f:2]]. Questa mossa porta alla posizione chiamata «Petrov's Defense: Damiano Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. La prima scelta dell'analisi è [[l:P:d7d6]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. [[l:P:f6e4]] è la scelta più giocata della tua fascia in questa posizione, nel 37,7% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:d1e2]], compare nel 59% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [2] {"kind":"apre","params":{"pezzi":"qd8"},"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"effetto","uci":"f6e4"} [3] {"openingId":"5c8907881b","pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"nome"} [4] {"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"d7d6"} [6] {"a":"d7d6","b":"f6e4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":37.74228492139011,"pos":"rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"f6e4"} [8] {"level":2,"percent":58.96629998253885,"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1e2"} [9] {"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1e2"}

## Posizione 16: 1. e4 d5 2. exd5 Qxd5 3. Nc3

- FEN: `rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.62: Qa5 d4 Nf6 Nf3 Bf5 Ne5 c6 Bc4 e6 g4
  - +0.64: Qd6 Nf3 Nf6 d4 g6 Be2 a6 Be3 Bg7 Qd2
  - +0.67: Qd8 d4 Nf6 Nf3 e6 Bg5 Be7 Qd3 Nbd7 O-O-O
  - +0.93: Qe5+ Be2 Bg4 d4 Bxe2 Ngxe2 Qa5 b4 Qh5 Qd3
  - +1.01: Qd7 Nf3 e6 d4 Nc6 Bd3 Nb4 Bc4 Nf6 O-O
- Fascia: 1257288 partite; vince il Bianco 56.1%, patta 4.0%, vince il Nero 39.9%
- Mosse più giocate: Qa5 27.6%, Qd8 24.5%, Qe6+ 21.3%, Qe5+ 17.2%, Qd6 3.4%
- Avversario: **Qa5** (27.6%, 347338 partite, solida)
  - Base (mossa): La donna si toglie dall'attacco del cavallo in c3: in a5 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinava, linea principale» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: La donna si toglie dall'attacco del cavallo in c3: in a5 è al sicuro, e da lì controlla la casa d5 al centro [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Scandinava, linea principale» [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d5d6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:d5a5]] è la scelta più giocata della tua fascia in questa posizione, nel 27,6% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:g1f3]], compare nel 41,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"mette-in-salvo","params":{"a":"a5","attaccante":"c3","con":"n","da":"d5","pezzo":"q"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5a5"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"a5","pezzo":"q"},"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"effetto","uci":"d5a5"} [3] {"openingId":"33cef29365","pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"nome"} [4] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","type":"migliore","uci":"d5a5"} [6] {"a":"d5a5","b":"d5d6","distacco":"minimo","pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":27.625969547152284,"pos":"rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq -","top":true,"type":"frequenza","uci":"d5a5"} [8] {"level":2,"percent":41.181709443587785,"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [9] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"}

## Posizione 17: 1. e4 c5 2. Nf3 Nc6 3. Bb5

- FEN: `r1bqkbnr/pp1ppppp/2n5/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 57, fonte `lichess-eval-archive`:
  - +0.28: g6 Bxc6 dxc6 d3 Qc7 a4 a5 O-O Nf6 Na3
  - +0.33: e6 O-O Nd4 Nxd4 cxd4 c3 a6 Be2 Bc5 Na3
  - +0.38: d6 O-O Bd7 Re1 a6 Bxc6 Bxc6 d4 cxd4 Nxd4
- Fascia: 66875 partite; vince il Bianco 50.0%, patta 3.8%, vince il Nero 46.1%
- Mosse più giocate: a6 20.4%, g6 17.1%, e6 15.1%, d6 10.6%, Nf6 9.9%
- Fine della linea: copertura

## Posizione 18: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.05: d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O O-O d5
  - 0.00: h3 Bb4 Nd5 Nxd5 exd5 e4 dxc6 exf3 Qxf3 dxc6
  - 0.00: Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5
  - 0.00: a4 Bb4 Bd3 O-O O-O a5 Nd5 Bc5 c3 d6
  - 0.00: Nd5 d6 d4 Nxe4 Bb5 Nf6 Bg5 Be7 Nxe7 Qxe7
- Fascia: 1517883 partite; vince il Bianco 48.5%, patta 4.7%, vince il Nero 46.8%
- Mosse più giocate: Bc4 45.5%, Bb5 19.0%, d4 17.4%, d3 7.3%, Nxe5 2.8%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]].
  - Approfondita: Nel centro il pedone in d4 contesta quello avversario in e5 [[f:1]]. La casa d2 si libera e si allunga la linea davanti all'alfiere in c1 e alla donna in d1 [[f:2]]. Ora l'alfiere in f8 non ha più libera la casa c5, controllata dal pedone in d4 [[f:3]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Scotch Variation» [[f:4]]. Dopo questa mossa le due parti sono in equilibrio [[f:5]]. L'analisi la mette davanti alla mossa [[l:P:h2h3]], che però è quasi allo stesso livello [[f:6]][[f:7]]. La mossa [[l:P:d2d4]] compare nel 17,4% delle partite di questa fascia [[f:8]]. Aspettati [[l:Q:e5d4]]: è la risposta più giocata del Nero (nel 60,8% delle partite) e l'analisi la sceglie anche lei [[f:9]][[f:10]].
  - Fatti: [1] {"kind":"sfida-centro","params":{"casa":"e5","da":"d4"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-casa","params":{"casa":"c5","chi":"f8","da":"d4","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"openingId":"634f78d5d9","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"nome"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [6] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [7] {"a":"d2d4","b":"h2h3","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":17.434018300488248,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"d2d4"} [9] {"level":2,"percent":60.79108488178987,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [10] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e5d4"}

## Posizione 19: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Bc5

- FEN: `r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.46: Nxe5 Nxe5 d4 Bd6 dxe5 Bxe5 Bd3 Nf6 O-O O-O
  - +0.14: Bc4 Nf6 d3 O-O O-O a6 a4 d6 Bg5 h6
  - +0.12: Na4 Bd6 Bc4 Nf6 Nc3 Bc5 d3 a6 O-O d6
  - +0.09: a3 d6 Na4 a5 Nxc5 dxc5 Bc4 Qd6 d3 Be6
  - +0.02: Bb5 Nd4 O-O c6 Be2 Qc7 Bc4 Nf6 Nxd4 Bxd4
- Fascia: 467424 partite; vince il Bianco 46.1%, patta 4.2%, vince il Nero 49.7%
- Mosse più giocate: Bc4 47.7%, Bb5 15.7%, Nxe5 10.3%, d3 10.2%, d4 4.0%
- La tua mossa: **Nxe5** (regola: migliore)
  - Base (mossa): Il Bianco prende il pedone in e5 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco prende il pedone in e5 con il cavallo: l'avversario ha modo di riprendere [[f:1]]. Lasciando f3, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:f1c4]], resta poco indietro [[f:4]][[f:5]]. Nelle partite di questa fascia la mossa [[l:P:f3e5]] si gioca nel 10,3% dei casi [[f:6]]. Aspettati [[l:Q:c6e5]]: è la risposta più giocata del Nero (nell'83,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [5] {"a":"f3e5","b":"f1c4","distacco":"piccolo","pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":10.327668241254193,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [7] {"level":2,"percent":83.88768003315718,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6e5"} [8] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c6e5"}

## Posizione 20: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Bb4

- FEN: `r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 44, fonte `lichess-eval-archive`:
  - +0.54: Nd5 Nf6 Nxb4 Nxb4 d4 Nxe4 c3 Nc6 Bd3 d5
  - +0.21: Bc4 Bxc3 dxc3 Qe7 Ng5 Nd8 Qe2 h6 Nf3 d6
  - +0.10: Bd3 d6 Nd5 Nf6 c3 Bc5 b4 Bb6 a4 a6
- Fascia: 152921 partite; vince il Bianco 47.7%, patta 4.8%, vince il Nero 47.5%
- Mosse più giocate: Bc4 28.5%, a3 23.1%, Bb5 14.7%, Nd5 11.5%, d4 8.9%
- La tua mossa: **Nd5** (regola: migliore)
  - Base (mossa): Il cavallo occupa d5, una casa del centro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il cavallo occupa d5, una casa del centro [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. Lottare per il centro è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi: la seconda, [[l:P:f1c4]], resta poco indietro [[f:3]][[f:4]]. La mossa [[l:P:c3d5]] compare nell'11,5% delle partite di questa fascia [[f:5]]. Aspettati [[l:Q:g8f6]]: è la risposta più giocata del Nero (nel 36,9% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"occupa-centro","params":{"casa":"d5","pezzo":"n"},"pos":"r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c3d5"} [2] {"pos":"r1bqk1nr/pppp1ppp/2n5/3Np3/1b2P3/5N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c3d5"} [4] {"a":"c3d5","b":"f1c4","distacco":"piccolo","pos":"r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":11.483707273690337,"pos":"r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c3d5"} [6] {"level":2,"percent":36.94813301554875,"pos":"r1bqk1nr/pppp1ppp/2n5/3Np3/1b2P3/5N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [7] {"pos":"r1bqk1nr/pppp1ppp/2n5/3Np3/1b2P3/5N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 21: 1. e4 e5 2. Nf3 d6 3. d4 exd4

- FEN: `rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 56, fonte `lichess-eval-archive`:
  - +0.45: Nxd4 Nf6 Nc3 Be7 g3 O-O Bg2 a5 O-O a4
  - +0.35: Qxd4 Nf6 Nc3 Nc6 Bb5 Be7 Bf4 O-O Qd2 Nh5
  - +0.28: Bc4 Nf6 Nxd4 Be7 Nc3 O-O O-O c6 a4 d5
- Fascia: 150904 partite; vince il Bianco 51.2%, patta 4.1%, vince il Nero 44.7%
- Mosse più giocate: Nxd4 65.7%, Qxd4 19.3%, Bc4 6.7%, Ng5 4.7%, c3 2.7%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Con questa mossa si arriva alla posizione chiamata «Philidor Defense: Exchange Variation» [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d1d4]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:f3d4]] compare nel 65,7% delle partite [[f:7]]. La risposta più giocata del Nero, [[l:Q:g8f6]], compare nel 32,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"no"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"openingId":"a6cb63d468","pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"nome"} [4] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [6] {"a":"f3d4","b":"d1d4","distacco":"minimo","pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":65.66757673752849,"pos":"rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [8] {"level":2,"percent":32.16692900674012,"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [9] {"pos":"rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 22: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nxe4

- FEN: `rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.52: Qe2 Qe7 Qxe4 d6 d4 dxe5 dxe5 Nc6 Nc3 Qxe5
  - +0.31: d4 d6 Nf3 d5 Bd3 Be7 O-O Nc6 c4 Nb4
  - +0.15: d3 Nf6 d4 d6 Nf3 d5 Bd3 c5 c3 Bd6
  - 0.00: Nc3 Qe7 Qe2 Nxc3 dxc3 d6 Nf3 Qxe2+ Bxe2 Nc6
  - 0.00: Be2 d5 Nc3 Qf6 Nf3 c6 O-O Bb4 a3 Bd6
- Fascia: 166083 partite; vince il Bianco 65.7%, patta 3.5%, vince il Nero 30.8%
- Mosse più giocate: Qe2 59.0%, Qf3 12.1%, Bc4 9.3%, d3 5.3%, Nxf7 3.1%
- La tua mossa: **Qe2** (regola: migliore)
  - Base (mossa): La donna in e2 attacca il cavallo in e4, che nessun pezzo protegge, e difende il pedone in f2, che il cavallo in e4 attacca [[f:1]][[f:2]]. Seguendo la linea [[l:P:d1e2 d8e7 e2e4 d7d6 d2d4 d6e5 d4e5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: La donna in e2 attacca il cavallo in e4, che nessun pezzo protegge, e difende il pedone in f2, che il cavallo in e4 attacca [[f:1]][[f:2]]. Seguendo la linea [[l:P:d1e2 d8e7 e2e4 d7d6 d2d4 d6e5 d4e5]]: il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:d2d4]], resta poco indietro [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d1e2]] compare nel 59% delle partite [[f:7]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:d7d5]]: la trovi nel 37,3% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d8e7]] [[f:9]], che attacca il cavallo in e5 [[f:10]].
  - Fatti: [1] {"kind":"attacca","params":{"casa":"e4","con":"q","da":"e2","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1e2"} [2] {"kind":"difende","params":{"attaccante":"e4","casa":"f2","chi":"n","con":"q","da":"e2","pezzo":"p","stato":"attaccato"},"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"effetto","uci":"d1e2"} [3] {"base":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","line":["d1e2","d8e7","e2e4","d7d6","d2d4","d6e5","d4e5"],"points":1,"side":"w","type":"materiale"} [4] {"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","type":"migliore","uci":"d1e2"} [6] {"a":"d1e2","b":"d2d4","distacco":"piccolo","pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":58.96629998253885,"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1e2"} [8] {"level":2,"percent":37.2800196447573,"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d5"} [9] {"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -","type":"migliore","uci":"d8e7"} [10] {"kind":"attacca","params":{"casa":"e5","con":"q","da":"e7","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -","type":"effetto","uci":"d8e7"}

## Posizione 23: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5

- FEN: `rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.57: Nf3 c6 d4 Bf5 Ne5 Nf6 Bc4 e6 g4 Bg6
  - +0.54: d4 Nf6 Nf3 Bf5 Ne5 c6 Bc4 e6 g4 Bg6
  - +0.40: Bc4 Nf6 Nf3 Bf5 d4 e6 Bd2 Bb4 a3 Bxc3
  - +0.34: a3 c6 d4 Nf6 Bd3 Bg4 Nf3 Bh5 O-O e6
  - +0.26: g3 Nf6 Nf3 e5 Bg2 Bb4 O-O O-O d3 Bxc3
- Fascia: 346955 partite; vince il Bianco 51.3%, patta 3.6%, vince il Nero 45.1%
- Mosse più giocate: Nf3 41.2%, d4 25.1%, d3 7.7%, Bc4 6.3%, Bb5+ 4.1%
- La tua mossa: **Nf3** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco il cavallo: da f3 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]].
  - Approfondita: Il Bianco porta in gioco il cavallo: da f3 controlla le case d4 ed e5 al centro [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:3]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:d2d4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:g1f3]] compare nel 41,2% delle partite [[f:6]]. La risposta più giocata del Nero, [[l:Q:g8f6]], compare nel 37,2% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f3","da":"g1","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [2] {"kind":"controlla-centro","params":{"case":"d4 e5","da":"f3","pezzo":"n"},"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"effetto","uci":"g1f3"} [3] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","type":"migliore","uci":"g1f3"} [5] {"a":"g1f3","b":"d2d4","distacco":"minimo","pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":41.181709443587785,"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR w KQkq -","top":true,"type":"frequenza","uci":"g1f3"} [7] {"level":2,"percent":37.18608899458864,"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"g8f6"} [8] {"pos":"rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"g8f6"}

## Posizione 24: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 60, fonte `lichess-eval-archive`:
  - +0.11: exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O
  - +0.27: Bb4 Nxe5 Bxc3+ bxc3 Qe7 f3 Nxe5 dxe5 Qxe5 Qd4
  - +0.54: d6 Bb5 exd4 Nxd4 Bd7 Bxc6 bxc6 Qf3 Qb8 O-O
  - +0.84: Bd6 dxe5 Nxe5 Nb5 Nxf3+ gxf3 Be7 Rg1 O-O Bh6
  - +0.93: d5 Nxe5 Nxe4 Qh5 Nxe5 Qxe5+ Be6 Nxe4 dxe4 Qxe4
- Fascia: 280602 partite; vince il Bianco 52.0%, patta 4.6%, vince il Nero 43.3%
- Mosse più giocate: exd4 60.8%, d6 12.9%, Bb4 10.6%, d5 6.6%, Bd6 3.9%
- Avversario: **exd4** (60.8%, 170581 partite, solida)
  - Base (mossa): Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Scotch Variation Accepted» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in d4 un pedone con un suo pedone (l'avversario può riprendere): da lì il pedone attacca il cavallo in c3, che vale più del pedone [[f:1]][[f:2]]. Con questa mossa si arriva alla posizione chiamata «Four Knights Game: Scotch Variation Accepted» [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:f8b4]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:e5d4]] compare nel 60,8% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:f3d4]], compare nel 96,1% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [2] {"kind":"attacca","params":{"casa":"c3","con":"p","da":"d4","perche":"vale-di-piu","pezzo":"n"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"e5d4"} [3] {"openingId":"f5f7ceecb7","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"nome"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e5d4"} [6] {"a":"e5d4","b":"f8b4","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":60.79108488178987,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"e5d4"} [8] {"level":2,"percent":96.08165084354164,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [9] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"}
- Avversario: **d6** (12.9%, 36285 partite, solida)
  - Base (mossa): Il pedone in e5, sotto il tiro del pedone in d4, riceve la difesa del pedone in d6 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in e5, sotto il tiro del pedone in d4, riceve la difesa del pedone in d6 [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi preferisce [[l:P:e5d4]], e questa mossa resta poco indietro [[f:4]][[f:5]]. Nella tua fascia [[l:P:d7d6]] si vede nel 12,9% delle partite [[f:6]]. Aspettati soprattutto [[l:Q:d4d5]], la risposta più giocata del Bianco: compare nel 40,5% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f1b5]] [[f:8]], che inchioda il cavallo in c6 al re [[f:9]].
  - Fatti: [1] {"kind":"difende","params":{"attaccante":"d4","casa":"e5","chi":"p","con":"p","da":"d6","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bqkb1r/ppp2ppp/2np1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e5d4"} [5] {"a":"e5d4","b":"d7d6","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [6] {"level":2,"percent":12.931126649132935,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"d7d6"} [7] {"level":2,"percent":40.486363974139856,"pos":"r1bqkb1r/ppp2ppp/2np1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4d5"} [8] {"pos":"r1bqkb1r/ppp2ppp/2np1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [9] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b5","dietro":"e8","pezzo":"n","su":"c6"},"pos":"r1bqkb1r/ppp2ppp/2np1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1b5"}
- Avversario: **Bb4** (10.6%, 29810 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in b4: da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi preferisce [[l:P:e5d4]], e questa mossa resta poco indietro [[f:5]][[f:6]]. La mossa [[l:P:f8b4]] compare nel 10,6% delle partite di questa fascia [[f:7]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:d4e5]], che compare nel 35,7% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:f3e5]] [[f:9]], che prende il pedone in e5 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1b1PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"e5d4"} [6] {"a":"e5d4","b":"f8b4","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":10.623587857534872,"pos":"r1bqkb1r/pppp1ppp/2n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":2,"percent":35.69752113943993,"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1b1PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4e5"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1b1PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [10] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1b1PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"}

## Posizione 25: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Bc5 4. Nxe5

- FEN: `r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.55: Nxe5 d4 Bd6 dxe5 Bxe5 Bd3 d6 h3 Bxc3+ bxc3
  - +0.90: Bxf2+ Kxf2 Nxe5 d4 Ng6 Be2 d6 Rf1 N8e7 Kg1
  - +1.33: Qf6 Ng4 Qg6 Ne3 Nge7 h4 d6 h5 Qf6 Qf3
- Fascia: 48255 partite; vince il Bianco 59.4%, patta 3.7%, vince il Nero 36.8%
- Mosse più giocate: Nxe5 83.9%, Bxf2+ 5.9%, Qf6 3.2%, Nf6 2.8%, d6 1.7%
- Avversario: **Nxe5** (83.9%, 40480 partite, solida)
  - Base (mossa): Il Nero prende in e5 un cavallo con un suo cavallo, senza che l'avversario possa riprendere subito [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Il Nero prende in e5 un cavallo con un suo cavallo, senza che l'avversario possa riprendere subito [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. L'analisi la preferisce alla mossa [[l:P:c5f2]], anche se la differenza tra le due è piccola [[f:3]][[f:4]]. [[l:P:c6e5]] è la scelta più giocata della tua fascia in questa posizione, nell'83,9% delle partite [[f:5]]. Aspettati [[l:Q:d2d4]]: è la risposta più giocata del Bianco (nel 98,5% delle partite) e l'analisi la sceglie anche lei [[f:6]][[f:7]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"n","riprende":"no"},"pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c6e5"} [2] {"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c6e5"} [4] {"a":"c6e5","b":"c5f2","distacco":"piccolo","pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":83.88768003315718,"pos":"r1bqk1nr/pppp1ppp/2n5/2b1N3/4P3/2N5/PPPP1PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6e5"} [6] {"level":2,"percent":98.53579175704989,"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [7] {"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"}

## Posizione 26: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Bb4 4. Nd5

- FEN: `r1bqk1nr/pppp1ppp/2n5/3Np3/1b2P3/5N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.47: Nf6 Nxb4 Nxb4 d4 d6 a3 Nc6 dxe5 Nxe4 Qd5
  - +0.53: Bc5 Nxe5 Bxf2+ Kxf2 Nxe5 d4 Ng6 Nc3 c6 Be2
  - +0.72: Be7 d4 d6 dxe5 Nxe5 Qd4 Bf6 Nxf6+ Qxf6 Nxe5
- Fascia: 17622 partite; vince il Bianco 49.9%, patta 4.2%, vince il Nero 45.9%
- Mosse più giocate: Nf6 36.9%, Bc5 19.5%, d6 13.7%, Ba5 8.5%, Bd6 7.5%
- Fine della linea: copertura

## Posizione 27: 1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4

- FEN: `rnbqkbnr/ppp2ppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.50: Nf6 Nc3 Be7 Bf4 Nc6 Qd2 Nxd4 Qxd4 a6 O-O-O
  - +0.51: Be7 Nc3 Nf6 Bf4 Nc6 Qd2 O-O O-O-O Nxd4 Qxd4
  - +0.74: c5 Ne2 Be7 Nf4 a6 Nc3 Nf6 Be2 Nc6 Be3
  - +0.74: Nc6 Nc3 Nf6 Bb5 Bd7 Bxc6 bxc6 Qf3 Bg4 Qd3
  - +0.79: g6 Be3 Nf6 Nc3 Ng4 Bf4 Bg7 Qd2 Nc6 Nxc6
- Fascia: 99108 partite; vince il Bianco 51.6%, patta 4.2%, vince il Nero 44.2%
- Mosse più giocate: Nf6 32.2%, c5 19.2%, Nc6 9.2%, Bd7 8.2%, Be7 7.2%
- Fine della linea: copertura

## Posizione 28: 1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nxe4 4. Qe2

- FEN: `rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.61: Qe7 Qxe4 d6 d4 dxe5 dxe5 Nc6 Nc3 Qxe5 Qxe5+
  - +1.17: d5 d3 Qe7 dxe4 Qxe5 exd5 Bd6 Nc3 Nd7 Be3
  - +1.24: d6 Nxf7 Kxf7 Qxe4 c6 d4 Nd7 Qd3 d5 Be2
- Fascia: 97736 partite; vince il Bianco 70.9%, patta 3.2%, vince il Nero 25.9%
- Mosse più giocate: d5 37.3%, Qe7 18.0%, d6 8.0%, Nf6 8.0%, f5 5.4%
- Fine della linea: copertura

## Posizione 29: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. Nf3

- FEN: `rnb1kbnr/ppp1pppp/8/q7/8/2N2N2/PPPP1PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 47, fonte `lichess-eval-archive`:
  - +0.39: Nf6 d4 Bf5 Ne5 c6 Bc4 e6 g4 Bg6 h4
  - +0.44: c6 d4 Bf5 Bd2 Nf6 Bc4 Nbd7 Qe2 Qc7 O-O-O
  - +0.62: a6 d4 Nf6 Be2 g6 O-O Bg7 Re1 O-O Ne5
  - +0.66: g6 Bc4 Nf6 d4 Bg7 O-O O-O Bd2 Qb6 h3
  - +0.80: Bf5 b4 Qb6 Nd5 Qd6 Ne3 Bg6 Nc4 Qd8 g3
- Fascia: 145065 partite; vince il Bianco 51.5%, patta 3.6%, vince il Nero 44.9%
- Mosse più giocate: Nf6 37.2%, Bg4 15.2%, c6 13.4%, Bf5 9.7%, e5 8.6%
- Fine della linea: copertura

## Posizione 30: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 48, fonte `lichess-eval-archive`:
  - +0.09: Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O cxd5
  - -0.23: Nd5 Nb4 Nxf6+ Qxf6 a3 Nc6 Bd3 d6 Bb5 Bg4
  - -1.28: Nb5 Nxe4 Bd3 Bb4+ c3 dxc3 O-O d5 bxc3 Nxc3
  - -1.77: Ne2 Nxe4 Nfxd4 Bc5 Be3 O-O g3 d5 Bg2 Ne5
- Fascia: 170531 partite; vince il Bianco 50.4%, patta 4.6%, vince il Nero 45.0%
- Mosse più giocate: Nxd4 96.1%, Nd5 2.1%, Nb5 0.5%, e5 0.5%, Qxd4 0.2%
- La tua mossa: **Nxd4** (regola: migliore)
  - Base (mossa): Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]].
  - Approfondita: Con la presa del pedone in d4 il materiale dei due colori torna uguale [[f:1]]. La casa f3 si libera e si allunga la linea davanti alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:3]]. È la prima scelta dell'analisi: la seconda, [[l:P:c3d5]], resta poco indietro [[f:4]][[f:5]]. [[l:P:f3d4]] è la scelta più giocata della tua fascia in questa posizione, nel 96,1% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:c6d4]]: la trovi nel 45,3% delle partite [[f:7]]. L'analisi risponde con [[l:Q:f8b4]] [[f:8]], che inchioda il cavallo in c3 al re [[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3d4"} [3] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3d4"} [5] {"a":"f3d4","b":"c3d5","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":96.08165084354164,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f3d4"} [7] {"level":2,"percent":45.25369080146937,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6d4"} [8] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [9] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"}

## Posizione 31: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 d6

- FEN: `r1bqkb1r/ppp2ppp/2np1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.66: Bb5 exd4 Nxd4 Bd7 Bxc6 bxc6 Qf3 Bg4 Qg3 c5
  - +0.58: d5 Ne7 Bg5 Bd7 a4 h6 Bxf6 gxf6 Nh4 f5
  - +0.56: Be2 exd4 Nxd4 Be7 Be3 O-O Nxc6 bxc6 O-O a5
  - +0.48: dxe5 Nxe5 Bf4 Ng6 Bg3 Be7 Qd2 c6 O-O-O Bg4
- Fascia: 53828 partite; vince il Bianco 54.7%, patta 5.3%, vince il Nero 40.0%
- Mosse più giocate: d5 40.5%, dxe5 35.4%, Bb5 8.9%, Bc4 4.7%, Bg5 4.3%
- La tua mossa: **Bb5** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in b5: da lì inchioda il cavallo in c6 al re [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in b5: da lì inchioda il cavallo in c6 al re [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d4d5]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia [[l:P:f1b5]] si vede nell'8,9% delle partite [[f:7]]. Aspettati soprattutto [[l:Q:c8d7]], la risposta più giocata del Nero: compare nel 36,2% delle partite [[f:8]]. L'analisi risponde con [[l:Q:e5d4]] [[f:9]], che prende il pedone in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b5","da":"f1","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/2np1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b5","dietro":"e8","pezzo":"n","su":"c6"},"pos":"r1bqkb1r/ppp2ppp/2np1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/ppp2ppp/2np1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1b5"} [4] {"pos":"r1bqkb1r/ppp2ppp/2np1n2/1B2p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/ppp2ppp/2np1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1b5"} [6] {"a":"f1b5","b":"d4d5","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/2np1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":8.852270193951103,"pos":"r1bqkb1r/ppp2ppp/2np1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f1b5"} [8] {"level":2,"percent":36.16757883763357,"pos":"r1bqkb1r/ppp2ppp/2np1n2/1B2p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"c8d7"} [9] {"pos":"r1bqkb1r/ppp2ppp/2np1n2/1B2p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"e5d4"} [10] {"kind":"cattura","params":{"casa":"d4","conto":"","pezzo":"p","preso":"p","riprende":"si"},"pos":"r1bqkb1r/ppp2ppp/2np1n2/1B2p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"e5d4"}

## Posizione 32: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 Bb4

- FEN: `r1bqk2r/pppp1ppp/2n2n2/4p3/1b1PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.28: Nxe5 Bxc3+ bxc3 Qe7 f3 Nxe5 dxe5 Qxe5 Qd4 d6
  - 0.00: d5 Ne7 Qd3 O-O Nxe5 Qe8 Be3 Bxc3+ bxc3 Nexd5
  - -0.12: a3 Bxc3+ bxc3 Nxe4 Nxe5 Nxe5 dxe5 d5 Qd4 O-O
  - -0.27: Qd3 d5 Nxe5 Nxe4 Be2 Bf5 Nxc6 bxc6 a3 Ba5
  - -0.40: Bc4 exd4 Nxd4 Nxe4 O-O Nxc3 bxc3 Be7 Nf5 O-O
- Fascia: 31103 partite; vince il Bianco 50.2%, patta 3.9%, vince il Nero 46.0%
- Mosse più giocate: dxe5 35.7%, Bd2 17.6%, d5 16.9%, a3 8.5%, Bd3 4.3%
- La tua mossa: **Nxe5** (regola: migliore)
  - Base (mossa): Il cavallo prende il pedone in e5 e l'avversario può riprendere [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il cavallo prende il pedone in e5 e l'avversario può riprendere [[f:1]]. Lasciando f3, la mossa apre la strada alla donna in d1 [[f:2]]. Questa mossa porta alla posizione chiamata «Four Knights Game: Scotch Variation, Krause Gambit» [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. È la prima scelta dell'analisi: la seconda, [[l:P:d4d5]], resta poco indietro [[f:5]][[f:6]]. Nelle partite di questa fascia la mossa [[l:P:f3e5]] si gioca nel 3,5% dei casi [[f:7]]. Aspettati soprattutto [[l:Q:c6e5]], la risposta più giocata del Nero: compare nel 39,8% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:d8e7]] [[f:9]], che difende il pedone in f7 [[f:10]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"e5","conto":"","pezzo":"n","preso":"p","riprende":"si"},"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1b1PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1b1PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f3e5"} [3] {"openingId":"5c071bf9f0","pos":"r1bqk2r/pppp1ppp/2n2n2/4N3/1b1PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"nome"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4N3/1b1PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1b1PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f3e5"} [6] {"a":"f3e5","b":"d4d5","distacco":"piccolo","pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1b1PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":3.5012699739574957,"pos":"r1bqk2r/pppp1ppp/2n2n2/4p3/1b1PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"f3e5"} [8] {"level":2,"percent":39.76006855184233,"pos":"r1bqk2r/pppp1ppp/2n2n2/4N3/1b1PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c6e5"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/4N3/1b1PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"d8e7"} [10] {"kind":"difende","params":{"attaccante":"e5","casa":"f7","chi":"n","con":"q","da":"e7","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/pppp1ppp/2n2n2/4N3/1b1PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"d8e7"}

## Posizione 33: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Bc5 4. Nxe5 Nxe5

- FEN: `r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 30, fonte `lichess-cloud-eval`:
  - +0.65: d4 Bd6 dxe5 Bxe5 Bd3 d6 h3 Ne7 f4 Bxc3+
  - -2.55: h4 Nc6 Nd5 Nge7 c3 Nxd5 exd5 Ne7 d4 Bd6
  - -2.62: a3 Bd4 Ne2 c5 d3 Nc6 c3 Bf6 Nf4 d6
  - -2.66: Be2 Nc6 Na4 Be7 d4 d5 e5 f6 O-O fxe5
  - -2.67: Bb5 Nc6 O-O a6 Ba4 Nge7 Qh5 d6 Nd5 b5
- Fascia: 40568 partite; vince il Bianco 61.6%, patta 3.9%, vince il Nero 34.5%
- Mosse più giocate: d4 98.5%, Nd5 0.2%, Qh5 0.2%, d3 0.2%, f4 0.2%
- La tua mossa: **d4** (regola: migliore)
  - Base (mossa): Con questa mossa il pedone in d4 attacca insieme l'alfiere in c5, che nessun pezzo protegge, e il cavallo in e5, che nessun pezzo protegge [[f:1]]. Il pedone occupa d4 al centro e controlla la casa e5 [[f:2]][[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Con questa mossa il pedone in d4 attacca insieme l'alfiere in c5, che nessun pezzo protegge, e il cavallo in e5, che nessun pezzo protegge [[f:1]]. Il pedone occupa d4 al centro e controlla la casa e5 [[f:2]][[f:3]]. Lasciando d2, la mossa apre la strada all'alfiere in c1 e alla donna in d1 [[f:4]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:5]]. L'analisi la preferisce alla mossa [[l:P:h2h4]], che resta più indietro [[f:6]][[f:7]]. [[l:P:d2d4]] è la scelta più giocata della tua fascia in questa posizione, nel 98,5% delle partite [[f:8]]. La risposta più giocata del Nero nella tua fascia è [[l:Q:c5d4]], che compare nel 52,6% delle partite [[f:9]]. Per l'analisi la risposta è [[l:Q:c5d6]] [[f:10]], che mette al sicuro l'alfiere [[f:11]].
  - Fatti: [1] {"kind":"doppio-attacco","params":{"casa1":"c5","casa2":"e5","chi":"","chiPezzo":"","con":"p","da":"d4","perche1":"senza-difesa","perche2":"senza-difesa","pezzo1":"b","pezzo2":"n","scacco":"no"},"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [2] {"kind":"occupa-centro","params":{"casa":"d4","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [3] {"kind":"controlla-centro","params":{"case":"e5","da":"d4","pezzo":"p"},"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [4] {"kind":"apre","params":{"pezzi":"bc1 qd1"},"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d2d4"} [5] {"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/3PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d2d4"} [7] {"a":"d2d4","b":"h2h4","distacco":"sensibile","pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [8] {"level":2,"percent":98.53579175704989,"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/4P3/2N5/PPPP1PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d2d4"} [9] {"level":2,"percent":52.60499132926185,"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/3PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"c5d4"} [10] {"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/3PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"c5d6"} [11] {"kind":"mette-in-salvo","params":{"a":"d6","attaccante":"d4","con":"p","da":"c5","pezzo":"b"},"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/3PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"c5d6"}

## Posizione 34: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4

- FEN: `r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.04: Bb4 Nxc6 bxc6 Bd3 O-O O-O d5 exd5 cxd5 h3
  - +0.15: Nxe4 Nxe4 Qe7 f3 d5 Bb5 Bd7 Bxc6 bxc6 O-O
  - +0.30: Bc5 Be3 Bb6 Qd2 O-O O-O-O Re8 f3 d5 exd5
- Fascia: 187019 partite; vince il Bianco 50.6%, patta 4.6%, vince il Nero 44.8%
- Mosse più giocate: Nxd4 45.3%, Bb4 21.4%, Bc5 19.8%, d5 4.2%, d6 2.7%
- Avversario: **Nxd4** (45.3%, 84633 partite, errore-utile: vantaggio, tattica)
  - Base (errore-avversario): Giocare [[l:P:c6d4]] è un errore [[f:1]]. Il cavallo in d4 è indifeso: con [[l:Q:d1d4]] il Bianco lo riprende e il materiale dei due colori torna uguale [[f:2]][[f:3]][[f:4]]. Dopo [[l:P:c6d4]] il vantaggio è del Bianco, ma è leggero [[f:5]].
  - Approfondita: Giocare [[l:P:c6d4]] è un errore [[f:1]]. Il cavallo in d4 è indifeso: con [[l:Q:d1d4]] il Bianco lo riprende e il materiale dei due colori torna uguale [[f:2]][[f:3]][[f:4]]. Dopo [[l:P:c6d4]] il vantaggio è del Bianco, ma è leggero [[f:5]]. Nelle partite di questa fascia la mossa [[l:P:c6d4]] si gioca nel 45,3% dei casi [[f:6]].
  - Fatti: [1] {"minCp":74,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"perdita","uci":"c6d4"} [2] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1d4"} [3] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [4] {"kind":"indifeso","params":{"casa":"d4"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"statico"} [5] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [6] {"level":2,"percent":45.25369080146937,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"c6d4"}
- Avversario: **Bb4** (21.4%, 40071 partite, solida)
  - Base (mossa): L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: L'alfiere esce in b4 e da lì inchioda il cavallo in c3 al re [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:f6e4]], è quasi allo stesso livello [[f:5]][[f:6]]. Nella tua fascia [[l:P:f8b4]] si vede nel 21,4% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:d4c6]], compare nel 59,2% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"b4","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [2] {"kind":"inchioda","params":{"con":"b","contro":"k","da":"b4","dietro":"e1","pezzo":"n","su":"c3"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8b4"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"f6e4","distacco":"minimo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":21.426165255936564,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8b4"} [8] {"level":2,"percent":59.218579895971935,"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4c6"}
- Avversario: **Bc5** (19.8%, 37039 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in c5, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Nero sviluppa l'alfiere in c5, da dove controlla la casa d4 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte del re: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. Tra i principi dell'apertura c'è quello di far uscire presto cavalli e alfieri [[f:1]]. La prima scelta dell'analisi è [[l:P:f8b4]], con una differenza piccola rispetto a questa [[f:5]][[f:6]]. Nella tua fascia [[l:P:f8c5]] si vede nel 19,8% delle partite [[f:7]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:d4c6]]: la trovi nel 56,2% delle partite [[f:8]]. Per l'analisi la risposta è [[l:Q:c1e3]] [[f:9]], che difende il cavallo in d4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"c5","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [2] {"kind":"controlla-centro","params":{"case":"d4","da":"c5","pezzo":"b"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"f8c5"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"f8b4"} [6] {"a":"f8b4","b":"f8c5","distacco":"piccolo","pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":false,"type":"confronto"} [7] {"level":2,"percent":19.804939605066867,"pos":"r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"f8c5"} [8] {"level":2,"percent":56.23831484482113,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [10] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"b","con":"b","da":"e3","pezzo":"n","stato":"attaccato"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"}

## Posizione 35: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 d6 5. Bb5

- FEN: `r1bqkb1r/ppp2ppp/2np1n2/1B2p3/3PP3/2N2N2/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.50: exd4 Nxd4 Bd7 Bxc6 bxc6 Qf3 Bg4 Qd3 c5 Nc6
  - +0.74: Nd7 Bg5 Be7 Bxe7 Qxe7 dxe5 Ncxe5 Nd5 Qd8 Nxe5
  - +0.81: Bd7 Bxc6 Bxc6 Qe2 Qe7 O-O Bd7 a4 c6 Rd1
- Fascia: 15348 partite; vince il Bianco 55.9%, patta 4.9%, vince il Nero 39.1%
- Mosse più giocate: Bd7 36.2%, exd4 30.7%, a6 18.1%, Bg4 7.5%, Be7 2.9%
- Fine della linea: copertura

## Posizione 36: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 Bb4 5. Nxe5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/4N3/1b1PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.29: Qe7 Qd3 Bxc3+ Qxc3 Nxe4 Qe3 Nd6 Bd3 Nb4 O-O
  - +0.44: Bxc3+ bxc3 Qe7 f3 Nxe5 dxe5 Qxe5 Qd4 d6 a4
  - +0.64: O-O Nxc6 dxc6 e5 Nd5 Bd2 c5 Bd3 cxd4 Nxd5
- Fascia: 1167 partite; vince il Bianco 56.6%, patta 2.9%, vince il Nero 40.4%
- Mosse più giocate: Nxe5 39.8%, Bxc3+ 24.2%, Nxe4 23.7%, O-O 3.8%, d6 3.2%
- Fine della linea: copertura

## Posizione 37: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Bc5 4. Nxe5 Nxe5 5. d4

- FEN: `r1bqk1nr/pppp1ppp/8/2b1n3/3PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 36, fonte `lichess-cloud-eval`:
  - +0.49: Bd6 dxe5 Bxe5 Bd3 Nf6 Nb5 a6 f4 Bxf4 Bxf4
  - +1.55: Bxd4 Qxd4 d6 Be3 Ne7 Qd2 O-O O-O-O Re8 f4
  - +1.73: Bb4 dxe5 Qe7 f4 Bxc3+ bxc3 Nh6 Bd3 d6 Ba3
  - +2.22: Bb6 dxe5 Ne7 Bg5 h6 Bh4 g5 Bg3 Ng6 Nd5
  - +2.43: d5 dxc5 dxe4 Qxd8+ Kxd8 Nxe4 Bf5 Bf4 Ng6 O-O-O+
- Fascia: 39789 partite; vince il Bianco 62.1%, patta 3.9%, vince il Nero 34.1%
- Mosse più giocate: Bxd4 52.6%, Bb4 12.4%, Bd6 11.1%, Bb6 6.9%, Nf3+ 4.1%
- Avversario: **Bxd4** (52.6%, 20931 partite, errore-utile: vantaggio, tattica)
  - Base (errore-avversario): Giocare [[l:P:c5d4]] è un errore [[f:1]]. L'alfiere in d4 è indifeso, e con [[l:Q:d1d4]] il Bianco lo riprende e il materiale dei due colori torna uguale [[f:2]][[f:3]][[f:4]]. Dopo [[l:P:c5d4]] il vantaggio del Bianco è chiaro [[f:5]].
  - Approfondita: Giocare [[l:P:c5d4]] è un errore [[f:1]]. L'alfiere in d4 è indifeso, e con [[l:Q:d1d4]] il Bianco lo riprende e il materiale dei due colori torna uguale [[f:2]][[f:3]][[f:4]]. Dopo [[l:P:c5d4]] il vantaggio del Bianco è chiaro [[f:5]]. Nelle partite di questa fascia la mossa [[l:P:c5d4]] si gioca nel 52,6% dei casi [[f:6]].
  - Fatti: [1] {"minCp":106,"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/3PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"perdita","uci":"c5d4"} [2] {"pos":"r1bqk1nr/pppp1ppp/8/4n3/3bP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1d4"} [3] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"b","riprende":"no"},"pos":"r1bqk1nr/pppp1ppp/8/4n3/3bP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [4] {"kind":"indifeso","params":{"casa":"d4"},"pos":"r1bqk1nr/pppp1ppp/8/4n3/3bP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"statico"} [5] {"pos":"r1bqk1nr/pppp1ppp/8/4n3/3bP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [6] {"level":2,"percent":52.60499132926185,"pos":"r1bqk1nr/pppp1ppp/8/2b1n3/3PP3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"frequenza","uci":"c5d4"}

## Posizione 38: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4

- FEN: `r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 34, fonte `lichess-eval-archive`:
  - +0.78: Qxd4 d6 Bf4 Be7 O-O-O O-O f3 a6 g4 b5
  - -1.17: e5 Ne6 exf6 Qxf6 Bd3 b6 Ne4 Qd4 Qf3 Bb7
  - -3.14: g4 Bc5 g5 Ng4 b4 Nxc2+ Qxc2 Bxf2+ Ke2 Bb6
- Fascia: 84605 partite; vince il Bianco 54.4%, patta 4.7%, vince il Nero 40.9%
- Mosse più giocate: Qxd4 99.1%, e5 0.2%, Qd3 0.2%, Be3 0.1%, Qd2 0.1%
- La tua mossa: **Qxd4** (regola: punizione)
  - Base (mossa): Il Bianco prende in d4 un cavallo con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Il Bianco prende in d4 un cavallo con la donna e il materiale dei due colori torna uguale: da lì la donna difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Da d4 la donna controlla le case d5 ed e5 al centro [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:e4e5]], che resta più indietro [[f:5]][[f:6]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d1d4]] compare nel 99,1% delle partite [[f:7]]. La risposta più giocata del Nero, [[l:Q:d7d6]], compare nel 24,8% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"n","riprende":"no"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"q","da":"d4","pezzo":"p","stato":"attaccato"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [4] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1d4"} [6] {"a":"d1d4","b":"e4e5","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":99.11352756929259,"pos":"r1bqkb1r/pppp1ppp/5n2/8/3nP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [8] {"level":2,"percent":24.78612267648574,"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [9] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","type":"migliore","uci":"d7d6"}

## Posizione 39: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Bb4

- FEN: `r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.10: Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O c6 h3 O-O
  - -0.10: f3 O-O Nxc6 bxc6 Bd3 Re8 O-O d5 Kh1 Bxc3
  - -0.25: Bg5 h6 Nxc6 bxc6 Bd2 Qe7 f3 d5 Bd3 dxe4
  - -0.25: Bc4 Nxe4 O-O Nxc3 bxc3 Be7 Qh5 O-O Nf3 d5
  - -0.30: Be3 Qe7 f3 d5 Bb5 Bd7 Bxc6 bxc6 O-O O-O
- Fascia: 41335 partite; vince il Bianco 41.9%, patta 4.5%, vince il Nero 53.7%
- Mosse più giocate: Nxc6 59.2%, Bd2 9.2%, a3 6.2%, Bg5 5.0%, f3 3.5%
- La tua mossa: **Nxc6** (regola: migliore)
  - Base (mossa): Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]].
  - Approfondita: Il Bianco prende in c6 un cavallo con un suo cavallo, e l'avversario può riprendere [[f:1]]. Lasciando d4, la mossa dà più spazio alla donna in d1 [[f:2]]. Dopo questa mossa la posizione è in equilibrio [[f:3]]. L'analisi la preferisce alla mossa [[l:P:f2f3]], anche se la differenza tra le due è piccola [[f:4]][[f:5]]. [[l:P:d4c6]] è la scelta più giocata della tua fascia in questa posizione, nel 59,2% delle partite [[f:6]]. La risposta più giocata del Nero, [[l:Q:b7c6]], compare nel 75,3% delle partite ed è anche quella dell'analisi [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"","pezzo":"n","preso":"n","riprende":"si"},"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4c6"} [2] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d4c6"} [3] {"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d4c6"} [5] {"a":"d4c6","b":"f2f3","distacco":"piccolo","pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":59.218579895971935,"pos":"r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d4c6"} [7] {"level":2,"percent":75.25950143032284,"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b7c6"}

## Posizione 40: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Bc5

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 46, fonte `lichess-eval-archive`:
  - +0.26: Be3 Bb6 Qd2 O-O O-O-O Re8 Nxc6 bxc6 f3 d5
  - +0.21: Nxc6 bxc6 Bd3 O-O Na4 Bb6 O-O d5 exd5 cxd5
  - +0.03: Nb3 Bb4 Bd3 a5 a4 d5 O-O Bg4 Be2 Bxe2
- Fascia: 40115 partite; vince il Bianco 50.7%, patta 4.6%, vince il Nero 44.8%
- Mosse più giocate: Nxc6 56.2%, Be3 30.0%, Nf5 4.3%, Nf3 2.5%, Bg5 1.5%
- La tua mossa: **Be3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in e3: da lì difende il cavallo in d4, che l'alfiere in c5 attacca [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in e3: da lì difende il cavallo in d4, che l'alfiere in c5 attacca [[f:1]][[f:2]]. La casa c1 si libera e si allunga la linea davanti alla donna in d1 [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:d4c6]], che però è quasi allo stesso livello [[f:5]][[f:6]]. Nelle partite di questa fascia la mossa [[l:P:c1e3]] si gioca nel 30% dei casi [[f:7]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nel 33,4% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c5b6]] [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e3","da":"c1","pezzo":"b"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [2] {"kind":"difende","params":{"attaccante":"c5","casa":"d4","chi":"b","con":"b","da":"e3","pezzo":"n","stato":"attaccato"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [3] {"kind":"apre","params":{"pezzi":"qd1"},"pos":"r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"c1e3"} [4] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"c1e3"} [6] {"a":"c1e3","b":"d4c6","distacco":"minimo","pos":"r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":30.02866758070547,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"frequenza","uci":"c1e3"} [8] {"level":2,"percent":33.437670114316816,"pos":"r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -","type":"migliore","uci":"c5b6"}

## Posizione 41: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Bc5 4. Nxe5 Nxe5 5. d4 Bxd4

- FEN: `r1bqk1nr/pppp1ppp/8/4n3/3bP3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +1.38: Qxd4 d6 Be2 Nf6 Bg5 h6 Bh4 Bd7 O-O-O Bc6
  - -3.14: Nd5 Bc5 b4 Bd6 a3 c6 Ne3 Bc7 Bb2 Qf6
  - -3.20: Bb5 Bb6 f4 Nc6 Nd5 Nge7 Nxb6 axb6 O-O d5
  - -3.38: a4 Bxc3+ bxc3 d6 Bd3 f5 O-O Nf6 f4 Nxd3
  - -3.42: Be2 Bxc3+ bxc3 d6 f4 Ng6 O-O Nf6 c4 O-O
- Fascia: 20919 partite; vince il Bianco 64.0%, patta 3.5%, vince il Nero 32.5%
- Mosse più giocate: Qxd4 99.7%, Qd3 0.1%, Qd2 0.1%, Nd5 0.0%, Bf4 0.0%
- La tua mossa: **Qxd4** (regola: punizione)
  - Base (mossa): Il Bianco prende in d4 un alfiere con la donna e il materiale dei due colori torna uguale: da lì la donna attacca il cavallo in e5, che nessun pezzo protegge [[f:1]][[f:2]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]].
  - Approfondita: Il Bianco prende in d4 un alfiere con la donna e il materiale dei due colori torna uguale: da lì la donna attacca il cavallo in e5, che nessun pezzo protegge [[f:1]][[f:2]]. La donna in d4 tiene d'occhio la casa d5 al centro [[f:3]]. Dopo questa mossa il Bianco ha un vantaggio chiaro [[f:4]]. L'analisi la preferisce alla mossa [[l:P:c3d5]], che resta più indietro [[f:5]][[f:6]]. [[l:P:d1d4]] è la scelta più giocata della tua fascia in questa posizione, nel 99,7% delle partite [[f:7]]. Aspettati [[l:Q:d7d6]]: è la risposta più giocata del Nero (nel 42,8% delle partite) e l'analisi la sceglie anche lei [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"d4","conto":"uguale","pezzo":"q","preso":"b","riprende":"no"},"pos":"r1bqk1nr/pppp1ppp/8/4n3/3bP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [2] {"kind":"attacca","params":{"casa":"e5","con":"q","da":"d4","difensori":"nessuno","motivo":"","perche":"senza-difesa","pezzo":"n"},"pos":"r1bqk1nr/pppp1ppp/8/4n3/3bP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [3] {"kind":"controlla-centro","params":{"case":"d5 e5","da":"d4","pezzo":"q"},"pos":"r1bqk1nr/pppp1ppp/8/4n3/3bP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"d1d4"} [4] {"pos":"r1bqk1nr/pppp1ppp/8/4n3/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","scale":"vantaggio-chiaro","side":"w","type":"valutazione"} [5] {"pos":"r1bqk1nr/pppp1ppp/8/4n3/3bP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"d1d4"} [6] {"a":"d1d4","b":"c3d5","distacco":"sensibile","pos":"r1bqk1nr/pppp1ppp/8/4n3/3bP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":99.67971700368086,"pos":"r1bqk1nr/pppp1ppp/8/4n3/3bP3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"d1d4"} [8] {"level":2,"percent":42.757660167130915,"pos":"r1bqk1nr/pppp1ppp/8/4n3/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [9] {"pos":"r1bqk1nr/pppp1ppp/8/4n3/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","type":"migliore","uci":"d7d6"}

## Posizione 42: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4

- FEN: `r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - +0.94: d6 Bf4 Be7 O-O-O O-O f3 Be6 Kb1 Nd7 h4
  - +1.54: Bd6 Nb5 O-O Nxd6 cxd6 Bd3 Qa5+ c3 Re8 O-O
  - +1.80: Qe7 Bf4 Qb4 O-O-O Qxd4 Rxd4 c6 e5 Nh5 Bd2
  - +1.83: d5 Bg5 dxe4 Qxd8+ Kxd8 O-O-O+ Bd6 Nxe4 Ke7 g3
  - +1.88: c5 Qd3 d6 Bf4 a6 O-O-O Be6 Bxd6 Bxd6 Qxd6
- Fascia: 118409 partite; vince il Bianco 55.3%, patta 4.6%, vince il Nero 40.1%
- Mosse più giocate: d6 24.8%, c5 19.8%, b6 16.0%, Be7 11.1%, Bd6 7.4%
- Avversario: **d6** (24.8%, 29349 partite, solida)
  - Base (mossa): Il pedone in d6 tiene d'occhio la casa e5 al centro [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il pedone in d6 tiene d'occhio la casa e5 al centro [[f:1]]. Lasciando d7, la mossa apre la strada all'alfiere in c8 [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. È la prima scelta dell'analisi, e con la seconda, [[l:P:f8d6]], la differenza è sensibile [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:d7d6]] compare nel 24,8% delle partite [[f:6]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:c1g5]], che compare nel 35,8% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:f2f3]] [[f:8]], che lasciando f2 apre la strada alla donna in d4 [[f:9]].
  - Fatti: [1] {"kind":"controlla-centro","params":{"case":"e5","da":"d6","pezzo":"p"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"d7d6"} [2] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","type":"effetto","uci":"d7d6"} [3] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","type":"migliore","uci":"d7d6"} [5] {"a":"d7d6","b":"f8d6","distacco":"sensibile","pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":24.78612267648574,"pos":"r1bqkb1r/pppp1ppp/5n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"d7d6"} [7] {"level":2,"percent":35.810442767099836,"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"c1g5"} [8] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"migliore","uci":"f2f3"} [9] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f2f3"}

## Posizione 43: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Bb4 6. Nxc6

- FEN: `r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 49, fonte `lichess-eval-archive`:
  - +0.08: bxc6 Bd3 d5 Bd2 O-O O-O a5 Re1 Re8 a3
  - +0.39: Bxc3+ bxc3 bxc6 Bd3 O-O O-O Re8 Re1 d6 Bg5
  - +0.58: dxc6 Qxd8+ Kxd8 Bd2 Be6 Be2 Re8 a3 Bf8 f4
  - +6.60: O-O Nxd8 Bxc3+ bxc3 Rxd8 f3 d6 c4 Be6 Qd2
- Fascia: 24470 partite; vince il Bianco 45.1%, patta 5.1%, vince il Nero 49.9%
- Mosse più giocate: bxc6 75.3%, Bxc3+ 12.6%, dxc6 11.7%, Nxe4 0.2%, b6 0.1%
- Avversario: **bxc6** (75.3%, 18416 partite, solida)
  - Base (mossa): Il Nero prende in c6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]].
  - Approfondita: Il Nero prende in c6 un cavallo con il pedone e il materiale dei due colori torna uguale: da lì il pedone controlla la casa d5 al centro [[f:1]][[f:2]]. La casa b7 si libera e si allunga la linea davanti all'alfiere in c8 [[f:3]]. Dopo questa mossa le due parti sono in equilibrio [[f:4]]. L'analisi la preferisce alla mossa [[l:P:b4c3]], anche se la differenza tra le due è piccola [[f:5]][[f:6]]. [[l:P:b7c6]] è la scelta più giocata della tua fascia in questa posizione, nel 75,3% delle partite [[f:7]]. La risposta più giocata del Bianco, [[l:Q:f1d3]], compare nel 30,5% delle partite ed è anche quella dell'analisi [[f:8]][[f:9]].
  - Fatti: [1] {"kind":"cattura","params":{"casa":"c6","conto":"uguale","pezzo":"p","preso":"n","riprende":"no"},"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [2] {"kind":"controlla-centro","params":{"case":"d5","da":"c6","pezzo":"p"},"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [3] {"kind":"apre","params":{"pezzi":"bc8"},"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"effetto","uci":"b7c6"} [4] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","type":"migliore","uci":"b7c6"} [6] {"a":"b7c6","b":"b4c3","distacco":"piccolo","pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":75.25950143032284,"pos":"r1bqk2r/pppp1ppp/2N2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R b KQkq -","top":true,"type":"frequenza","uci":"b7c6"} [8] {"level":2,"percent":30.542332885796817,"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [9] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1d3"}

## Posizione 44: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Bc5 6. Be3

- FEN: `r1bqk2r/pppp1ppp/2n2n2/2b5/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq -`
- Valutazione (dal Bianco), profondità 45, fonte `lichess-eval-archive`:
  - +0.31: Bb6 Qd2 O-O O-O-O Re8 f3 d5 exd5 Nxd5 Bg5
  - +0.41: Bxd4 Bxd4 O-O Be2 d6 Qd2 Nxd4 Qxd4 Re8 O-O-O
  - +0.51: Nxd4 Bxd4 Qe7 Be2 d6 Bxc5 dxc5 Qd3 Bd7 O-O-O
- Fascia: 14696 partite; vince il Bianco 56.0%, patta 4.2%, vince il Nero 39.7%
- Mosse più giocate: O-O 33.4%, d6 19.4%, Nxd4 10.4%, d5 9.5%, Bxd4 8.7%
- Fine della linea: copertura

## Posizione 45: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Bc5 4. Nxe5 Nxe5 5. d4 Bxd4 6. Qxd4

- FEN: `r1bqk1nr/pppp1ppp/8/4n3/3QP3/2N5/PPP2PPP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 29, fonte `lichess-cloud-eval`:
  - +1.78: d6 Be3 Ne7 Qd2 f6 f4 N5c6 f5 a6 Be2
  - +2.19: f6 f4 Nc6 Qe3 d6 Bc4 a6 a4 Nb4 Qd2
  - +3.17: Qf6 Nb5 c6 Nd6+ Ke7 Nf5+ Kd8 Bf4 Ng6 Be3
  - +3.53: Ng6 Qxg7 c6 Be2 Qe7 Qd4 b6 Be3 Bb7 O-O-O
  - +4.05: Qe7 Nd5 Nc6 Qxg7 Qxe4+ Be3 Qxd5 Qxh8 Ne7 Qxh7
- Fascia: 20822 partite; vince il Bianco 64.0%, patta 3.5%, vince il Nero 32.4%
- Mosse più giocate: d6 42.8%, Nc6 34.0%, Qf6 11.0%, f6 4.7%, Qe7 3.9%
- Fine della linea: copertura

## Posizione 46: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6

- FEN: `r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 40, fonte `lichess-eval-archive`:
  - +0.92: f3 Be7 Bf4 Be6 O-O-O Nd7 Nd5 Bf6 Nxf6+ Qxf6
  - +0.85: Bf4 Be7 O-O-O O-O f3 Be6 Kb1 Nd7 h4 Bf6
  - +0.83: Be2 Be7 Bf4 O-O O-O-O Re8 h4 Ng4 Bxg4 Bxg4
- Fascia: 51404 partite; vince il Bianco 50.5%, patta 5.1%, vince il Nero 44.4%
- Mosse più giocate: Bg5 35.8%, e5 18.8%, Bc4 13.0%, Bf4 5.6%, Bd3 5.2%
- La tua mossa: **f3** (regola: migliore)
  - Base (mossa): Lasciando f2, la mossa apre la strada alla donna in d4 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Lasciando f2, la mossa apre la strada alla donna in d4 [[f:1]]. Il pedone in f3 controlla la casa g4: se l'alfiere in c8 si mette lì, può essere preso [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. L'analisi la mette davanti alla mossa [[l:P:c1f4]], che però è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia [[l:P:f2f3]] si vede nell'1% delle partite [[f:6]]. Aspettati [[l:Q:f8e7]]: è la risposta più giocata del Nero (nel 36,9% delle partite) e l'analisi la sceglie anche lei [[f:7]][[f:8]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"qd4"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f2f3"} [2] {"kind":"controlla-casa","params":{"casa":"g4","chi":"c8","da":"f3","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"effetto","uci":"f2f3"} [3] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"migliore","uci":"f2f3"} [5] {"a":"f2f3","b":"c1f4","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":1.0291027935569217,"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N5/PPP2PPP/R1B1KB1R w KQkq -","type":"frequenza","uci":"f2f3"} [7] {"level":2,"percent":36.92528735632184,"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [8] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","type":"migliore","uci":"f8e7"}

## Posizione 47: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Bb4 6. Nxc6 bxc6

- FEN: `r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -`
- Valutazione (dal Bianco), profondità 55, fonte `lichess-eval-archive`:
  - +0.08: Bd3 O-O O-O d5 exd5 cxd5 h3 c6 Qf3 Re8
  - -0.03: Bd2 Qe7 Bd3 Bxc3 bxc3 d5 O-O dxe4 Re1 O-O
  - -0.12: f3 Qe7 Be2 d5 O-O O-O Bd3 Bxc3 bxc3 Re8
  - -0.13: Bg5 h6 Bh4 O-O Bd3 d5 O-O Bxc3 bxc3 dxe4
  - -0.14: Be2 O-O e5 Nd5 Bd2 Nxc3 bxc3 Ba3 O-O Re8
- Fascia: 24579 partite; vince il Bianco 43.7%, patta 4.4%, vince il Nero 51.9%
- Mosse più giocate: Bd3 30.5%, Bd2 29.9%, e5 10.6%, Bg5 7.8%, a3 5.3%
- La tua mossa: **Bd3** (regola: migliore)
  - Base (mossa): Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]].
  - Approfondita: Il Bianco sviluppa l'alfiere in d3: da lì difende il pedone in e4, che il cavallo in f6 attacca [[f:1]][[f:2]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:3]]. Dopo questa mossa la posizione è in equilibrio [[f:4]]. L'analisi la mette davanti alla mossa [[l:P:c1d2]], che però è quasi allo stesso livello [[f:5]][[f:6]]. [[l:P:f1d3]] è la scelta più giocata della tua fascia in questa posizione, nel 30,5% delle partite [[f:7]]. Nella tua fascia la risposta più giocata del Nero è [[l:Q:e8g8]]: la trovi nel 46,7% delle partite [[f:8]]. L'analisi risponde con [[l:Q:d7d5]] [[f:9]], che sfida il pedone in e4 [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"d3","da":"f1","pezzo":"b"},"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [2] {"kind":"difende","params":{"attaccante":"f6","casa":"e4","chi":"n","con":"b","da":"d3","pezzo":"p","stato":"attaccato"},"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [3] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"effetto","uci":"f1d3"} [4] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","scale":"equilibrio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","type":"migliore","uci":"f1d3"} [6] {"a":"f1d3","b":"c1d2","distacco":"minimo","pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":30.542332885796817,"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2N5/PPP2PPP/R1BQKB1R w KQkq -","top":true,"type":"frequenza","uci":"f1d3"} [8] {"level":2,"percent":46.65605095541402,"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"migliore","uci":"d7d5"} [10] {"kind":"sfida-centro","params":{"casa":"e4","da":"d5"},"pos":"r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -","type":"effetto","uci":"d7d5"}

## Posizione 48: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6 7. f3

- FEN: `r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 25, fonte `lichess-cloud-eval`:
  - +0.82: Be7 Be3 a6 g4 b5 g5 c5 Qd2 b4 Na4
  - +0.83: Be6 Bf4 Be7 O-O-O Nd7 Nd5 O-O Nxe7+ Qxe7 h4
  - +0.92: a6 g4 Be6 Bd2 Nd7 O-O-O c6 Nd5 Ne5 f4
  - +1.14: Nd7 Be3 c6 O-O-O Qb6 Qd2 Qa5 Kb1 Nb6 f4
  - +1.14: c6 Bf4 Be6 O-O-O Qa5 Bxd6 O-O-O Qe5 Qxe5 Bxe5
- Fascia: 696 partite; vince il Bianco 51.6%, patta 4.3%, vince il Nero 44.1%
- Mosse più giocate: Be7 36.9%, c5 25.9%, Be6 17.2%, g6 7.0%, c6 2.0%
- Avversario: **Be7** (36.9%, 257 partite, solida)
  - Base (mossa): Il Nero sviluppa l'alfiere in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]].
  - Approfondita: Il Nero sviluppa l'alfiere in e7 [[f:1]]. Ora tra il re e la torre dalla parte del re non restano pezzi, e l'arrocco da quella parte è più vicino [[f:2]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:3]]. Portare fuori cavalli e alfieri è uno dei principi dell'apertura [[f:1]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:c8e6]], è quasi allo stesso livello [[f:4]][[f:5]]. Nella tua fascia è la mossa più giocata qui: [[l:P:f8e7]] compare nel 36,9% delle partite [[f:6]]. Nella tua fascia la risposta più giocata del Bianco è [[l:Q:c1e3]]: la trovi nel 20,1% delle partite [[f:7]]. Per l'analisi la risposta è [[l:Q:c1f4]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"e7","da":"f8","pezzo":"b"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","type":"effetto","uci":"f8e7"} [2] {"kind":"libera-arrocco","params":{"lato":"corto"},"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","type":"effetto","uci":"f8e7"} [3] {"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [4] {"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","type":"migliore","uci":"f8e7"} [5] {"a":"f8e7","b":"c8e6","distacco":"minimo","pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","secondo":true,"type":"confronto"} [6] {"level":2,"percent":36.92528735632184,"pos":"r1bqkb1r/ppp2ppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R b KQkq -","top":true,"type":"frequenza","uci":"f8e7"} [7] {"level":2,"percent":20.070422535211268,"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","top":true,"type":"frequenza","uci":"c1e3"} [8] {"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"migliore","uci":"c1f4"} [9] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1f4"}

## Posizione 49: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Bb4 6. Nxc6 bxc6 7. Bd3

- FEN: `r1bqk2r/p1pp1ppp/2p2n2/8/1b2P3/2NB4/PPP2PPP/R1BQK2R b KQkq -`
- Valutazione (dal Bianco), profondità 50, fonte `lichess-eval-archive`:
  - 0.00: d5 Bd2 O-O O-O Rb8 Re1 Re8 exd5 cxd5 Rxe8+
  - 0.00: O-O O-O d5 exd5 cxd5 h3 c6 Bf4 Re8 Qf3
  - +0.32: d6 O-O O-O Bg5 h6 Bh4 g5 Bg3 Re8 Re1
- Fascia: 7536 partite; vince il Bianco 47.4%, patta 5.0%, vince il Nero 47.6%
- Mosse più giocate: O-O 46.7%, d5 32.0%, Bxc3+ 10.2%, d6 4.0%, Qe7 3.9%
- Fine della linea: copertura

## Posizione 50: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6 7. f3 Be7

- FEN: `r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -`
- Valutazione (dal Bianco), profondità 28, fonte `lichess-cloud-eval`:
  - +0.88: Bf4 Be6 O-O-O Nd7 Qd2 Bf6 Be3 Qe7 Kb1 Nb6
  - +0.79: Be3 c6 O-O-O O-O g4 b5 g5 Nd7 Kb1 Qa5
  - +0.61: Bg5 O-O O-O-O Be6 h4 c6 Bc4 Qb6 Bxe6 fxe6
  - +0.60: g4 c6 Be3 Qb6 O-O-O Qxd4 Bxd4 O-O a4 Rd8
  - +0.57: Bd2 c6 Bf4 O-O O-O-O Ne8 Qd2 b5 Ne2 a5
- Fascia: 284 partite; vince il Bianco 44.0%, patta 4.6%, vince il Nero 51.4%
- Mosse più giocate: Be3 20.1%, Bf4 12.3%, Bc4 12.0%, Bg5 11.6%, Nd5 9.9%
- La tua mossa: **Bf4** (regola: migliore)
  - Base (mossa): Il Bianco porta in gioco l'alfiere: da f4 controlla la casa e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]].
  - Approfondita: Il Bianco porta in gioco l'alfiere: da f4 controlla la casa e5 al centro [[f:1]][[f:2]]. Si libera l'ultima casa tra il re e la torre dalla parte della donna: la strada per l'arrocco è aperta [[f:3]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:4]]. È la strada indicata dai principi dell'apertura: prima si mettono in campo cavalli e alfieri [[f:1]]. L'analisi la mette davanti alla mossa [[l:P:c1e3]], che però è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:c1f4]] compare nel 12,3% delle partite di questa fascia [[f:7]]. Aspettati soprattutto [[l:Q:e8g8]], la risposta più giocata del Nero: compare nel 73,1% delle partite [[f:8]]. L'analisi risponde con [[l:Q:c8e6]] [[f:9]], che porta in gioco l'alfiere [[f:10]].
  - Fatti: [1] {"kind":"sviluppa","params":{"a":"f4","da":"c1","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [2] {"kind":"controlla-centro","params":{"case":"e5","da":"f4","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [3] {"kind":"libera-arrocco","params":{"lato":"lungo"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"effetto","uci":"c1f4"} [4] {"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"migliore","uci":"c1f4"} [6] {"a":"c1f4","b":"c1e3","distacco":"minimo","pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":12.323943661971832,"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QP3/2N2P2/PPP3PP/R1B1KB1R w KQkq -","type":"frequenza","uci":"c1f4"} [8] {"level":2,"percent":73.14814814814815,"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [9] {"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"migliore","uci":"c8e6"} [10] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"effetto","uci":"c8e6"}

## Posizione 51: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6 7. f3 Be7 8. Bf4

- FEN: `r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.88: Be6 O-O-O Nd7 Nd5 Bf6 Nxf6+ Qxf6 Qd2 Qe7 Be3
  - +0.88: O-O O-O-O a6 Qd2 b5 g4 b4 Ne2 a5 h4
  - +0.88: a6 Qd2 O-O g4 b5 O-O-O b4 Ne2 a5 h4
  - +1.19: Bd7 O-O-O O-O Kb1 Be6 g4 c6 Bxd6 Bxd6 Qxd6
  - +1.24: a5 O-O-O O-O g4 Be6 h4 Nd7 g5 f6 Bc4
- Fascia: 108 partite; vince il Bianco 63.0%, patta 2.8%, vince il Nero 34.3%
- Mosse più giocate: O-O 73.1%, c5 12.0%, Be6 6.5%, h6 2.8%, a6 1.9%
- Avversario: **O-O** (73.1%, 79 partite, solida)
  - Base (mossa): Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]].
  - Approfondita: Con l'arrocco il re lascia il centro per g8 e la torre gli si mette accanto, in f8 [[f:1]]. Dopo questa mossa il vantaggio è del Bianco, ma è leggero [[f:2]]. Tra i principi dell'apertura c'è quello di non lasciare a lungo il re al centro [[f:1]]. La prima scelta dell'analisi è [[l:P:c8e6]]: giocare l'una o l'altra è quasi la stessa cosa [[f:3]][[f:4]]. Nella tua fascia è la mossa più giocata qui: [[l:P:e8g8]] compare nel 73,1% delle partite [[f:5]]. La risposta più giocata del Bianco nella tua fascia è [[l:Q:e1c1]], che compare nell'84,9% delle partite [[f:6]]. L'analisi risponde con [[l:Q:g2g4]] [[f:7]], che lasciando g2 apre la strada all'alfiere in f1 [[f:8]].
  - Fatti: [1] {"kind":"arrocco","params":{"lato":"corto","re":"g8","torre":"f8"},"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"effetto","uci":"e8g8"} [2] {"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [3] {"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","type":"migliore","uci":"c8e6"} [4] {"a":"c8e6","b":"e8g8","distacco":"minimo","pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","secondo":true,"type":"confronto"} [5] {"level":2,"percent":73.14814814814815,"pos":"r1bqk2r/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R b KQkq -","top":true,"type":"frequenza","uci":"e8g8"} [6] {"level":2,"percent":84.88372093023256,"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","top":true,"type":"frequenza","uci":"e1c1"} [7] {"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"migliore","uci":"g2g4"} [8] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"g2g4"}

## Posizione 52: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6 7. f3 Be7 8. Bf4 O-O

- FEN: `r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -`
- Valutazione (dal Bianco), profondità 22, fonte `lichess-cloud-eval`:
  - +0.82: g4 c6 O-O-O Be6 Bxd6 Bxd6 Qxd6 Qa5 a3 Rfd8
  - +0.81: O-O-O a6 Qf2 c6 h4 Be6 h5 h6 Qg3 Kh8
  - +0.78: Qd2 Be6 O-O-O a6 g4 b5 Kb1 c6 h4 d5
  - +0.52: a3 Be6 O-O-O a6 Qd2 b5 g4 Rb8 g5 Nh5
  - +0.51: Rg1 c6 O-O-O Ne8 Qd2 b5 Ne2 Be6 Nd4 Qb6
- Fascia: 86 partite; vince il Bianco 60.5%, patta 2.3%, vince il Nero 37.2%
- Mosse più giocate: O-O-O 84.9%, Bc4 5.8%, e5 4.7%, g4 2.3%, Qd2 1.2%
- La tua mossa: **g4** (regola: migliore)
  - Base (mossa): Lasciando g2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Seguendo la linea [[l:P:g2g4 c7c6 e1c1 c8e6 f4d6 e7d6 d4d6]], il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]].
  - Approfondita: Lasciando g2, la mossa apre la strada all'alfiere in f1 [[f:1]]. Ora il cavallo in f6 non ha più libera la casa h5, controllata dal pedone in g4 [[f:2]]. Seguendo la linea [[l:P:g2g4 c7c6 e1c1 c8e6 f4d6 e7d6 d4d6]], il Bianco guadagna materiale, l'equivalente di 1 pedone [[f:3]]. Dopo questa mossa il Bianco ha un leggero vantaggio [[f:4]]. È la prima scelta dell'analisi, ma la seconda, [[l:P:e1c1]], è quasi allo stesso livello [[f:5]][[f:6]]. La mossa [[l:P:g2g4]] compare nel 2,3% delle partite di questa fascia [[f:7]]. L'analisi risponde con [[l:Q:c8e6]] [[f:8]], che porta in gioco l'alfiere [[f:9]].
  - Fatti: [1] {"kind":"apre","params":{"pezzi":"bf1"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"g2g4"} [2] {"kind":"controlla-casa","params":{"casa":"h5","chi":"f6","da":"g4","pezzo":"n"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"effetto","uci":"g2g4"} [3] {"base":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","line":["g2g4","c7c6","e1c1","c8e6","f4d6","e7d6","d4d6"],"points":1,"side":"w","type":"materiale"} [4] {"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPBP1/2N2P2/PPP4P/R3KB1R b KQ -","scale":"leggero-vantaggio","side":"w","type":"valutazione"} [5] {"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"migliore","uci":"g2g4"} [6] {"a":"g2g4","b":"e1c1","distacco":"minimo","pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","secondo":true,"type":"confronto"} [7] {"level":2,"percent":2.3255813953488373,"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPB2/2N2P2/PPP3PP/R3KB1R w KQ -","type":"frequenza","uci":"g2g4"} [8] {"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPBP1/2N2P2/PPP4P/R3KB1R b KQ -","type":"migliore","uci":"c8e6"} [9] {"kind":"sviluppa","params":{"a":"e6","da":"c8","pezzo":"b"},"pos":"r1bq1rk1/ppp1bppp/3p1n2/8/3QPBP1/2N2P2/PPP4P/R3KB1R b KQ -","type":"effetto","uci":"c8e6"}

## Posizione 53: 1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Nxd4 6. Qxd4 d6 7. f3 Be7 8. Bf4 O-O 9. g4

- FEN: `r1bq1rk1/ppp1bppp/3p1n2/8/3QPBP1/2N2P2/PPP4P/R3KB1R b KQ -`
- Valutazione (dal Bianco), profondità 23, fonte `lichess-cloud-eval`:
  - +0.88: Be6 O-O-O c6 Bxd6 Bxd6 Qxd6 Qa5 a3 Rad8 Qf4
  - +0.91: c6 O-O-O Be6 Bxd6 Bxd6 Qxd6 Qa5 a3 Rad8 Qf4
  - +0.98: Nd7 O-O-O Ne5 Qe3 f6 h4 c6 Ne2 Qa5 Qb3+
  - +0.99: Ne8 O-O-O c6 h4 Be6 Qd2 b5 Kb1 b4 Na4
  - +1.01: a6 O-O-O b5 Qd2 b4 Ne2 a5 h4 Be6 Kb1
- Fascia: 3 partite; vince il Bianco 100.0%, patta 0.0%, vince il Nero 0.0%
- Mosse più giocate: a6 33.3%, c5 33.3%, h6 33.3%
- Fine della linea: dati-insufficienti
