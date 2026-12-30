# Licenze

Ogni libreria e ogni archivio di dati usato, con la sua licenza. Lo aggiornano gli sviluppatori e lo controlla il code-reviewer. Licenza del progetto: GPL-3.0-or-later (come in `package.json`; file `LICENSE`).

| Componente | Uso | Licenza | Link |
|---|---|---|---|
| typescript 6.0 | Linguaggio e controllo dei tipi (sviluppo) | Apache-2.0 | https://github.com/microsoft/TypeScript |
| vite 8.4 | Build e server di sviluppo (sviluppo) | MIT | https://github.com/vitejs/vite |
| @preact/preset-vite 2.10 | Plugin Vite per Preact (sviluppo) | MIT | https://github.com/preactjs/preset-vite |
| preact 11.3 | Interfaccia (nell'app) | MIT | https://github.com/preactjs/preact |
| @preact/signals 2.12 | Stato reattivo (nell'app) | MIT | https://github.com/preactjs/signals |
| vitest 5.1 | Test unitari (sviluppo) | MIT | https://github.com/vitest-dev/vitest |
| happy-dom 21 | DOM simulato nei test (sviluppo) | MIT | https://github.com/capricorn86/happy-dom |
| tsx 4 | Esecuzione degli script TypeScript (sviluppo) | MIT | https://github.com/privatenumber/tsx |
| @playwright/test 1.63.0 | Test e2e (sviluppo) | Apache-2.0 | https://github.com/microsoft/playwright |
| @types/node 22 | Tipi di Node per gli script e i test (sviluppo) | MIT | https://github.com/DefinitelyTyped/DefinitelyTyped |
| @lhci/cli 0.17 | Misura Lighthouse mobile (`npm run lighthouse`, sviluppo) | Apache-2.0 | https://github.com/GoogleChrome/lighthouse-ci |
| lighthouse 13.8 (dipendenza di @lhci/cli) | Motore di misura delle prestazioni e dell'accessibilità (sviluppo) | Apache-2.0 | https://github.com/GoogleChrome/lighthouse |
| Icone Lucide (SVG copiati, nessuna dipendenza npm) | Icone dell'interfaccia | ISC (Copyright (c) 2026 Lucide Icons and Contributors); alcune icone derivate da Feather: MIT (Copyright (c) 2013-present Cole Bemis). Testo completo in `public/icons/LICENSE-lucide.txt`, incluso nella build | https://github.com/lucide-icons/lucide |
| chess.js 1.4 | Regole e notazione (nell'app e nei dati) | BSD-2-Clause | https://github.com/jhlywa/chess.js |
| chessground 9.2.1 | Scacchiera: disegno, tocco e trascinamento (nell'app, pezzo `board-*.js`) | GPL-3.0-or-later | https://github.com/lichess-org/chessground |
| Pezzi «cburnett» (12 SVG copiati senza modifiche in `src/board/pezzi/cburnett/`, nessuna dipendenza npm) | Pezzi della scacchiera e delle icone di promozione (nell'app) | GPLv2+ (autore Colin M.L. Burnett; elenco licenze in `COPYING.md` di lila, riga `public/piece/cburnett`). Avviso in `src/board/pezzi/cburnett/LICENZA.txt`. Compatibile con la GPL-3.0 del progetto | https://github.com/lichess-org/lila/tree/master/public/piece/cburnett |
| stockfish 19.0.2 (pacchetto npm, versione esatta; in `dependencies` perché serve al build) | Motore nella pipeline (`scripts/lib/stockfish.ts`, variante full single-thread `stockfish-19-single.js` + `.wasm`) e motore del browser (V1-028): `scripts/copy-engine.mjs` copia la variante lite single-thread (`stockfish-19-lite-single.js` + `.wasm`) in `public/engine/` (non committata) | GPL-3.0 (testo in `node_modules/stockfish/Copying.txt`) | https://github.com/nmrugg/stockfish.js |
| ts-fsrs 5.4.2 (versione esatta; in `dependencies`) | Ripetizione dilazionata, solo in `core/srs` (nell'app) | MIT (verificato in `node_modules/ts-fsrs/package.json`) | https://github.com/open-spaced-repetition/ts-fsrs |
| idb 8.0 (`~8.0.4`; in `dependencies`) | Accesso a IndexedDB con promesse, solo in `src/storage` | ISC (verificato in `node_modules/idb/package.json`), compatibile con GPL-3.0 | https://github.com/jakearchibald/idb |
| fake-indexeddb 6.2 (`~6.2.9`; sviluppo) | IndexedDB simulato per i test di `src/storage` | Apache-2.0 (verificato in `node_modules/fake-indexeddb/package.json`), compatibile con GPL-3.0 | https://github.com/dumbmatter/fakeIndexedDB |
| Archivio puzzle di Lichess (`lichess_db_puzzle.csv.zst`, letto in streaming e filtrato; nei dati solo i puzzle scelti, `public/data/puzzles/`) | Puzzle (nei dati dell'app) | Pubblico dominio (CC0 1.0) | https://database.lichess.org/#puzzles |
| vite-plugin-pwa 2.0.0 + workbox-window 7.4 (sviluppo e nell'app, ~2 KB gzip) | Manifest, service worker (Workbox), precache, avviso di aggiornamento | MIT (vite-plugin-pwa); MIT (Workbox) | https://github.com/vite-pwa/vite-plugin-pwa |
| Icone dell'app `public/icons/icona-*.png` | Icone PWA 192 e 512, generate dal team con uno script (scacchiera 2x2) | Opera originale del progetto, GPL-3.0-or-later | — |
| Archivio `chess-openings` di Lichess (file `a.tsv`...`e.tsv`; nei dati solo codici, nomi e mosse delle aperture) | Elenco e nomi delle aperture (nei dati dell'app) | CC0-1.0 (pubblico dominio) | https://github.com/lichess-org/chess-openings |
| Opening Explorer di Lichess (API, usata solo durante lo sviluppo; nei dati restano le frequenze scelte). Anche l'endpoint `/masters` (partite dei Maestri): si salvano solo conteggi aggregati in `data/riferimento/masters-piani.json.gz`, mai partite, giocatori o testi | Mosse giocate e frequenze per fascia di rating; conteggi dei Maestri per la scheda «Obiettivo e piani» (nei dati dell'app) | Licenza non dichiarata dal servizio (le partite di Lichess sono CC0, ma per le risposte dell'Explorer non c'è una dichiarazione; vedi `docs/RESEARCH.md`, righe 71, 80, 122, 149, 181) | https://explorer.lichess.ovh/ |
| Cloud eval di Lichess (API, usata solo durante lo sviluppo; nei dati restano le valutazioni scelte) | Valutazioni e linee migliori di Stockfish con profondità registrata (nei dati dell'app) | Licenza non dichiarata dal servizio (ipotesi non verificata che valga come l'archivio di valutazioni, CC0; vedi `docs/RESEARCH.md`) | https://lichess.org/api#tag/Analysis/operation/apiCloudEval |
| Formule di Lichess per probabilità di vittoria, soglie dei giudizi e precisione (nessuna dipendenza: calcolo riscritto in `src/core/analisi/formule.ts`, con i link nel commento; nessun codice copiato) | Analisi delle partite | Fonti: scalachess (MIT), lila (AGPL-3.0, solo le formule) | https://github.com/lichess-org/lila |
| Archivio delle trasmissioni di Lichess (`lichess_db_broadcast_*.pgn.zst`, letto durante lo sviluppo; nei dati solo le partite scelte, `public/data/maestri/`) | Partite di «Indovina la mossa» (nei dati dell'app). Modifiche: scelta di alcune partite, commenti e orologi tolti, valutazioni di Stockfish aggiunte | CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). I file di `public/data/maestri/` restano CC BY-SA 4.0, separati dal codice GPL (opere indipendenti nello stesso insieme, GPL-3.0 sezione 5). Lettura tecnica, non un parere legale | https://database.lichess.org/#broadcasts |
| Carattere Tinos 700 (pacchetto npm `@fontsource/tinos` 6.0, sviluppo; nell'app un sottoinsieme in `src/app/caratteri/`, fatto da `genera.mjs`) | Titoli | OFL-1.1 (testo in `public/icons/LICENSE-OFL.txt`, incluso nella build) | https://github.com/googlefonts/tinos |
| Carattere JetBrains Mono 400 e 700 (pacchetto npm `@fontsource/jetbrains-mono` 6.0, sviluppo; sottoinsiemi in `src/app/caratteri/`) | Numeri e timbri | OFL-1.1 (stesso file) | https://github.com/JetBrains/JetBrainsMono |
| subset-font 2.10 (sviluppo) | Riduce i caratteri alle lettere che servono | BSD-3-Clause | https://github.com/papandreou/subset-font |
