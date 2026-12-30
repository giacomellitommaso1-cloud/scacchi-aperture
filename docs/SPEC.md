# SPEC — Scacchi Aperture, versione 1

Scritta dall'architect il 2026-12-17, dopo `docs/VISION.md`, `docs/RESEARCH.md`, `docs/DESIGN.md`. Le scelte importanti sono anche in `docs/DECISIONS.md`.

**Revisione 2 (2026-12-17):** allineata alle risposte dell'utente della Fase 0 (`docs/DECISIONS.md`, sezione "Risposte dell'utente") e a `docs/DESIGN.md` revisione 2. Cambiano: fonte delle frequenze (explorer con token; archivi solo come ripiego), cadenze (rapid e classical), errori dell'avversario (soglia 50 cp), linee più lunghe (20 mosse, linea principale almeno 10), piano di oggi, impostazioni avanzate, notazione a simboli, Stockfish completo (confutazioni precalcolate, confronto tra motori, download facoltativo nel browser), budget e tempi della pipeline. Versioni e struttura del progetto restano quelle della revisione 1.

Legenda: **[FATTO]** letto in documentazione o codice sorgente (link) · **[MISURATO]** misurato oggi in questo ambiente · **[STIMA]** numero ricavato, con il metodo · **[IPOTESI]** da verificare · **[UTENTE]** decisione che spetta all'utente: finché non risponde vale il default indicato, segnato **DA RIVEDERE** in `docs/DECISIONS.md`.

Regola per gli esempi: questa specifica non contiene contenuti scacchistici. Gli esempi di formato usano segnaposto (`<EPD>`, `<uci>`) o la posizione iniziale.

---

## 0. Principi di architettura

1. **Tutto il sapere scacchistico è nei dati, non nel codice.** Il codice contiene solo regole (come scegliere, come controllare); mosse, valutazioni, statistiche e testi arrivano da `public/data/` (generato dalla pipeline) o da `data/manual/` (testi scritti a mano e approvati).
2. **Stesso codice per pipeline, app e validatore.** Le funzioni pure (chiave della posizione, costruzione del repertorio, controllo dei fatti delle spiegazioni) stanno in `src/core/` e sono importate sia dagli script in Node sia dall'app. Il validatore ricalcola con lo stesso codice ciò che la pipeline ha prodotto.
3. **Offline per costruzione.** L'app non chiama mai servizi esterni. I dati sono file statici pre-compressi; il service worker li conserva.
4. **Fonti sostituibili.** Frequenze e valutazioni passano da interfacce (`FrequencySource`, `EvalSource`) con più implementazioni. Cambiare fonte non tocca il resto.
5. **Deterministico e ripetibile.** Stessi file di partenza e stessi parametri danno gli stessi file finali (ordinamenti stabili, nessun valore casuale, Stockfish a nodi fissi su un solo thread).

---

## 1. Tecnologie

### 1.1 Ambiente verificato (sola lettura, 2026-12-17)

| Voce | Valore | Conseguenza |
|---|---|---|
| Node / npm | v22.23.5 / 10.9.9 [MISURATO] | `ts-fsrs` 6.x richiede Node >= 24 ([npm](https://registry.npmjs.org/ts-fsrs/latest)): si usa la 5.4.2 (Node >= 20) |
| zstd | nessun comando `zstd`; Node ha `zlib.createZstdDecompress` [MISURATO] | gli archivi `.zst` si leggono in streaming con il modulo `zlib` di Node, senza programmi esterni |
| Chromium | `/opt/pw-browsers/chromium` = Chrome for Testing 158.0.8127.88; `playwright` 1.63.0 globale; `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers` [MISURATO] | `@playwright/test` fissato a **1.63.0**; mai `playwright install` qui |
| CPU / RAM / disco | 4 core Xeon 2,1 GHz (AVX2), 15 GiB RAM, circa 60 GB liberi [MISURATO] | archivi grandi solo in streaming; cache temporanee entro 5 GB |
| Stockfish WASM in Node | full single-thread 263.000 nodi/s; lite single-thread 460.000-515.000 nodi/s; con `go nodes 2000000` risultato identico in due esecuzioni [MISURATO, pacchetto `stockfish` 19.0.2] | la pipeline usa nodi fissi (ripetibile); 2 milioni di nodi = 7,6 s per posizione (full) |
| File dei motori (pacchetto `stockfish` 19.0.2, estratto in una cartella temporanea fuori dal progetto) | **completo a un thread**: `stockfish-19-single.wasm` 99.169.054 byte, compresso gzip -9 79.167.115 byte, brotli 77.628.592 byte; `stockfish-19-single.js` 28.260 byte. **Leggero a un thread**: `stockfish-19-lite-single.wasm` 1.845.971 byte, gzip 1.201.592 byte [MISURATO]. Il README indica che le versioni a un thread non richiedono COOP/COEP [FATTO, [README](https://raw.githubusercontent.com/nmrugg/stockfish.js/master/README.md)] | il motore completo è circa 80 MB da scaricare e circa 100 MB da conservare: solo come download facoltativo, mai nel primo caricamento né nella precache |
| Lighthouse | `lighthouse` 13.9.0 e `@lhci/cli` 0.17.0 richiedono Node >= 22.19 [FATTO, npm] | compatibili; la categoria PWA non esiste più da Lighthouse 12 ([changelog](https://raw.githubusercontent.com/GoogleChrome/lighthouse/main/changelog.md), "PWA Category Removal") |

### 1.2 Scelte

| Area | Scelta (versione fissata) | Licenza | Motivo |
|---|---|---|---|
| Linguaggio | TypeScript ~6.0.2 | Apache-2.0 | Tipi condivisi tra app, pipeline e validatore. Stessa versione installata globalmente; la 7.x è appena uscita e non serve |
| Build | Vite 8.4.x | MIT | Default ragionevole, veloce, `base` per la sottocartella di GitHub Pages |
| Framework | Preact 11.3.x + `@preact/preset-vite` + `@preact/signals` 2.12.x | MIT | Circa 5 KB compressi, API uguale a React (nota a tutti gli agenti), stato semplice con i signals |
| Router | scritto in casa, basato su `#` (es. `#/esplora`) | — | Su GitHub Pages i link diretti non danno 404; funziona offline senza regole del server |
| Stili | CSS puro con variabili (token di `DESIGN.md` 4.1) | — | Nessuna dipendenza; temi chiaro e scuro con `data-tema` |
| Scacchiera | Chessground 9.2.1 | GPL-3.0-or-later | Tocco, trascinamento, frecce, nessuna dipendenza ([README](https://github.com/lichess-org/chessground)) |
| Regole | chess.js 1.4.0 | BSD-2-Clause | Mosse legali, FEN, SAN; `attackers()` e `isAttacked()` disponibili [MISURATO]; casa en passant scritta solo se la presa è possibile [MISURATO] |
| Pezzi | `cburnett` (SVG copiati da `lila/public/piece/cburnett`) | GPLv2+ | Compatibili con GPL-3.0 ([COPYING.md di lila](https://raw.githubusercontent.com/lichess-org/lila/master/COPYING.md)) |
| Suoni | sintetizzati con Web Audio (nessun file) | — | Nessun problema di licenza, 0 byte. **DA RIVEDERE** se l'utente preferisce suoni registrati |
| Motore nel browser (base) | `stockfish` 19.0.2, variante **lite single-thread** in un Web Worker | GPL-3.0 | Non richiede COOP/COEP (impossibili su GitHub Pages). File: 28 KB + 1,85 MB; wasm compresso gzip 1,20 MB [MISURATO]. Resta sempre la base |
| Motore nel browser (facoltativo, "Analisi più forte") | `stockfish` 19.0.2, variante **full single-thread** (`stockfish-19-single.js` + `.wasm`) nello stesso Web Worker, scaricata solo su richiesta dell'utente | GPL-3.0 | Più forte della lite (rete completa); a un thread non richiede COOP/COEP [FATTO, README]. Si costruisce solo se passa la prova di fattibilità (sezione 3.10.5). Download circa 79 MB, spazio circa 99 MB [MISURATO, 1.1]. **DA RIVEDERE** (proposta del director in attesa dell'utente) |
| Motore nella pipeline | `stockfish` 19.0.2, variante **full single-thread** in Node | GPL-3.0 | Stesso pacchetto e versione del browser; rete completa più forte; risultati ripetibili a nodi fissi. Usato per le valutazioni mancanti, per le confutazioni precalcolate (C4) e come riferimento nel confronto tra motori (4.7) |
| Ripetizione dilazionata | `ts-fsrs` 5.4.2 dietro un'interfaccia `Scheduler` | MIT | Algoritmo moderno e testato, nessuna dipendenza, compatibile con Node 22. L'interfaccia permette di passare a SM-2 o a ts-fsrs 6 senza toccare il resto |
| Archiviazione | IndexedDB tramite `idb` 8.0.x | ISC | Strato minimo a promesse sopra IndexedDB |
| PWA | `vite-plugin-pwa` 2.0.x (Workbox) | MIT | Manifest, service worker, precache con revisioni, avviso "Nuova versione pronta" |
| Script di sviluppo | `tsx` 4.x | MIT | Esegue gli script TypeScript in Node senza compilazione separata |
| Test unitari | Vitest 5.1.x + `happy-dom` + `fake-indexeddb` 6.x | MIT / MIT / Apache-2.0 | Default ragionevole; IndexedDB simulato per i test di archiviazione e backup |
| Test e2e | `@playwright/test` **1.63.0** | Apache-2.0 | Coincide con i browser preinstallati |
| Prestazioni | `@lhci/cli` 0.17.0 (contiene Lighthouse 13.8.0) | Apache-2.0 | Asserzioni sui punteggi mobile, più esecuzioni con mediana |

Ogni libreria va registrata in `docs/LICENSES.md` da chi la installa. Il progetto è GPL-3.0: Chessground e Stockfish lo richiedono, e il codice sorgente è pubblico su GitHub.

---

## 2. Struttura delle cartelle e confini tra i moduli

```
/
├─ index.html · package.json · tsconfig.json · vite.config.ts · vitest.config.ts
├─ playwright.config.ts · lighthouserc.cjs · .gitignore (.cache/, .env, reports/, dist/)
├─ src/
│  ├─ core/            # PURO, senza DOM: usato da app, pipeline e validatore
│  │  ├─ chess/        # chiave EPD, UCI↔SAN (lettere internazionali), parti della SAN, materiale, fatti statici, principi
│  │  ├─ model/        # tipi del modello dati, schemi e validatori dei file (sezione 3)
│  │  ├─ params.ts     # livelli, soglie, scale (sezione 3.3): unica fonte dei parametri
│  │  ├─ repertoire/   # costruzione dell'albero, regola della mia mossa, metriche e proposte
│  │  ├─ explain/      # markup, verifica dei fatti, modelli di frase (pipeline e dal vivo)
│  │  └─ srs/          # Scheduler (adattatore ts-fsrs), coda giornaliera, statistiche
│  ├─ data/            # caricamento dei file di public/data (fetch + decompressione + cache in memoria)
│  ├─ board/           # componente scacchiera (Chessground + chess.js), frecce, promozione, tastiera, suoni
│  ├─ engine/          # Web Worker di Stockfish (lite di base; completo facoltativo): coda UCI, limiti di tempo,
│  │                   #   download e verifica del motore completo (3.10.5), risultato in formato Evaluation
│  ├─ trainer/         # sessioni di allenamento: impara, ripassa, gioca la linea, errori, fuori repertorio
│  ├─ puzzles/         # filtri, risoluzione, spiegazione della soluzione
│  ├─ course/          # lezioni, passi, esercizi
│  ├─ storage/         # IndexedDB, migrazioni, backup (esporta/importa/valida), persist()
│  ├─ ui/              # componenti condivisi (pulsanti, schede, chip, pannello spiegazioni, barra di valutazione) e testi;
│  │                   #   ui/notazione: resa della SAN a simboli (icone SVG) o a lettere, etichette in italiano (3.1)
│  ├─ screens/         # una cartella per schermata di DESIGN.md 3.x
│  ├─ app/             # avvio, router, navigazione, tema, primo avvio
│  └─ pwa/             # registrazione del service worker, installazione, aggiornamenti
├─ scripts/
│  ├─ lib/             # http con cache e limiti, lettura zstd in streaming, registro fonti, pool di Stockfish
│  ├─ data/            # passi della pipeline (sezione 4.2), numerati
│  ├─ validate.ts      # npm run validate
│  └─ copy-engine.mjs  # copia Stockfish lite in public/engine/ e prepara i pezzi del motore completo in
│                      #   public/engine/full/ (3.10.5); prebuild e predev, rifà il lavoro solo se i file cambiano
├─ data/manual/        # testi scritti a mano: glossario nomi italiani, principi, lessico dei giudizi,
│                      #   spiegazioni del coach-writer, corso (con stato bozza/approvato)
├─ public/
│  ├─ data/            # FILE FINALI generati dalla pipeline e committati (sezione 3.15)
│  ├─ engine/          # (generato, non committato) stockfish-19-lite-single.js/.wasm;
│  │                   #   full/: js, manifest e 5 pezzi gzip del motore completo (esclusi dalla precache)
│  ├─ pieces/cburnett/ · icons/
├─ tests/e2e/          # Playwright; i test unitari stanno accanto al codice (*.test.ts)
├─ .cache/             # (non committato) risposte API, estratti degli archivi, analisi del motore
└─ docs/
```

**Confini (chi può importare chi).** Un test unitario (`src/architettura.test.ts`) legge gli `import` e fallisce se una freccia non è ammessa.

| Modulo | Può importare | Non può |
|---|---|---|
| `core/*` | `chess.js`, `ts-fsrs` (solo `core/srs`), altri `core/*` | DOM, `data`, `storage`, `engine`, UI |
| `data` | `core/model` | UI, `storage` |
| `board` | `core/chess`, `chessground`, `chess.js` (nessun framework: il componente Preact che la avvolge sta in `ui/Scacchiera.tsx`) | `data`, `storage`, `trainer` |
| `engine` | `core/model`, `core/chess`, `core/params` | tutto il resto |
| `storage` | `core/model`, `core/srs`, `idb` | UI, `engine` |
| `trainer`, `puzzles`, `course` | `core/*`, `data`, `storage`, `engine` | `screens` |
| `screens`, `ui`, `app`, `pwa` | tutto quanto sopra | — |
| `scripts/*` | `src/core/*`, `scripts/lib` | `src/` fuori da `core` |

---

## 3. Modello dei dati

### 3.1 Convenzioni

- **Chiave di posizione (`key`)**: i primi 4 campi della FEN (pezzi, tratto, arrocchi, en passant). La casa en passant resta solo se esiste una presa en passant **legale**, altrimenti `-` (stessa regola di `chess-openings` e di Lichess). Funzione unica `positionKey(fen)` in `core/chess`. Le trasposizioni condividono la chiave. Esempio: `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -`.
- **Mosse**: sempre UCI standard (`<da><a>[promozione]`). Gli archivi e il cloud eval di Lichess scrivono l'arrocco come "re prende torre" (UCI Chess960) [FATTO, RESEARCH 2.B e 2.C]: la pipeline lo converte (re da e1/e8 verso la propria torre in h o a → g o c) prima di salvare.
- **Valutazioni**: centipedoni (`cp`) o matto (`mate`), **dal punto di vista del Bianco**. Per i confronti: `score = cp` oppure `±(100000 − 100·|mate|)`. "Dal punto di vista di chi muove" = segno invertito per il Nero.
- **Scala a parole** (unica, `wordScale` in `params.ts`), sul valore dal punto di vista di un lato: < 30 cp **equilibrio**; 30-99 **leggero vantaggio**; 100-299 **vantaggio chiaro**; >= 300 o matto **vantaggio decisivo**. Serve **solo** a scegliere le parole dei testi; le soglie che decidono cosa entra nel repertorio sono parametri separati (3.3), anche quando hanno lo stesso valore.
- **Notazione.** Nei dati, nei fatti e nel codice di `core` la SAN è sempre testo con le **lettere internazionali** generate da chess.js (N, B, R, Q, K); nel markup delle spiegazioni le mosse sono in UCI (3.8). La resa avviene solo nell'interfaccia (`ui/notazione`), secondo `profile.notation`:
  - **`simboli`** (predefinita): `core/chess` divide la SAN in parti (pezzo, presa, casa d'arrivo, promozione, scacco o matto, arrocco); l'interfaccia mostra il pezzo come icona SVG dello stesso set della scacchiera, in colore testo, e il resto come testo (DESIGN 4.10). Il pedone non ha icona; l'arrocco resta `O-O` / `O-O-O`.
  - **`lettere`**: la SAN così com'è (Nf3).
  - Niente lettere italiane (C, A, T, D, R). Per i lettori di schermo l'etichetta è sempre in italiano con il nome del pezzo («Cavallo in f3», «Cavallo prende e5», «arrocco corto»), generata dalle stesse parti, mai il simbolo (DESIGN 5). Cambiare l'impostazione aggiorna tutta l'app senza ricaricare.
- **Identificativi**: le aperture hanno `id` = primi 10 caratteri esadecimali di SHA-1 di `eco|name|pgn`; i dati dell'utente usano `crypto.randomUUID()`.
- **Date**: ISO 8601 in UTC (`2026-12-17T10:00:00Z`).

### 3.2 Metadati di fonte (Regola n.1)

Ogni dato scacchistico punta a una voce del registro delle fonti `public/data/sources.json` tramite `src` (un identificativo breve, es. `"S7"`). Senza fonte il validatore scarta il dato.

```ts
interface SourceRef {
  id: string;                    // "S7"
  kind: 'chess-openings' | 'lichess-explorer' | 'lichess-masters' | 'lichess-games-archive'
      | 'lichess-cloud-eval' | 'lichess-eval-archive' | 'stockfish-pipeline'
      | 'lichess-puzzles' | 'team-text' | 'derived';
  url: string;                   // endpoint o file, MAI con token o dati personali
  retrievedAt: string;           // quando è stato scaricato o calcolato
  version: string;              // commit git, ETag/Last-Modified del file, versione del motore
  license: string;               // es. "CC0-1.0"
  params: Record<string, string | number | string[]>;
  // es. explorer: { ratings:[...], speeds:[...], since, until }
  //     archivio partite: { months:[...], speeds:[...], bytesRead, gamesRead, gamesKept }
  //     motore: { engine:"stockfish 19.0.2 full single", nodes, multipv, hash }
  //     team-text: { author:"coach-writer", approvedBy?: "utente", approvedAt? }
}
```

Le fonti non compaiono nell'interfaccia: solo la pagina "Crediti e licenze" elenca archivi e librerie (generata da `data/manual/crediti.json`). Il validatore rifiuta ogni testo destinato all'utente che contenga `lichess`, `stockfish`, `explorer` o `database` (escluso il file dei crediti).

### 3.3 Livelli e parametri (default in `src/core/params.ts`)

Fasce dell'Opening Explorer: `0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500`; una partita entra nella fascia della **media dei due rating** [FATTO: `RatingGroup::select_game` usa il punto medio, [rating.rs](https://raw.githubusercontent.com/lichess-org/lila-openingexplorer/main/src/packed/rating.rs); nel codice esistono anche le fasce 2800 e 3200].

| Livello | Etichetta (DESIGN 3.1) | Fasce (`ratings`) | Copertura minima τ | Frequenza minima f_min | Spiegazione predefinita | Centro rating puzzle |
|---|---|---|---|---|---|---|
| 1 | Principiante (fino a 999) | 0 | 4% | 10% | base | 800 |
| 2 | Intermedio (1000-1399) | 1000, 1200 | 2% | 7% | base | 1200 |
| 3 | Avanzato (1400-1799) | 1400, 1600 | 1% | 5% | base | 1600 |
| 4 | Esperto (1800-2199) | 1800, 2000 | 0,5% | 4% | approfondita | 2000 |
| 5 | Maestro (2200 e oltre) | 2200, 2500 (+2800, 3200 se l'API li accetta, IPOTESI) | 0,25% | 3% | approfondita | 2400 |

La profondità non dipende più dal livello: `maxMoves` e `mainLineMinMoves` valgono per tutti (tabella sotto e 3.6.2, punto 4).

Altri parametri (tutti in `params.ts`, con i nomi qui sotto). Delle regole del repertorio **solo due sono impostazioni dell'utente**, nella sezione "Avanzate" chiusa di default (DESIGN 3.11): `toleranceCp` e `maxMoves`. I limiti del piano di oggi (`dailyNew`, `dailyReviews`) sono impostazioni normali. Tutti gli altri sono regole del team: non compaiono nell'interfaccia e si cambiano solo con una nuova versione dei dati.

| Nome | Default | Significato |
|---|---|---|
| `speeds` | `rapid, classical` | Cadenze usate per le frequenze (risposta dell'utente: gioca solo rapid; il classical aggiunge partite giocate con tempo per pensare). Escluse ultraBullet, bullet, blitz (aperture giocate di fretta) e corrispondenza (poche partite). **DA RIVEDERE** |
| `window` | ultimi 12 mesi completi (oggi `2025-12`…`2026-11`) | Finestra `since/until` dell'explorer, fissata alla prima esecuzione e registrata nella fonte (le esecuzioni successive la riusano: ripetibilità) |
| `minGamesPosition` | 50 | Sotto questo numero di partite in una posizione non si usano le frequenze: la linea finisce con "dati insufficienti" |
| `minGamesMove` | 20 | Una mossa con meno partite mostra "Poche partite" e non entra nel repertorio |
| `storedMovesPerLevel` | tutte le mosse con >= 1% e >= 5 partite (al più le 20 restituite dall'explorer), più il totale "altre" | Mosse salvate per posizione e livello. Nessun massimo di 10: servono tutte per le confutazioni (C4) |
| `toleranceCp` | 30 (0,3 pedoni), intervallo 10-50, passo 5. **Utente, in Avanzate** | Tolleranza della mia mossa rispetto alla migliore |
| `maxMoves` | 20 mosse (al massimo 40 semimosse dalla posizione iniziale), intervallo 6-20, passo 1. **Utente, in Avanzate** | Numero massimo di **mie** mosse su ogni linea dell'albero, uguale per tutti i livelli. Oltre 20 non ci sono dati preparati |
| `mainLineMinMoves` | 10 | La linea principale di ogni albero arriva almeno alla mia 10ª mossa se ci sono dati (3.6.2, punto 4). Nell'app vale `min(10, maxMoves)` |
| `soundLossCp` | 50 | Una mossa dell'avversario che perde al massimo 50 cp rispetto alla migliore è "solida" |
| `errorMinAdvantageCp` | 50 (0,5 pedoni) | **Soglia di inclusione** (sostituisce `clearAdvantageCp`): un errore frequente dell'avversario entra se dopo la mia risposta migliore la valutazione per me è almeno 50 cp. Non c'entra con la scala a parole (un +0,5 si descrive come "leggero vantaggio") |
| `wordScale` | 30 / 100 / 300 cp | Soglie della scala a parole (3.1), usate solo per i testi e per il fatto `valutazione` |
| `tacticGain` | 2 punti di materiale entro 6 semimosse, oppure matto entro 5 mosse | "Tattica" lungo la linea del motore |
| `trapLossCp` | 150 | "Trappola da evitare" |
| `wrongMoveMinFreq` | >= 1% delle partite della posizione e >= 10 partite, **nessun massimo per posizione** | Mie mosse sbagliate per cui la confutazione è precalcolata con Stockfish completo (C4, 3.10). **DA RIVEDERE** (proposta del director) |
| `minToleranceCp` | 10 | Estremo basso dell'intervallo di `toleranceCp`: le confutazioni precalcolate coprono ogni mossa con perdita oltre 10 cp, quindi valgono per qualunque tolleranza scelta |
| `dailyNew` / `dailyReviews` | 10 (0-30, passo 1) / 100 (0-300, passo 10) | Piano di oggi (3.13): è una proposta, non un limite. Impostazione dell'utente nella scheda "Piano di studio" (non in Avanzate) |
| `extraMinutes` | 5 | Durata stimata del blocco "Ancora 5 minuti" |
| `materialValues` | pedone 1, cavallo 3, alfiere 3, torre 5, donna 9 | Conteggio del materiale nei fatti |

### 3.4 Aperture (`public/data/openings.json.gz`)

Fonte: `lichess-org/chess-openings` (CC0), file `a.tsv`…`e.tsv` a un commit fissato. Misura di oggi sul ramo principale [MISURATO]: **3.865 righe, 3.177 nomi distinti, 149 famiglie** (parte del nome prima di `:`), massimo 36 semimosse, media 9,8, **7.983 posizioni distinte** lungo tutte le linee.

```ts
interface Opening {
  id: string; eco: string;               // "B10"
  name: string;                          // nome originale inglese, identico all'archivio
  nameIt?: string;                       // dal glossario data/manual/nomi-it.tsv; assente se non tradotto
  family: string;                        // parte prima di ":"
  uci: string[]; key: string;            // mosse e chiave EPD finale, calcolate con chess.js
  firstMove: string;                     // per la navigazione 1.e4 / 1.d4 / ...
  src: string;
}
```
**Nomi italiani**: un glossario manuale (`data/manual/nomi-it.tsv`: inglese → forma italiana più conosciuta) scritto dal coach-writer e approvato dall'utente. Senza voce nel glossario si mostra solo il nome inglese (niente traduzioni improvvisate). **DA RIVEDERE** (approvazione dell'utente, non blocca lo sviluppo).

### 3.5 Posizioni (`public/data/pos/<hh>.json.gz`)

```ts
type Level = 1 | 2 | 3 | 4 | 5;
interface PositionRecord {
  key: string;
  openings?: string[];                       // id delle aperture con nome in questa posizione
  stats?: Partial<Record<Level, LevelStats>>;
  eval?: Evaluation;                         // analisi della posizione
  threat?: Evaluation;                       // analisi con il tratto all'altro lato (cosa minaccia), solo dove calcolata
  explanations?: Record<string, Explanation>; // per mossa UCI giocata da questa posizione
}
interface LevelStats {
  src: string;
  games: number; white: number; draws: number; black: number;
  moves: { uci: string; games: number; white: number; draws: number; black: number }[];
  otherGames: number;                        // partite con mosse non salvate
}
interface Evaluation {
  src: string;
  depth: number;                             // OBBLIGATORIA (Regola n.1)
  knodes?: number; nodes?: number;
  multipv: number;
  pvs: { moves: string[]; cp?: number; mate?: number }[];   // ordinate dalla migliore
}
```
Regole: `eval.depth` >= 18; le posizioni dove tocca a me nel repertorio hanno almeno 3 linee (o tutte le mosse legali se sono meno); le linee salvate sono lunghe al massimo 12 semimosse.

### 3.6 Repertorio

#### 3.6.1 Copertura
- `reach(radice) = 1`. Dopo una mia mossa: `reach` invariato. Dopo una mossa `m` dell'avversario in `P`: `reach(P+m) = reach(P) × f(P,m)`, con `f(P,m) = partite(P,m) / partite(P)` al livello scelto.
- **Copertura alla mossa N** di un albero = somma dei `reach` dei nodi in cui tocca a me alla mia N-esima mossa = probabilità che una partita della fascia resti nel repertorio fino lì.

#### 3.6.2 Mosse dell'avversario: quali si preparano
In una posizione `P` in cui muove l'avversario, per ogni mossa `m` giocata dalla fascia si controllano queste condizioni:
1. **Campione sufficiente**: `partite(P) >= minGamesPosition` e `partite(P,m) >= minGamesMove`.
2. **Utile da preparare**: è *solida* (`perdita(m) <= soundLossCp`) **oppure** è un errore (`perdita > soundLossCp`) per cui vale almeno uno di:
   - **vantaggio**: dopo la mia risposta migliore (cioè nella valutazione di `P+m`, dal mio punto di vista) ho almeno `errorMinAdvantageCp` = 50 cp;
   - **tattica**: la linea migliore da `P+m` mi fa guadagnare almeno `tacticGain` (materiale contato con chess.js alla fine dei primi 6 semimosse della linea) o porta al matto;
   - **trappola da evitare**: in `P+m` la mossa più giocata dalla fascia è diversa dalla migliore e perde almeno `trapLossCp`.

   `perdita(m)` = punteggio della migliore − punteggio di `m`, dal punto di vista dell'avversario; si usa la linea di `m` nell'analisi MultiPV di `P` se c'è, altrimenti la valutazione di `P+m` (le due profondità restano nei fatti).

   Le mosse solide e frequenti entrano sempre (decisione dell'utente). Con `soundLossCp` = `errorMinAdvantageCp` = 50, partendo da una posizione pari quasi ogni errore frequente entra; restano fuori soprattutto gli errori fatti quando l'avversario era già in vantaggio e che non mi danno almeno 0,5 pedoni.
3. **Coperta dal livello**: `f(P,m) >= f_min` e `reach(P)·f(P,m) >= τ`.
4. **Linea principale** (regola deterministica):
   - La radice dell'albero è sulla linea principale. Se `P` è sulla linea principale e tocca a me, anche la posizione dopo la mia mossa (3.6.3) lo è.
   - Se `P` è sulla linea principale e tocca all'avversario, la **mossa principale** di `P` è, tra le mosse che soddisfano 1 e 2, quella con più partite (quindi con `reach` più alto); a parità, la prima in ordine alfabetico UCI. La posizione che ne risulta è sulla linea principale.
   - **Estensione:** la mossa principale entra anche se non soddisfa 3, purché subito dopo io debba giocare la mia mossa numero <= `mainLineMinMoves` (10). Oltre la mia 10ª mossa la linea principale prosegue solo se la mossa principale soddisfa anche 3.
   - Le diramazioni restano governate dalla copertura: da ogni nodo, anche da quelli raggiunti per estensione, le altre mosse entrano solo se soddisfano 1, 2 e 3 (di solito no, perché il `reach` è già sotto τ).
   - Se nessuna mossa soddisfa 1 e 2, la linea principale finisce con il motivo normale. Con poche partite (soprattutto al livello 1) può quindi fermarsi prima della 10ª mossa con "dati insufficienti": non si riempie il vuoto.

Una mossa dell'avversario entra nell'albero se soddisfa 1, 2 e 3, oppure se è la mossa principale estesa secondo il punto 4. Le mosse escluse restano registrate nell'albero con il motivo (`rara`, `campione-piccolo`, `non-utile`): servono al "fuori repertorio".

**Profondità:** ogni linea si ferma dopo la mia mossa numero `maxMoves` (20 per tutti i livelli; nell'app il valore scelto in Avanzate, e la linea principale si estende fino a `min(10, maxMoves)`). Dalla posizione iniziale sono al massimo 39 semimosse per il Bianco e 40 per il Nero.

La linea finisce (foglia, con motivo mostrato da DESIGN 3.6) quando nessuna mossa entra (`copertura`), dopo la mia mossa numero `maxMoves` (`profondita`), con dati scarsi (`dati-insufficienti`) o senza analisi (`analisi-non-disponibile`).

**Effetto stimato delle nuove regole** [STIMA con un modello sintetico, nessun dato reale: 300 alberi casuali ma ripetibili per livello; quota della mossa più giocata tra 25% e 90%, altre mosse in progressione geometrica; 10-30% delle mosse non principali dell'avversario sono errori con vantaggio tra 50 e 300 cp; partite alla radice 2·10⁷-10⁸ per livello ridotte al 40% per l'esclusione del blitz (IPOTESI); stesse soglie di questa sezione]. I numeri veri li misura `data:repertori` e li riporta in `reports/data/repertori.json`.

| Livello | Posizioni da imparare per albero (carico di teoria), prima → ora | Linea principale in mie mosse (media), prima → ora |
|---|---|---|
| 1 | 13 → 18 | 4,6 → 8,6 |
| 2 | 32 → 37 | 6,3 → 9,9 |
| 3 | 72 → 78 | 8,3 → 10,1 |
| 4 | 158 → 166 | 10,4 → 11,1 |
| 5 | 354 → 360 | 12,8 → 12,6 |

Lettura: l'estensione della linea principale aggiunge **al massimo 10 posizioni da imparare per albero** (limite per costruzione) e conta soprattutto ai livelli 1-2; la profondità massima più alta cambia poco perché la copertura ferma prima le diramazioni; la soglia di 50 cp aggiunge circa il 5% di posizioni ai livelli 2-4. Le scale del carico di teoria sono quelle di 3.6.4.

#### 3.6.3 La mia mossa: una sola per posizione
In una posizione `P` in cui muovo io, i **candidati** sono le linee dell'analisi MultiPV di `P` con perdita <= `toleranceCp` rispetto alla migliore. Regola deterministica, nell'ordine:
1. **Punizione**: se l'ultima mossa dell'avversario è un errore (perdita > `soundLossCp`), gioco la **migliore** del motore, sempre.
2. **Scelta dell'utente**: se l'utente ha scelto una mossa in `P` ed è tra i candidati, gioco quella.
3. **Identità dell'apertura**: se il repertorio ha una chiave d'apertura (sezione 3.6.4) e un candidato porta a una posizione il cui nome in `chess-openings` contiene la chiave, gioco quello (se sono più d'uno, regola 4 tra loro). Non vale per un candidato la cui linea cede un pedone o più mentre quella della migliore non cede niente (saldo dopo una mia mossa entro 7 semimosse; lo devono dire sia le linee di `P` sia, dove c'è, l'analisi della posizione che segue la mossa): si passa al successivo della stessa identità, altrimenti alla migliore; salvo «Gambit» nel nome della chiave o della posizione ottenuta (V2-018).
4. **Migliore del motore** (prima linea della MultiPV). Parità impossibile: le linee sono già ordinate.

La tolleranza dell'utente cambia quali mosse può scegliere con "Cambia mossa"; la mossa predefinita resta la migliore salvo le regole 2-3. Se la nuova mossa porta fuori dai dati disponibili, la linea finisce con "dati non disponibili".

#### 3.6.4 Repertori proposti per livello
**Chiavi candidate.** Per ogni colore e livello: le famiglie (`Caro-Kann Defense`) e le varianti di primo livello (testo prima della prima virgola, `London System`) di `chess-openings` la cui linea più corta finisce con una mossa del mio colore; per il Nero si aggiungono i nomi della sola risposta alla prima mossa (`King's Pawn Game` per 1.e4 e5). Per il Nero si raggruppano per prima mossa del Bianco giocata in almeno il 10% delle partite della fascia (di solito 1.e4 e 1.d4: da verificare sui dati); le altre prime mosse si coprono con la regola 3.6.3 senza chiave.
- **Filtro dei nomi:** un nome resta se la sua famiglia nasce da una mossa del mio colore, o se la linea non contiene scelte dell'avversario oltre alla prima mossa del gruppo.
- **Identità:** le mie prime `IDENTITY_MY_MOVES` mosse della linea (Nero 1, Bianco 3), in qualunque ordine. Per identità si usa la chiave più popolare (parità: linea più corta, poi nome). Si costruisce l'albero solo per le 12 identità più popolari per (colore, livello, prima mossa).
- **Riserve:** se l'albero della chiave è non idoneo si prova la successiva della stessa identità, al massimo `IDENTITY_MAX_KEYS` (3) in tutto; se è incompleto si aspettano i dati.

**Metriche** (calcolate sull'albero con i parametri di default del livello):

| Metrica | Definizione | Scala a 5 punti (DESIGN 4.9) |
|---|---|---|
| Solidità | valutazione per me nella posizione della chiave − valutazione per me della posizione iniziale (cp) | >= −10: 5 · −25: 4 · −50: 3 · −80: 2 · peggio: 1 |
| Popolarità alla fascia | prodotto delle frequenze delle **mie** mosse lungo la linea della chiave | >= 20%: 5 · 10%: 4 · 5%: 3 · 2%: 2 · meno: 1 |
| Carico di teoria | numero di posizioni in cui muovo io nell'albero (= schede da imparare); si mostra anche la copertura alla mossa 5 | <= 15: 5 · 20: 4 · 25: 3 · 40: 2 · oltre: 1 (tarate sugli alberi veri, circa 10-60 posizioni: V1-077) |
| Indice di sistema S | quota (pesata con `reach`) delle foglie in cui le mie prime 5 mosse, come insieme di (pezzo, casa d'arrivo), coincidono con l'insieme più frequente | — |
| Indice tattico T | somma dei `reach` delle mosse dell'avversario incluse come errore con vantaggio o tattica = probabilità di incontrare un errore punibile | — |

**Idoneità:** solidità >= −60 cp, popolarità >= 1%, almeno `minGamesPosition` partite nella posizione della chiave.
**Classificazione:** **Sistema** se S >= 0,6; **Classica e tattica** se S < 0,6 e T >= mediana di T tra le chiavi idonee dello stesso gruppo.
**Differenza minima:** prima della scelta, di due chiavi sulla stessa linea resta la più specifica. Due proposte non possono avere più di `PROPOSALS_MAX_SHARED_MOVES` (0,5) di mosse mie uguali (dalla seconda, pesate con `reach`, sul repertorio più piccolo). A parità di casella si preferisce una prima mossa non ancora proposta. V5 ricalcola le proposte dagli alberi e scarta le differenze.
**Scelta:** sistema = idoneo con S >= 0,6 e carico di teoria minimo (parità: popolarità maggiore, poi nome); classica e tattica = popolarità maggiore tra le classiche e tattiche (parità: solidità, poi nome). Se un tipo manca nei dati, si propone la seconda chiave idonea migliore e la scheda lo dice ("nessun sistema adatto trovato nei dati"). Risultato: almeno 2 proposte per colore e livello (per il Nero, per ciascuna prima mossa principale del Bianco).
**Pro e contro:** frasi generate dal confronto delle metriche tra le proposte, ciascuna con il suo fatto (es. "[N] posizioni da imparare" contro "[M]"). Il coach-writer può riscriverle con gli stessi fatti.
**Trappole** (DESIGN, livelli bassi): elenco derivato delle mosse incluse come "tattica" o "trappola", ordinate per `reach`.

#### 3.6.5 File degli alberi (`public/data/rep/<livello>.json.gz`)
```ts
interface RepertoireTree {
  id: string; color: 'w' | 'b'; level: Level; key?: string; firstMove?: string;
  params: Record<string, number>;            // copia dei parametri usati
  nodes: {
    key: string; ply: number; reach: number; parent?: number; via?: string;
    main?: true;                               // nodo sulla linea principale (3.6.2, punto 4)
    my?: { uci: string; rule: 'punizione' | 'scelta' | 'identita' | 'migliore' };
    opp?: { uci: string; freq: number; games: number; cls: 'solida' | 'errore-utile';
            why?: ('vantaggio' | 'tattica' | 'trappola')[];
            ext?: true }[];                    // entrata solo per l'estensione della linea principale
    excluded?: { uci: string; freq: number; reason: 'rara' | 'campione-piccolo' | 'non-utile' }[];
    leaf?: 'copertura' | 'profondita' | 'dati-insufficienti' | 'analisi-non-disponibile';
  }[];
  metrics: { solidityCp: number; popularity: number; theoryLoad: number; coverage5: number; S: number; T: number };
}
interface Proposal { id: string; treeId: string; category: 'sistema' | 'classica-tattica' | 'altra'; // 'altra' solo con fallback.keyClass 'altra'
  pros: Explanation[]; cons: Explanation[]; planId?: string;
  fallback?: { message: string; keyClass: 'sistema' | 'classica-tattica' | 'altra' } } // solo per i ripieghi (V1-077)
```
L'app ricalcola un albero con lo stesso codice (`core/repertoire`) solo quando l'utente cambia una mossa, la tolleranza o la profondità massima (Avanzate); altrimenti usa quello salvato. Gli alberi pubblicati usano i valori predefiniti (`toleranceCp` 30, `maxMoves` 20).

### 3.7 Scheda "Obiettivo e piani" (`public/data/piani.json.gz`)
**Insieme di riferimento:** partite dei Maestri dall'explorer (`/masters`, con il token; solo conteggi aggregati, mai testi o PGN di partite), decisione dell'utente. Nessun ripiego automatico su altre partite: se nella posizione della chiave i Maestri hanno meno di `minGamesPosition` partite, la scheda mostra "Scheda non ancora disponibile per questa apertura". Si calcola per le 149 famiglie e per le chiavi candidate degli alberi (3.6.4); per le altre varianti, stesso messaggio (estendibile in una versione successiva con altre richieste). Dalla posizione della chiave si calcolano, con i soli conteggi:
- **linea più giocata**: si segue la mossa più frequente finché ha almeno il 25% e 50 partite, per al massimo 12 semimosse;
- **spinte di pedone**: mosse di pedone che catturano o attaccano un pedone nemico, nell'albero delle continuazioni con `reach` >= 5% entro 12 semimosse, con la loro frequenza pesata;
- **arrocco**: quota pesata delle posizioni a 12 semimosse con re in g1/c1 (g8/c8) e diritto d'arrocco perso, per lato; `castlingReach` (0-1) è il `reach` totale di quelle posizioni ed è presente se e solo se `castling` non è `null`;
- **struttura** alla fine della linea più giocata: pedoni centrali, colonne aperte e semiaperte, pedoni isolati, doppiati, passati (calcolati sulla FEN);
- **case dei pezzi leggeri**: case di arrivo più frequenti di cavalli e alfieri nello stesso albero, separate per colore (`color`): i due colori non si sommano mai;
- **valutazione** della posizione della chiave e della fine della linea (se manca, `data:piani --calcola` la calcola con Stockfish in locale e la salva nel checkpoint).

Testo: modello di frase automatico con questi fatti; per le proposte, versione del coach-writer con gli stessi fatti. Senza dati sufficienti: "Scheda non ancora disponibile per questa apertura" (DESIGN 3.4).

### 3.8 Spiegazioni

```ts
interface Explanation {
  pos: string;                       // P = posizione prima della mossa spiegata
  move?: string;                     // mossa spiegata (assente per piani e pro/contro)
  type: 'mossa' | 'errore-avversario' | 'confutazione' | 'piano' | 'pro' | 'contro' | 'puzzle' | 'fuori-repertorio';
  author: 'auto' | 'coach';
  you?: 'w' | 'b';                   // colore del «tu»: in tutte e sole le spiegazioni pubblicate coach legate a una mossa (dal file d'origine)
  base: string;                      // coach 2-4 frasi (automatiche 1-4), con markup
  deep: string;                      // coach 4-8 frasi (automatiche 2-8), con markup
  facts: Fact[];                     // ogni affermazione verificabile
  src: string[];                     // fonti dei dati collegati (+ team-text per il coach)
  template?: string;                 // per 'auto': identificativo e versione del modello di frase
}
```
**Markup nel testo** (unico per pipeline, coach e app):
- `[[l:P:<uci> <uci> ...]]` linea di mosse giocata da `P` (o `Q` = posizione dopo la mossa spiegata, o una chiave EPD): l'app la converte in SAN con chess.js e la mostra come chip nella notazione scelta (simboli o lettere, 3.1) che anima la linea sulla scacchiera (DESIGN 4.7). Nel testo salvato non c'è mai SAN né simboli: solo UCI;
- `[[f:3]]` riferimento al fatto numero 3: non si vede, serve al validatore.

**Fatti** (`Fact`), ciascuno ricalcolabile dai dati collegati:

| Tipo | Parametri | Come si verifica |
|---|---|---|
| `valutazione` | pos, lato, livello della scala | `eval` della posizione e scala a parole (3.1) |
| `migliore` | pos, uci | prima linea di `eval` |
| `perdita` | pos, uci, minimo in cp | MultiPV di `pos` o `eval` della posizione figlia |
| `materiale` | base, linea, lato, punti | la linea è l'inizio di una linea del motore; materiale con chess.js |
| `matto` | base, lato, in N | `mate` nell'`eval` |
| `minaccia` | pos, uci, effetto (materiale/matto) | `threat` della posizione |
| `frequenza` | pos, livello, uci, percentuale | `stats` (tolleranza 0,5 punti) |
| `risultati` | pos, livello, percentuali | `stats` |
| `statico` | pos, tipo (attacca, indifeso, non-ripreso, centro, sviluppo, arrocco), parametri | chess.js sulla posizione. `indifeso` = nessun pezzo del proprietario batte la casa e c'è una presa legale senza ricattura; `non-ripreso` = la casa ha difensori ma la presa indicata non si può riprendere (la presa en passant non conta per nessuno dei due) |
| `effetto` | pos, uci, tipo (`core/explain/effetti.ts`), parametri | ciò che la mossa cambia, ricalcolato con chess.js; in `validate` anche con regole riscritte a parte (`effetti-indipendente.ts`) |
| `principio` | pos, id del principio, esito | funzione di controllo del principio (3.9) |
| `nome` | pos, id apertura | indice delle aperture |
| `tema` | id puzzle, tema | colonna `Themes` dell'archivio |

**«Senza difensori» e «non si può riprendere»** sono due affermazioni diverse, con fatti diversi (`statico` `indifeso`/`non-ripreso`, `effetto` `attacca` con `difensori: nessuno`/`non-ripresa`); «nessun pezzo protegge» e «indifeso» richiedono il primo. Il motivo («la presa darebbe scacco», «c'è solo il re») si scrive solo se la scacchiera lo dimostra. `effetti-indipendente.ts` ricontrolla entrambi.
**Testo tra «», prese, quantità e percentuali** (`core/explain/regole-testo.ts`): tra «» si ignora solo il nome esatto di un fatto della frase; una presa e «un/una + pezzo» vogliono un fatto che li confermi; in una frase con una presa ogni pezzo nominato sta in un fatto; una percentuale viene da un fatto `frequenza` (o `metrica`). La lista dei verbi di presa è chiusa: protegge i testi automatici e gli errori comuni, non ogni possibile giro di parole.

**Regola dei giudizi.** Il file `data/manual/lessico-giudizi.json` elenca le radici delle parole di giudizio (vince, guadagna, perde, matto, minaccia, vantaggio, decisivo, errore, svista, trappola, pari, migliore, peggiore, ...). Ogni frase che contiene una di queste radici deve contenere almeno un `[[f:n]]` a un fatto vero. Ogni mossa citata deve stare dentro un `[[l:...]]` legale.

**Spiegazioni automatiche** (`core/explain/templates`): modelli di frase in italiano con condizioni sui fatti; tra varianti equivalenti si sceglie con l'hash di `pos+move` (deterministico, evita testi tutti uguali). Base: fino a 3 frasi, di cui al massimo due di «perché» (effetti della mossa, in ordine di importanza) e la valutazione a parole; nel testo il perché viene prima. Per l'errore dell'avversario prima ciò che concede, poi la valutazione. Approfondita: alternative con valutazione, linea concreta, errori frequenti dell'avversario e come punirli.
**Spiegazioni del coach-writer:** file `data/manual/spiegazioni/<chiave>.json` con lo stesso formato. Il coach lavora su una **scheda dei fatti** generata dallo script `data:schede` (valutazioni, linee, statistiche, fatti statici per ogni mossa da spiegare). Nel bundle una spiegazione del coach sostituisce quella automatica per la stessa mossa; tra più testi per la stessa posizione e mossa vince quello scritto per il colore che muove in `pos`, poi il primo file in ordine alfabetico.
**Base / approfondita:** l'utente sceglie; il default dipende dal livello (3.3).

### 3.9 Principi dell'apertura (`data/manual/principi.json`)
```ts
interface Principle { id: string; text: string; status: 'bozza' | 'approvato'; check: string; params?: Record<string, number>; }
```
Controlli calcolabili proposti (funzioni in `core/chess/principles.ts`; **l'elenco e i testi li approva l'utente**):

| `check` | Definizione |
|---|---|
| `sviluppo` | pezzi leggeri non più sulle case iniziali, per lato (0-4) |
| `centro` | pedoni su d4/e4/d5/e5 e numero di attacchi su quelle case, per lato |
| `sicurezzaRe` | re sulla casa iniziale, diritti d'arrocco rimasti, re in g/c con torre accanto |
| `stessoPezzo` | (serve la storia delle mosse) pezzo mosso due volte prima di aver sviluppato almeno 2 pezzi leggeri |
| `donnaPresto` | (storia) donna mossa prima di 2 pezzi leggeri sviluppati |
| `pezziIndifesi` | pezzi attaccati e non difesi (chess.js `attackers`) |
| `torriCollegate` | torri sulla prima traversa senza pezzi in mezzo |

### 3.10 Confutazione in allenamento
1. **Precalcolata con Stockfish completo** (pipeline, gruppo C4 di 4.4; **DA RIVEDERE**, proposta del director): in ogni posizione `P` in cui muovo io negli alberi pubblicati (tutti i livelli), per **ogni** mossa `w` diversa dalla mia giocata dalla fascia con `wrongMoveMinFreq` (>= 1% delle partite di `P` e >= 10 partite), **senza massimo per posizione**, si analizza `P+w` (4.5: archivio delle valutazioni, poi Stockfish completo in Node). Se la perdita di `w` supera `minToleranceCp` (10), la confutazione è la prima linea di `eval(P+w)`: così vale per qualunque tolleranza scelta in Avanzate.
   - **Dove si salva:** nei secchi `conf/<hh>.json.gz` (3.15), raggruppati per `P`, separati da `pos/` per non appesantire Esplora:
     ```ts
     interface RefutationSet { key: string;                        // P, posizione in cui muovo io
       byMove: Record<string, Evaluation>; }                       // w (UCI) → eval(P+w), MultiPV 1, linea <= 12 semimosse
     ```
     Se `P+w` è già in `pos/` con una valutazione, la copia in `conf/` è accettata (piccola duplicazione, nessun riferimento incrociato).
   - **Spiegazione:** la spiegazione `confutazione` **non** si salva come testo. L'app la genera con i modelli di frase di `core/explain` dai fatti ricalcolabili dai dati salvati (`perdita` da `eval(P)` ed `eval(P+w)`, `materiale` lungo la linea, `matto`, `valutazione`, `statico`); il validatore rigenera ogni spiegazione con lo stesso codice e ne verifica i fatti (V6), quindi è contenuto verificato come le altre. Motivo: le confutazioni sono decine di migliaia e il testo salvato supererebbe il budget dei dati (sezione 5).
   - **Ordine di calcolo:** per peso decrescente `max_livelli reach(P)·f(P,w)`, a parità per chiave: se il calcolo si interrompe, gli errori più probabili sono già coperti.
   - **Riepilogo** `reports/data/confutazioni.json`: per livello, numero di confutazioni, quota per fonte (archivio, Stockfish), tempi e **quota delle partite della fascia coperte** = Σ_P Σ_{w con confutazione} partite(P,w) / Σ_P (partite(P) − partite(P, mia mossa)), cioè: quando la fascia non gioca la mia mossa, quante volte la confutazione è già pronta.
2. **Calcolata nel browser** per tutte le altre mosse: Worker con Stockfish lite, oppure con il motore completo se "Analisi più forte" è attiva e pronta (3.10.5); `go movetime 2000` con profondità massima 18, `Hash 16`; tempo limite complessivo 5 s (avvio compreso per la lite; per il motore completo dalla richiesta, perché si avvia prima). Profondità < 10 o tempo scaduto → "Analisi non disponibile", e si mostra comunque la mossa giusta con la sua spiegazione precalcolata.
3. **Regole della spiegazione dal vivo:** stesso codice dei modelli di frase, ma solo fatti `materiale` (lungo la linea dal vivo, <= 8 semimosse), `matto`, `valutazione` della sola analisi dal vivo e `statico`. Il controllo dei fatti gira nel browser con lo stesso codice del validatore: una frase con un fatto non confermato viene tolta; se non resta nulla, si mostra solo la linea con "Spiegazione non disponibile". Nessun confronto numerico tra analisi diverse. Niente viene salvato come contenuto verificato.
4. Se la mossa dell'utente è tra i candidati entro tolleranza ma non è quella del repertorio: nessuna confutazione; messaggio "Buona mossa, ma nel tuo repertorio giochi [[l:P:<uci>]]" e voto `Again`.

#### 3.10.5 Motore completo nel browser ("Analisi più forte", facoltativo) — **DA RIVEDERE**
La versione leggera resta la base. Il motore completo a un thread (`stockfish-19-single`) si costruisce come download facoltativo **solo dopo** la prova di fattibilità e il confronto tra motori (4.7).

**Prova di fattibilità** (Chromium di Playwright, `vite preview` senza COOP/COEP, CPU rallentata 4 volte con CDP `Emulation.setCPUThrottlingRate` sulla pagina e sul target del worker):
1. **Avvio senza COOP/COEP:** `crossOriginIsolated` è falso e il motore risponde `uciok`, `readyok` e `bestmove`.
2. **Memoria:** aumento della memoria residente dei processi di Chromium (letta da `/proc`) dopo `readyok` e dopo una ricerca di 2 s con `Hash 16`, confrontato con la lite.
3. **Velocità:** nodi al secondo (`info ... nps`) con `go movetime 2000`, lite e completo. Se il rallentamento non si applica al worker (IPOTESI da verificare: la misura senza rallentamento sarebbe uguale), si divide per 4 la misura senza rallentamento e lo si scrive nel rapporto.
4. **Tempo di avvio:** dalla creazione del worker a `readyok`, con CPU rallentata.

Esito in `reports/data/fattibilita-motore.json` e voce in `docs/DECISIONS.md`. **Si prosegue** se: il motore si avvia; l'avvio con CPU rallentata dura al massimo 15 s; la memoria aggiunta è al massimo 400 MB; e nel confronto 4.7 il motore completo, con il tempo del browser, trova la stessa mossa del riferimento almeno 5 punti percentuali più spesso della lite. Altrimenti resta la sola lite e il director lo dice all'utente. (Soglie STIMA, DA RIVEDERE con i numeri della prova.)

**File** (preparati da `scripts/copy-engine.mjs`, non committati, esclusi dalla precache con `globIgnores: ['engine/full/**']`):
- `engine/full/stockfish-19-single.js` (28.260 byte);
- `engine/full/wasm-0.gz` … `wasm-4.gz`: il wasm (99.169.054 byte) diviso in 5 pezzi da 20.000.000 byte (l'ultimo 19.169.054), ciascuno compresso con gzip livello 9 senza data (ripetibile). Totale da scaricare **78.779.396 byte, circa 79 MB** [MISURATO: pezzi compressi con lo zlib di Node, da 15,1 a 16,5 MB ciascuno];
- `engine/full/manifest.json`: versione del motore e, per ogni pezzo, byte compressi, byte originali e SHA-256 dei byte originali.

Motivo dei pezzi: ripresa dopo un'interruzione senza ricominciare da capo, avanzamento "[x] di [y] MB" (DESIGN 3.11), nessun file vicino ai limiti per file di GitHub (RESEARCH 7).

**Download** (modulo `engine`, solo su richiesta, DESIGN P9):
1. Si propone solo se `navigator.deviceMemory` è assente o almeno 4 (GB); altrimenti "Non disponibile su questo dispositivo" (soglia DA RIVEDERE dopo la prova).
2. Prima di iniziare `navigator.storage.estimate()` deve indicare almeno 250 MB liberi (pezzi e file finale insieme per un momento), altrimenti messaggio di spazio insufficiente.
3. Per ogni pezzo mancante: `fetch` → `DecompressionStream('gzip')` (se i primi byte sono `1f 8b`) → controllo SHA-256 → salvataggio nella Cache Storage `motore-completo-19.0.2`. "Annulla" interrompe il pezzo in corso (`AbortController`); "Riprendi" scarica solo i pezzi mancanti.
4. Con tutti i pezzi: un `Blob` dei 5 pezzi in ordine viene salvato con `cache.put` all'URL di `engine/full/stockfish-19-single.wasm` con `Content-Type: application/wasm`; poi i pezzi si cancellano. Spazio finale circa 99 MB. "Rimuovi dal dispositivo" cancella la cache.
5. Lo stato (`assente`, `in-corso` con i pezzi già presenti, `pronto`, `non-disponibile`) e l'interruttore "Analisi più forte attiva" stanno in `meta`: sono dati del dispositivo e non vanno nel backup.

**Uso:** il service worker risponde a `engine/full/*` solo dalla cache `motore-completo-*`, quindi funziona offline. Con l'analisi più forte attiva, il worker del motore completo si avvia all'apertura di Allenamento, l'unica schermata che analizza dal vivo (l'avvio è lento; «Posizione» mostra solo i dati salvati e non avvia il motore), e la lite non si carica (un solo motore in memoria). Stessi limiti della lite (punto 2). Se l'avvio fallisce 2 volte di seguito (per esempio memoria insufficiente), lo stato diventa `non-disponibile` e si torna alla lite. Quale motore ha prodotto un'analisi dal vivo resta solo nei dati interni, mai nell'interfaccia.

### 3.11 Puzzle (`public/data/puzzles/`)
Fonte: `lichess_db_puzzle.csv.zst` (CC0). La FEN è **prima** della mossa dell'avversario: la posizione mostrata è quella dopo `Moves[0]`; la soluzione parte da `Moves[1]` [FATTO, RESEARCH 2.C].
```ts
interface Puzzle { id: string; fen: string; moves: string[]; rating: number; rd: number;
  popularity: number; plays: number; themes: string[]; openingTags: string[];
  families: string[];        // famiglie di chess-openings collegate (vuoto se nessuna)
  rowHash: string;           // SHA-1 della riga originale (controllo profondo)
  src: string; }
```
- **Filtro di qualità** (lettura in streaming, nessun salvataggio dell'archivio intero): `RatingDeviation <= 90`, `Popularity >= 80`, `NbPlays >= 300` (parametri).
- **Collegamento alle aperture:** `OpeningTags` (solo puzzle iniziati prima della mossa 20) normalizzati e confrontati con i nomi di `chess-openings` (caratteri non alfanumerici → `_`). La pipeline misura e riporta la quota di tag riconosciuti.
- **Selezione:** per ogni famiglia e per ogni fascia di rating larga 100 punti (400-2900), i 10 migliori per Popularity, poi NbPlays, poi id. Per il corso, stessa regola per i temi `hangingPiece, fork, pin, skewer, discoveredAttack, mateIn1, mateIn2, trappedPiece` (400-2000).
- **Difficoltà** rispetto al centro `c` del livello (3.3): Facile `[c−450, c−150)`, Medio `[c−150, c+150)`, Difficile `[c+150, c+450)`, minimo 400. Ai livelli 1-2 il filtro predefinito mette prima `hangingPiece`.
- **Spiegazione della soluzione:** modello automatico con fatti `tema`, `materiale` (lungo la soluzione) e `matto` (chess.js); mosse in `[[l:...]]`.
- File: `puzzles/index.json.gz` (famiglie e conteggi per difficoltà), `puzzles/f-<famiglia>.json.gz`, `puzzles/t-<tema>.json.gz`.

### 3.12 Corso (`data/manual/corso/*.json` → `public/data/corso.json.gz`)
```ts
interface Lesson { id: string; module: 'basi' | 'tattica' | 'principi'; order: number; title: string;
  status: 'bozza' | 'approvato'; steps: Step[]; }
type Step =
  | { type: 'concetto'; text: string; mostra?: string }      // "prima" o una mossa (UCI) di expect dell'esempio precedente
  | { type: 'esempio'; fen: string; prompt: string; expect: string[];
      check: 'mosse-legali' | 'scacco' | 'matto' | 'stallo' | 'materiale'; src: string }
  | { type: 'esercizi'; theme: string; count: number };       // puzzle del tema, difficoltà del livello
```
- I testi nascono in `docs/CORSO_DA_APPROVARE.md` (coach-writer). Nel bundle entrano solo le lezioni `approvato`; con `VITE_CORSO_BOZZE=1` (sviluppo e test) l'app legge invece tutte le lezioni, bozze comprese, direttamente da `data/manual/corso/` (in `public/data` le bozze non si scrivono mai). Una build con `VITE_CORSO_BOZZE=1` o `VITE_DEV_PAGES=1` non può uscire in `dist/` (errore di `vite.config.ts`): i test e2e costruiscono in `dist-e2e/` (`dist-e2e-<porta>/` con `PORTA_E2E`).
- **Scacchiera di un concetto:** segue l'esempio precedente. `mostra: "prima"` = posizione dell'esempio; `mostra: "<uci>"` = posizione dopo quella mossa, che deve essere in `expect` (V9); assente = dopo la mossa giocata, o la prima di `expect`. Va usato quando il testo è vero solo su quella posizione. Se la scacchiera non mostra la mossa giocata dall'utente, una frase breve lo dice.
- **Esempi:** modulo Basi, posizioni costruite dal team solo per mostrare regole verificabili con chess.js (mosse legali di un pezzo, scacco, matto, stallo); moduli Tattica e Principi, posizioni dei puzzle (sezione 3.11) o dei dati delle aperture. Ogni esempio passa dal validatore.

### 3.13 Dati dell'utente (IndexedDB, database `scacchi-aperture`, versione schema 1)

| Archivio | Chiave | Contenuto |
|---|---|---|
| `meta` | `id` | `deviceId`, `schemaVersion`, `lastBackupAt`, `persist` (concessa/no), contatore sessioni; motore completo: `engineFull` (`assente` / `in-corso` / `pronto` / `non-disponibile`, pezzi presenti, versione) e `strongAnalysis` (interruttore). Dati del dispositivo: `meta` non va nel backup |
| `profile` | `'profile'` | livello, colore preferito, `notation` (`simboli` predefinito / `lettere`), tema, stile della scacchiera, spiegazione predefinita, suoni e volume, movimento ridotto, piano di studio (`dailyNew`, `dailyReviews`), avanzate (`toleranceCp`, `maxMoves`). Valori assenti = predefiniti di `params.ts`; "Ripristina i valori predefiniti" cancella solo le avanzate |
| `repertoires` | `id` (UUID) | colore, livello, proposta di partenza, `choices: {key, uci}[]`, `dataVersion` usata |
| `cards` | `${color}:${key}` | mossa attesa (`uci`), stato ts-fsrs (`due, stability, difficulty, elapsed_days, scheduled_days, reps, lapses, state, last_review`), `suspended` |
| `reviews` | `id` (UUID) | registro dei ripassi, solo aggiunte: `cardId, ts, rating, answerUci, correct, hintUsed, ms`, campi del log ts-fsrs, `deviceId` |
| `puzzleAttempts` | `id` | `puzzleId, ts, solved, firstTry, ms` |
| `courseProgress` | `lessonId` | stato, data di completamento, passo raggiunto (`step`) ed esercizi fatti (`done`), facoltativi |
| `treeCache` | `repertoireId` | albero calcolato (ricalcolabile, non va nel backup) |

Ogni record (tranne `reviews` e `treeCache`) ha `createdAt`, `updatedAt` e `deleted` (cancellazione logica): servono a una futura sincronizzazione (unione per record con "vince l'ultimo `updatedAt`", registro dei ripassi unito per `id`).

**Ripetizione dilazionata** (`core/srs`): una scheda = una posizione del mio repertorio con la mia mossa. Voti: giusta al primo tentativo senza suggerimento → `Good`; giusta dopo suggerimento o secondo tentativo → `Hard`; sbagliata → `Again` (la scheda torna nella stessa sessione dopo 3 altre posizioni). `desiredRetention` 0,9, intervallo massimo 365 giorni, `enableFuzz` falso (test deterministici). Se una nuova versione dei dati cambia la mossa attesa, la scheda riparte da nuova; se la posizione esce dal repertorio, la scheda viene sospesa.

**Piano di oggi** (`core/srs`, DESIGN 3.2 e P4). È una **proposta**, non un obbligo né un limite:
- **Ripassi proposti:** schede scadute entro la mezzanotte locale, in ordine di scadenza e poi `reach` più alto, al massimo `dailyReviews` (100). Se ce ne sono di più, gli altri restano in coda senza etichette di ritardo.
- **Posizioni nuove proposte:** `dailyNew` (10) meno le posizioni nuove già iniziate oggi (anche fuori dal piano, per esempio da "Impara nuove linee" in Repertorio), in ordine di `reach` più alto lungo le linee del repertorio. Il conteggio riparte a mezzanotte locale.
- **Stima dei minuti:** numero di schede × tempo per scheda. Tempo per scheda = mediana personale degli ultimi 30 giorni (campo `ms` di `reviews`) se ci sono almeno 20 ripassi di quel tipo, altrimenti 20 s per un ripasso e 45 s per una posizione nuova [IPOTESI, DA RIVEDERE]. Arrotondata per eccesso al minuto.
- **Libertà dell'utente:** può togliere i ripassi o le nuove dal piano, fermarsi in qualsiasi momento ("Fermati qui": le risposte date sono già salvate una per una, il resto resta in coda) o continuare con **"Ancora 5 minuti"**, che aggiunge schede fino a `extraMinutes` di tempo stimato, prima i ripassi scaduti rimasti fuori dal tetto, poi le posizioni nuove, anche oltre i limiti di oggi; si può ripetere. Nessun dato registra "piano non completato".

**Statistiche:** linea imparata = tutte le schede del percorso in stato `review` e con l'ultima risposta diversa da `Again`; "da ripassare" = schede scadute; errori frequenti = schede con più `Again` negli ultimi 30 giorni.
**Archiviazione persistente:** `navigator.storage.persist()` dopo l'installazione (`appinstalled`) o dalla terza sessione, e dal pulsante "Richiedi"; si mostra lo stato reale. Promemoria del backup: avviso in Oggi se sono passati 7 giorni da `lastBackupAt` e c'è almeno un ripasso.

### 3.14 Backup
File `scacchi-aperture-backup-AAAA-MM-GG.json`:
```json
{
  "format": "scacchi-aperture-backup",
  "formatVersion": 1,
  "exportedAt": "2026-12-17T10:00:00Z",
  "app": { "version": "1.0.0", "dataVersion": "<versione dati>" },
  "deviceId": "<uuid>",
  "stores": { "profile": [], "repertoires": [], "cards": [], "reviews": [], "puzzleAttempts": [], "courseProgress": [] },
  "sha256": "<hash del JSON canonico dell'intero backup, campo sha256 escluso>"
}
```
(Allineato il 2026-12-18 dopo la revisione di V1-031: l'hash copre anche `exportedAt`, `app` e `deviceId`; file oltre 50 MB rifiutati con "troppo grande". Vedi `docs/DECISIONS.md`.)

**Importazione:** 1) JSON leggibile; 2) `format` giusto e `formatVersion` <= quella supportata (versioni vecchie: migrazioni in ordine; più nuove: rifiuto con messaggio chiaro); 3) `sha256` corrisponde; 4) ogni record rispetta lo schema (date valide, chiavi EPD valide, UUID, voti 1-4); 5) anteprima di cosa verrà sostituito; 6) scrittura in **una sola transazione** IndexedDB: se qualcosa fallisce, i dati esistenti restano intatti. Un file rovinato non modifica mai nulla.

### 3.15 File finali e caricamento

| File | Contenuto | Caricato |
|---|---|---|
| `public/data/manifest.json` | `formatVersion`, `dataVersion`, parametri usati, elenco dei file con byte e SHA-256 | all'avvio (piccolo) |
| `sources.json` | registro delle fonti | dal validatore e dai crediti |
| `openings.json.gz` | indice delle aperture | entrando in Esplora o Repertorio |
| `pos/00.json.gz` … `pos/ff.json.gz` | record delle posizioni, 256 secchi scelti con i primi 2 caratteri esadecimali di FNV-1a a 32 bit della chiave | quando serve la posizione (nessun indice da scaricare) |
| `conf/00.json.gz` … `conf/ff.json.gz` | confutazioni precalcolate (`RefutationSet`, 3.10), stessi 256 secchi calcolati sulla chiave di `P` | in Allenamento, all'arrivo in una mia posizione (si chiede il secchio di `P` in anticipo) |
| `rep/<livello>.json.gz` | alberi e proposte del livello | aprendo Repertorio |
| `piani.json.gz`, `corso.json.gz`, `puzzles/*` | vedi sopra | quando servono |

- I file sono **pre-compressi gzip** nella pipeline (intestazione senza data, quindi ripetibili). L'app li legge con `fetch` + `DecompressionStream('gzip')`, ma solo se i primi due byte sono `1f 8b` (se un server li avesse già decompressi, li legge direttamente).
- **Offline:** il service worker mette in precache app, motore leggero e tutti i file di `public/data` (con revisioni dal manifest) dopo l'evento `load`, quando il browser è libero. Il motore completo (`engine/full/`) non è mai in precache: lo scarica solo chi lo chiede (3.10.5). Le schermate caricano solo i file che servono. Se l'utente va offline prima che il download sia finito, i contenuti mancanti mostrano "Dati non ancora scaricati" (IPOTESI di caso raro).

---

## 4. Pipeline dei dati (`scripts/`, solo durante lo sviluppo)

### 4.1 Regole comuni (`scripts/lib`)
- **Rete:** solo `lichess.org`, `explorer.lichess.ovh`, `database.lichess.org`, GitHub, npm. Un client HTTP con **una richiesta alla volta per host** (coda), pausa minima di 1 s tra richieste alle API di Lichess, timeout 30 s; su **429 attesa di 60 s**, poi raddoppio fino a 10 minuti, al massimo 5 tentativi; su 5xx ed errori di rete, stessi tentativi. User-Agent generico, senza dati personali né nome del progetto.
- **Cache** in `.cache/http/<host>/<sha1(url)>.json` con stato, data e intestazioni utili (mai `Authorization`). Le risposte 200 e 404 (404 = "non disponibile" per il cloud eval) si salvano e non si richiedono più. Opzione `--solo-cache` per lavorare senza rete.
- **Token** (obbligatorio per l'explorer, decisione dell'utente): `LICHESS_TOKEN` dalla variabile d'ambiente oppure, se manca, dal file `.env` nella radice del progetto (`process.loadEnvFile`, Node >= 20.12; `.env` è in `.gitignore`). Il modo di fornirlo all'ambiente è ancora in definizione con l'utente: lo script non dipende da quale. Letto solo dal client HTTP per l'host dell'explorer (`/lichess` e `/masters`); mai scritto su disco, nei log o nei metadati. **Se manca**, `data:frequenze` e `data:piani` si fermano subito, senza alcuna richiesta e senza passare al piano B, con il messaggio: «Manca LICHESS_TOKEN: senza il token l'Opening Explorer risponde 401. Aggiungilo all'ambiente (o al file .env) e rilancia: lo script riparte dalla cache.» Su 401 durante l'esecuzione (token scaduto o revocato): stesso arresto, con la cache conservata. Il validatore cerca in `public/` e `data/` stringhe del tipo `lip_` e `Bearer` e fallisce se le trova.
- **Archivi grandi:** letti in streaming (`fetch` → `zlib.createZstdDecompress` → righe), filtrati al volo; si salvano solo gli estratti in `.cache/` (non committati).
- **Ripetibilità:** ordinamenti stabili, nessun numero casuale, Stockfish con `Threads 1`, `Hash 64`, `ucinewgame` prima di ogni posizione e `go nodes`. Ogni passo scrive un riepilogo in `reports/data/<passo>.json` (conteggi, fonti, tempi, scarti).

### 4.2 Passi

| Script (`npm run ...`) | Legge | Produce (in `.cache/` salvo dove indicato) |
|---|---|---|
| `data:aperture` | `chess-openings` a commit fissato, `data/manual/nomi-it.tsv` | indice aperture con chiavi EPD e UCI calcolate con chess.js |
| `data:frequenze` | `FrequencySource` (4.3, explorer con token) | indice delle frequenze per posizione e livello |
| `data:grafo` | aperture + frequenze | insieme delle posizioni da analizzare (4.4), confutazioni C4 comprese |
| `data:valutazioni` | `EvalSource` (4.5) | `eval` e `threat` per ogni posizione dell'insieme; confutazioni C4 con riepilogo `reports/data/confutazioni.json` |
| `data:confronto-motori` | 500 posizioni di C4 + Stockfish lite e completo | `reports/data/confronto-motori.json` (4.7) |
| `data:repertori` | frequenze + valutazioni | alberi delle chiavi candidate, metriche, proposte |
| `data:piani` | insieme di riferimento (3.7) | fatti e testi "obiettivo e piani" |
| `data:spiegazioni` | tutto sopra + `data/manual/spiegazioni` | spiegazioni automatiche e del coach |
| `data:schede` | tutto sopra | schede dei fatti per il coach-writer (`reports/schede/`) |
| `data:puzzle` | archivio puzzle (streaming) | puzzle selezionati |
| `data:bundle` | tutto sopra + `data/manual` | **`public/data/`** (committato) |
| `data:tutto` | — | esegue i passi in ordine; ogni passo riparte dalla cache |

### 4.3 Fonte delle frequenze (sostituibile)

```ts
interface FrequencySource {
  id: 'explorer' | 'archivio';
  stats(key: string, fen: string, level: Level): Promise<LevelStats | null>;
  source(level: Level): SourceRef;
}
```

**A. Opening Explorer con token — fonte scelta dall'utente (2026-12-17).** `GET https://explorer.lichess.ovh/lichess?variant=standard&fen=<FEN>&speeds=rapid,classical&ratings=<fasce del livello>&since=<AAAA-MM>&until=<AAAA-MM>&moves=20&topGames=0&recentGames=0` con `Authorization: Bearer $LICHESS_TOKEN` (4.1). `topGames=0` e `recentGames=0` evitano di ricevere partite. Per i piani: `/masters?fen=...&moves=20&topGames=0`, stesso token. Senza token risponde 401 [FATTO, RESEARCH 2.A]. Una richiesta per (posizione, livello): le fasce di un livello si chiedono insieme.
- **Ordine delle richieste:** prima il livello 2 (quello da cui parte l'utente), poi 3, 1, 4, 5; dentro un livello in ampiezza (prima i padri, poi i figli). Così il livello 2 è utilizzabile per primo, anche per il lotto ridotto ma reale (sezione 8).
- **Potatura per campione piccolo (solo C1):** a un livello, una posizione di C1 si chiede solo se nella risposta del padre allo stesso livello la mossa che la raggiunge ha almeno `minGamesMove` partite, oppure non è elencata ma la 20ª mossa elencata ne ha almeno tante. Altrimenti resta senza statistiche a quel livello ("dati insufficienti"). Limite noto e accettato: una posizione raggiunta soprattutto per trasposizione può restare senza dati anche se ne avrebbe (si mostra meno, mai dati falsi). Si disattiva con `--senza-potatura`.
- **Volume** [STIMA; C2 dal modello sintetico di 3.6.2 con circa 54 alberi per livello (12 chiavi per gruppo di prima mossa) e il 40-60% dei nodi già in C1 o C3; risparmio della potatura 15-35%: IPOTESI]:

  | Gruppo | Richieste |
  |---|---|
  | C1: 7.983 posizioni × 5 livelli, con la potatura | 26.000-34.000 |
  | C3: figli frequenti di C1, solo ai livelli dove superano le soglie | 5.000-10.000 |
  | C2: nodi degli alberi non già chiesti, comprese le mie posizioni (servono le frequenze delle mie mosse sbagliate per C4) | 25.000-45.000 |
  | `/masters` per i piani (149 famiglie + chiavi candidate, circa 40 posizioni ciascuna, con molte in comune) | 4.000-8.000 |
  | **Totale** | **60.000-100.000** |

  A una richiesta al secondo (pausa del client; il limite reale non è pubblicato: IPOTESI, misurato in V1-010 su 100 richieste) sono **17-28 ore**, più il tempo di risposta, ripartibili grazie alla cache. Rispetto alla revisione 1 (50.000-90.000): più nodi per le linee più lunghe e le richieste nelle mie posizioni per le confutazioni, in parte compensati dalla potatura. Il numero vero si conosce solo durante la costruzione degli alberi: il riepilogo lo aggiorna ogni 1.000 richieste con la stima del tempo rimanente.
- Licenza delle risposte dell'API: non dichiarata (IPOTESI di uso lecito dei conteggi, RESEARCH 2.A); si salvano solo conteggi.

**B. Archivi mensili di partite — solo ripiego documentato.** Non si costruisce e non si usa finché il director non l'ha detto all'utente (per esempio se l'explorer resta irraggiungibile o troppo lento, sezione 7): **nessun passaggio automatico**. Senza token non ci sarebbero nemmeno i dati dei Maestri: la scheda "Obiettivo e piani" mostrerebbe "Scheda non ancora disponibile". I dettagli restano qui perché il ripiego sia pronto da costruire. Fonte: `https://database.lichess.org/standard/lichess_db_standard_rated_<AAAA-MM>.pgn.zst` (CC0). L'explorer stesso è costruito da questi archivi [FATTO: "Input: ~2.4 TiB of monthly game dumps from https://database.lichess.org", [README](https://github.com/lichess-org/lila-openingexplorer)].
1. **Lettura in streaming** del mese più recente della finestra (nessun salvataggio del file). Per ogni partita si leggono `WhiteElo`, `BlackElo`, `TimeControl`, `Result`, `WhiteTitle`/`BlackTitle` e le prime 40 semimosse (profondità massima delle linee, 3.6.2). **Stessi filtri dell'explorer** [FATTO, [pgn_to_parquet](https://raw.githubusercontent.com/lichess-org/lila-openingexplorer/main/src/pgn_to_parquet/mod.rs)]: si scartano partite con meno di 2 semimosse, senza risultato, con un BOT, senza rating. **Cadenza** = `base + 40 × incremento` secondi: ultraBullet < 30, bullet < 180, blitz < 480, rapid < 1500, classical < 21600 [FATTO, [Speed.scala](https://raw.githubusercontent.com/lichess-org/scalachess/master/core/src/main/scala/Speed.scala), [Clock.scala](https://raw.githubusercontent.com/lichess-org/scalachess/master/core/src/main/scala/Clock.scala)]. **Livello** = fascia della media dei due rating (3.3). Ogni partita tenuta diventa una riga compatta (livello, risultato, mosse SAN) in un estratto `.cache/archivio/<mese>.txt.gz`.
2. **Fine della lettura**: quando ogni livello ha almeno **2 milioni** di partite, oppure a fine file; se un livello resta sotto, si legge il mese precedente (al massimo 3 mesi). Si registrano byte letti, partite lette e tenute per livello, ETag e Last-Modified.
3. **Conteggio esatto** sull'estratto, una semimossa alla volta: una sequenza di mosse si conta solo se la sequenza "madre" ha almeno 20 partite (in tutti i livelli insieme). Poi chess.js calcola la chiave EPD una volta per sequenza (non per partita: chess.js impiega circa 75 µs per mossa [MISURATO], troppo per rigiocare ogni partita) e le sequenze con la stessa chiave si sommano (trasposizioni).

Stime per il piano B:
- **Dimensione:** il file di novembre 2026 pesa **30.885.485.643 byte** (circa 31 GB; Last-Modified 2026-12-02) [MISURATO con una richiesta HEAD].
- **Partite per mese:** circa 90-100 milioni [STIMA: una partita PGN con orologi è circa 2,2 KB, compressa con zstd circa 7 volte, quindi 300-340 byte → 31 GB / 320 B]. Quota nelle cadenze scelte e per livello: IPOTESI, misurata al primo passaggio.
- **Tempo:** limitato dal download. A 25 MB/s un mese si legge in circa 21 minuti, a 10 MB/s in circa 52 minuti; decompressione e lettura in Node circa 25-40 minuti per mese, in parallelo al download [STIMA]. Con 1-3 mesi: **1-3 ore**. L'estratto occupa circa 1-1,5 GB per mese (cancellabile dopo il conteggio).
- **Qualità rispetto all'explorer:** un mese è circa 1/12 della finestra di 12 mesi. Con 2 milioni di partite per livello, una posizione al 0,25% di copertura ha circa 5.000 partite se le mie mosse sono popolari (500 se le mie mosse sono giocate dal 10% della fascia): l'errore sulle frequenze (95%) è circa ±1,4 punti con 5.000 partite e ±4,4 con 500, piccolo rispetto alle soglie (3-10%). Le linee molto rare hanno meno dati e finiscono prima ("dati insufficienti"). Differenze: l'explorer esclude anche i giocatori segnalati dai moderatori (lista non pubblica, non replicabile) e conta tutta la finestra; i numeri non coincidono con quelli visibili su Lichess.
- **Solo rapid e classical:** circa 2 milioni di partite per livello richiederanno probabilmente più mesi che con il blitz, soprattutto ai livelli 1 e 5 (IPOTESI, misurata al primo passaggio).
- **Cosa cambierebbe** (solo se l'utente approva il ripiego): la riga delle fonti in `CLAUDE.md` ("Opening Explorer di Lichess") andrebbe aggiornata a "frequenze per fascia di rating calcolate dagli archivi mensili di partite di database.lichess.org (CC0), con le stesse fasce e gli stessi filtri dell'explorer".

### 4.4 Insieme delle posizioni da analizzare (`data:grafo`)
Unione di: (C1) tutte le posizioni delle linee di `chess-openings` (7.983); (C2) i nodi degli alberi delle chiavi candidate di ogni livello, con i parametri predefiniti; (C3) le posizioni figlie di C1 raggiunte con mosse giocate almeno nel 10% delle partite di un livello e con almeno 50 partite (per fare un passo fuori dalle linee con nome in Esplora); (C4) le **confutazioni**: in ogni mia posizione degli alberi pubblicati, le posizioni dopo **ogni** mia mossa sbagliata giocata dalla fascia con `wrongMoveMinFreq` (>= 1% e >= 10 partite), senza massimo per posizione (3.10).

**Costruzione a ondate.** Gli alberi (C2) non si conoscono in anticipo: la mia mossa dipende dall'analisi e le mosse dell'avversario dalle frequenze. `data:grafo` costruisce quindi ogni albero in ampiezza con lo stesso codice di `core/repertoire`, chiedendo per ogni nodo nuovo le frequenze (4.3) e la valutazione (4.5: cache, archivio già letto, poi Stockfish). L'archivio delle valutazioni si legge per questo **due volte** in streaming: (1) all'inizio, per C1 e tutte le posizioni a una mossa legale da C1 (circa 280.000 chiavi [STIMA: 7.983 × circa 35 mosse legali], calcolate con chess.js senza bisogno dell'explorer: il passaggio parte subito, in parallelo alle richieste, e copre anche C3 e i primi nodi degli alberi fuori dalle linee con nome); (2) dopo gli alberi, per C4. I nodi degli alberi assenti dal primo passaggio si analizzano con Stockfish mentre l'explorer scarica (rete e CPU lavorano in parallelo).

**Dimensioni** [STIMA, modello sintetico di 3.6.2]: C1 7.983; C3 3.000-6.000; C2 15.000-25.000 posizioni distinte (dopo le sovrapposizioni tra alberi e livelli), di cui 8.000-15.000 assenti dal primo passaggio sull'archivio; **C4 40.000-100.000** (circa 20.000-25.000 mie posizioni distinte × 2-4 mosse sbagliate fuori tolleranza ciascuna). I conteggi veri, per gruppo e livello, vanno in `reports/data/grafo.json`.

**Tetto: 150.000 posizioni** (era 30.000: le confutazioni C4 senza massimo per posizione lo superavano da sole). Se superato, si riduce prima C3, poi C4 a partire dalle confutazioni con peso più basso (quegli errori restano all'analisi dal vivo e la quota coperta lo mostra), poi il numero di chiavi candidate. Ogni riduzione è nel riepilogo e il director la comunica all'utente.

### 4.5 Valutazioni (`EvalSource`, in ordine di priorità)
1. **Archivio delle valutazioni** `lichess_db_eval.jsonl.zst` (CC0), letto in streaming **due volte** (4.4): si tengono solo le righe con chiave nell'insieme richiesto in quel passaggio. Per ogni posizione si sceglie la valutazione con profondità massima tra quelle con abbastanza linee (per C4 basta una linea). Motivo: la documentazione del cloud eval indica l'archivio per le grandi quantità [FATTO, RESEARCH 2.B]. Dimensione non pubblicata (circa 17 GB secondo terzi: IPOTESI; misura con una richiesta HEAD in V1-010). Quante confutazioni C4 ci siano già: IPOTESI 50-90% (sono posizioni d'apertura giocate da molti), misurata al secondo passaggio.
2. **Cloud eval** (`https://lichess.org/api/cloud-eval?fen=...&multiPv=5`, senza token) solo per aggiunte piccole: al massimo 500 posizioni per esecuzione.
3. **Stockfish in Node** (pool di 3 processi, full single-thread): `go nodes 2000000` con `MultiPV 3` dove muovo io, `MultiPV 1` altrove; se la profondità raggiunta è < 18, si raddoppiano i nodi una volta. 7,6 s per posizione con MultiPV 3 [MISURATO] → circa 2,5 s effettivi con 3 processi. **Confutazioni C4:** `go nodes 1000000`, `MultiPV 1` (serve solo la linea migliore dell'avversario), stessa regola del raddoppio; circa 3,8 s per processo, circa 1,3 s effettivi [STIMA dai 263.000 nodi/s misurati]. Se anche dopo il raddoppio la profondità è < 18, quell'errore resta all'analisi dal vivo.
4. **`threat`** (cosa minaccia una mossa) si calcola solo per le posizioni delle linee spiegate dal coach e delle proposte: Stockfish sulla posizione con il tratto passato all'altro lato (casa en passant tolta; non si calcola se il lato che ha appena mosso dà scacco).
Accettazione: profondità >= 18; nelle posizioni in cui muovo io almeno 3 linee (o tutte le mosse legali); altrimenti si passa alla fonte successiva.

### 4.6 Tempi complessivi [STIMA]
Piano A (scelto), sulla macchina di sviluppo, in background e ripartibile:

| Fase | Tempo |
|---|---|
| Richieste all'explorer, 60.000-100.000 (rete) | 17-28 h |
| in parallelo: primo passaggio sull'archivio delle valutazioni + Stockfish sui nodi degli alberi assenti (8.000-15.000 × 2,5 s) (CPU) | 0,5-1,5 h + 5,5-10,5 h, dentro il tempo dell'explorer |
| Secondo passaggio sull'archivio (C4) | 0,5-1,5 h |
| Stockfish sulle confutazioni C4 mancanti: 40.000-100.000 × 10-50% mancanti × 1,3 s | 1,5-18 h |
| Confronto tra motori (4.7) | circa 0,5 h |
| Puzzle, spiegazioni, bundle, `validate` | circa 1,5 h |
| **Totale** | **circa 21-50 ore (1-2 giorni)** |

Il livello 2 (frequenze e alberi) è pronto per primo, dopo circa 4-6 ore [STIMA: circa 10.000-14.000 richieste]. La parte più incerta è C4: dopo il secondo passaggio sull'archivio il riepilogo dà il tempo esatto rimanente; se supera 24 ore, il director avvisa l'utente prima di proseguire (alternative in sezione 7). Piano B (solo ripiego): archivi 1-3 h o più per le sole cadenze rapid e classical, al posto delle 17-28 h di richieste; il resto uguale.

### 4.7 Confronto tra motori (`data:confronto-motori`)
Serve a misurare quanto conta la versione completa rispetto alla leggera nelle condizioni dell'app, e decide se costruire il download facoltativo (3.10.5).
- **Campione:** 500 posizioni di C4 (posizioni dopo errori reali della fascia), scelte in modo ripetibile: ogni posizione si assegna al livello più basso in cui compare; in ordine di SHA-1 della chiave, le prime 250 dei livelli 1-2 e le prime 250 dei livelli 3-5. Costo: circa 30 minuti (R 500 × 7,6 s su 3 processi; L e F circa 0,5 s a posizione).
- **Configurazioni** (in Node, un thread, `ucinewgame` prima di ogni posizione, nodi fissi per la ripetibilità):
  - **R, riferimento:** completo, `go nodes 2000000`, `Hash 64` (come la pipeline);
  - **L, leggera come nel browser:** lite, `Hash 16`, `go nodes N_L depth 18`, con `N_L` = nodi al secondo della lite in Chromium con CPU rallentata 4 volte × 2 s (prova di 3.10.5; finché manca, STIMA: 490.000 / 4 × 2 ≈ 245.000);
  - **F, completa come nel browser:** completo, `Hash 16`, `go nodes N_F depth 18`, con `N_F` misurato allo stesso modo (finché manca, STIMA: 263.000 / 4 × 2 ≈ 130.000).
- **Misure, per L e F rispetto a R:** stessa mossa migliore (%); stessa prima risposta nella linea di confutazione (%); differenza di valutazione dal punto di vista di chi muove (mediana e 90° percentile, in cp; il matto vale ±100.000 − 100·N come in 3.1); stessa parola della scala (3.1) (%); profondità raggiunta; tempo.
- **Rapporto** `reports/data/confronto-motori.json`: parametri, versioni, campione (chiavi), risultati per configurazione e per gruppo di livelli, elenco dei disaccordi; più un riassunto in linguaggio semplice per `docs/REPORT.md`.

---

## 5. Budget

| Voce | Limite | Come si misura |
|---|---|---|
| Primo caricamento (rete, schermata Benvenuto/Oggi) | <= 90 KB compressi tra HTML, CSS, JS e caratteri (era 150 KB nella versione 1); nessun dato scacchistico, nessun motore | `reports/build-size.json` scritto dopo `vite build` (test che fallisce oltre il limite) |
| Pezzo JS di una schermata | <= 50 KB compressi; scacchiera (Chessground + chess.js + codice) <= 60 KB, caricata quando serve | stesso report |
| Motore leggero (base) | 1,2 MB compresso (wasm) + 28 KB; caricato al primo uso, poi in precache | — |
| Motore completo (facoltativo, "Analisi più forte") | **fuori dal budget di base**: download circa 79 MB (5 pezzi gzip), spazio circa 99 MB dopo l'installazione [MISURATO sui file, 1.1]; mai nel primo caricamento né nella precache; avvio con CPU rallentata 4 volte <= 15 s, memoria aggiunta <= 400 MB (soglie della prova, 3.10.5). Banda di GitHub Pages: limite indicativo di 100 GB al mese (RESEARCH 7), circa 1.250 download completi | prova di fattibilità e test e2e del download |
| Lighthouse mobile (emulazione di telefono di fascia media, CPU rallentata 4 volte, 4G lento simulato) | Prestazioni >= 90, Accessibilità >= 90, LCP <= 2,5 s, TBT <= 200 ms, CLS <= 0,1 | `npm run lighthouse` |
| Avvio a caldo (app in cache) con CPU rallentata 4 volte | `performance.mark('app-pronta')` <= 1,5 s | test e2e con CDP `Emulation.setCPUThrottlingRate` |
| Apertura di una posizione dalla cache | <= 300 ms con CPU rallentata 4 volte | test e2e |
| Prima analisi del motore (avvio + 2 s) | <= 5 s, altrimenti "Analisi non disponibile" | test e2e |
| Dati in `public/data` | <= 32 MB compressi in totale, di cui `conf/` <= 8 MB [STIMA delle confutazioni: 40.000-100.000 × circa 60 byte compressi = 2,4-6 MB]; ogni file <= 5 MB; secchio `pos/` o `conf/` <= 80 KB; indice aperture <= 150 KB. Era 25 MB: le linee più lunghe e le confutazioni aggiungono dati. **DA RIVEDERE** con il primo bundle completo | validatore (fallisce oltre i limiti) |
| Spazio offline (base) | <= 35 MB all'installazione (app + motore leggero + dati; era 30 MB); il motore completo facoltativo non conta. Dati dell'utente <= 5 MB dopo un anno di uso quotidiano | somma del manifest; stima: 100 ripassi al giorno × 100 B × 365 = 3,6 MB |
| Repository | nessun file > 10 MB; `.cache/` mai committata; dati rigenerati non più di una volta per versione | controllo del code-reviewer |
| Pipeline completa | <= 50 ore sulla macchina di sviluppo (era 12: richieste all'explorer e confutazioni C4), in background e ripartibile; livello 2 pronto per primo (circa 4-6 ore). Se la stima aggiornata supera 50 ore, il director avvisa l'utente prima di proseguire | riepiloghi in `reports/data/` |

Un Android reale non è disponibile in questo ambiente: l'emulazione di Lighthouse e il rallentamento della CPU sono la misura sostitutiva (IPOTESI che bastino; l'utente potrà provare sul suo telefono).

---

## 6. Script npm

| Script | Comando | Cosa fa |
|---|---|---|
| `build` | `tsc --noEmit && vite build` (prima, in automatico, `prebuild` = `node scripts/copy-engine.mjs`) | Controllo dei tipi e build di produzione in `dist/` con `base: '/scacchi-aperture/'` |
| `test` | `vitest run` | Test unitari (logica, modello dati, backup, SRS, costruzione del repertorio, verifica dei fatti, confini dei moduli, budget della build) |
| `test:e2e` | `playwright test` | Avvia `vite build` + `vite preview --port 4173 --strictPort` (`webServer`) e prova su **telefono** (390×844, tocco), **tablet** (820×1180), **PC** (1440×900), più un telefono piccolo (360×740) per le schermate principali. Controlla: nessun errore in console, funzionamento offline dopo il primo caricamento, ricarica con progressi conservati, installabilità (manifest e service worker). Chromium: `@playwright/test` 1.63.0 usa i browser in `/opt/pw-browsers`; se la versione cambiasse, `launchOptions.executablePath = process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium'` |
| `validate` | `tsx scripts/validate.ts` | Validazione scacchistica completa (sotto). Esce con errore se non è al 100% |
| `lighthouse` | `npm run build && lhci autorun --config=lighthouserc.cjs` | Vedi sotto |

Altri script utili: `dev`, `preview`, `typecheck`, i passi `data:*` (4.2).

**`lighthouserc.cjs`:** `collect.startServerCommand: 'npm run preview'`, `startServerReadyPattern: 'Local'`, `url: ['http://localhost:4173/scacchi-aperture/']`, `numberOfRuns: 3`, `chromePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium'`, `settings.chromeFlags: '--headless --no-sandbox'` (impostazioni mobile predefinite di Lighthouse); `assert.assertions`: `categories:performance` e `categories:accessibility` con `minScore: 0.9` (errore), `best-practices` 0.9 (avviso); `upload.target: 'filesystem'` in `reports/lighthouse/`. Le opzioni `chromePath`, `startServerCommand`, `numberOfRuns` esistono [FATTO, [configurazione LHCI](https://raw.githubusercontent.com/GoogleChrome/lighthouse-ci/main/docs/configuration.md)].

**Cosa controlla `npm run validate`** (su `public/data/**`, `data/manual/**`; con `--profondo` anche contro `.cache/`):

| # | Controllo |
|---|---|
| V1 | Ogni file rispetta lo schema e la `formatVersion`; byte e SHA-256 uguali al manifest; nessun file non elencato |
| V2 | **Fonti:** ogni dato ha `src` esistente e completo (tipo, url senza token, data, versione, licenza, parametri); le statistiche hanno fasce, cadenze e finestra uguali a `params.ts`; ogni `eval` ha `depth` >= 18 |
| V3 | **Posizioni:** chiave normalizzata (`positionKey` la lascia uguale); FEN valida; ogni mossa delle statistiche e ogni linea del motore è legale, mossa per mossa |
| V4 | **Aperture:** le mosse di ogni riga sono legali e danno la chiave salvata; nome identico all'archivio; nome italiano presente nel glossario |
| V5 | **Repertori:** il validatore **ricostruisce ogni albero** con `core/repertoire` dai soli dati pubblicati e confronta tutto: una sola mia mossa per posizione, entro tolleranza, punizione = migliore del motore, mosse dell'avversario con frequenze reali della fascia e sopra le soglie (o mossa principale estesa fino alla mia 10ª mossa, 3.6.2), nessuna linea oltre `maxMoves`, `reach`, classificazioni, metriche, proposte |
| V6 | **Spiegazioni:** markup valido; ogni `[[l:...]]` legale dalla sua posizione; ogni fatto ricalcolato e vero; ogni frase con una parola di giudizio ha un fatto; lunghezze: coach base 2-4 e approfondita 4-8 frasi, automatiche base 1-4 e approfondita 2-8; nessun nome di fonte nel testo |
| V7 | **Puzzle:** mosse legali dalla FEN; posizione mostrata = dopo la prima mossa; difficoltà ricalcolata; famiglie collegate esistenti; con `--profondo`, riga uguale all'archivio (`rowHash`) |
| V8 | **Piani:** fatti ricalcolati dalle statistiche dell'insieme di riferimento |
| V9 | **Corso:** nel bundle solo lezioni approvate; esempi validi e controlli (`matto`, `stallo`, ...) veri con chess.js; esercizi con puzzle esistenti del tema dichiarato |
| V10 | **Principi e lessico:** ogni principio usato esiste e ha una funzione di controllo; ogni voce del glossario corrisponde a un nome dell'archivio |
| V11 | **Segreti e budget:** nessun token (`lip_`, `Bearer`) nei file; limiti di dimensione della sezione 5 |
| V12 | **Confutazioni (`conf/`):** ogni `P` è una mia posizione di un albero pubblicato; ogni `w` è legale in `P`, diversa dalla mia mossa, con frequenza >= 1% e >= 10 partite nelle statistiche di `P` a un livello in cui `P` è nell'albero; `eval(P+w)` con profondità >= 18 e linea legale; perdita di `w` > `minToleranceCp`; ogni spiegazione `confutazione` rigenerata con `core/explain` passa i controlli di V6. Il riepilogo riporta la quota di partite coperte per livello |

Uscita: totale controllato e scarti per tipo, ciascuno con file, identificativo e motivo, anche in `reports/validate.json`. Tempo atteso: pochi minuti (circa 1 milione di mosse da rigiocare a 75 µs).

---

## 7. Rischi e alternative

| Rischio | Cosa si fa |
|---|---|
| Token mancante, scaduto o revocato (explorer 401) | Lo script si ferma subito con un messaggio chiaro (4.1), la cache resta; il director chiede all'utente un token nuovo. Intanto si lavora sul resto (scacchiera, motore, archiviazione, puzzle). Nessun passaggio automatico al piano B |
| Explorer lento o 429 frequenti | Una richiesta alla volta, attesa di 60 s e poi raddoppio, cache e ripartenza; il riepilogo aggiorna ogni 1.000 richieste la stima del tempo rimanente. **Nessun passaggio automatico al piano B.** Se la stima supera il budget (sezione 5), il director lo dice all'utente con le alternative: aspettare; pubblicare prima il livello 2 e poi gli altri; rinviare C3 o i livelli 4-5; costruire il piano B (archivi, 4.3) |
| Explorer irraggiungibile per giorni | Si lavora su ciò che non ne dipende e si riparte dalla cache quando torna; il lotto ridotto già scaricato resta utilizzabile. Il piano B solo dopo averlo detto all'utente |
| database.lichess.org lento o irraggiungibile (archivi delle valutazioni e dei puzzle; partite solo per il piano B) | Misura iniziale (velocità sui primi 200 MB, richiesta HEAD). Valutazioni: più posizioni a Stockfish locale (vedi sotto). Puzzle: si riprova più tardi, la cache tiene quanto già letto. Piano B: si legge solo una parte del mese (il campione resta registrato) o si abbassa l'obiettivo a 1 milione di partite per livello |
| Partite di un livello troppo poche (es. livello 1 o 5, ora senza blitz) | Le linee di quel livello finiscono prima ("dati insufficienti"), anche la linea principale; il riepilogo lo mostra. Se un livello risulta quasi vuoto, il director propone all'utente di aggiungere il blitz solo a quel livello |
| Archivio delle valutazioni troppo grande o lento, o con poche confutazioni C4 | Stockfish in Node sulle posizioni mancanti, nell'ordine di peso (3.10); la quota coperta è nel riepilogo. Se il tempo stimato per C4 supera 24 ore, il director avvisa l'utente con le alternative: (a) binario ufficiale di Stockfish 19 da GitHub (GPL-3.0, solo per lo sviluppo; più veloce: IPOTESI, da verificare che dia le stesse mosse a nodi fissi su 50 posizioni); (b) alzare `wrongMoveMinFreq` ai livelli 4-5; (c) lasciare gli errori meno frequenti all'analisi dal vivo |
| Cloud eval non raggiungibile o 404 | Valutazione dall'archivio o da Stockfish locale; 404 è salvato come "non disponibile" |
| Stockfish lite troppo lento o debole sugli Android | Le confutazioni di tutti gli errori giocati dalla fascia (>= 1%, >= 10 partite) sono precalcolate con il motore completo; il confronto 4.7 misura la differenza; dal vivo oltre 5 s "Analisi non disponibile" |
| Motore completo non utilizzabile nel browser (non si avvia senza COOP/COEP, troppa memoria, avvio lento, nessun guadagno nel confronto 4.7) | Niente download: resta la lite, che è la base; il director lo dice all'utente. Su un singolo telefono: stato "Non disponibile su questo dispositivo" e ritorno automatico alla lite (3.10.5) |
| Download del motore completo interrotto o file rovinato | Pezzi da 20 MB con SHA-256: si riprende dai pezzi mancanti, un pezzo rovinato si riscarica; nulla si attiva finché il file non è completo e verificato |
| `.wasm` servito con tipo MIME sbagliato da GitHub Pages | IPOTESI da provare dopo la pubblicazione; il service worker lo serve dalla cache; alternativa: caricare il wasm come `ArrayBuffer` |
| Pochi puzzle con `OpeningTags` riconosciuti | Misura nella pipeline; per le aperture senza puzzle, "Nessun puzzle con questi filtri"; i puzzle per tema restano disponibili |
| Dati oltre il budget | Prima si riducono le posizioni C3, poi le confutazioni C4 con peso più basso, poi le spiegazioni approfondite automatiche fuori dalle proposte (generate nel browser con gli stessi modelli e fatti, come già le confutazioni), poi le chiavi candidate |
| `ts-fsrs` si comporta diversamente nel browser | Test unitari nello stesso ambiente; l'interfaccia `Scheduler` permette SM-2 scritto in casa |
| `chess-openings` cambia | Commit fissato nella fonte; aggiornamento solo con una nuova versione dei dati |
| Persistenza negata da Chrome | Stato mostrato senza promesse; promemoria del backup |
| Licenze non verificate (risposte dell'explorer, partite Masters) | Scelta dell'utente: si usano le risposte dell'explorer salvando solo conteggi aggregati, mai partite; dai Masters solo conteggi. Il piano B (archivi CC0) resta il ripiego se emergesse un problema |

---

## 8. Ordine di costruzione suggerito (per il BACKLOG)

| # | Modulo | Dipende da | Chi |
|---|---|---|---|
| 1 | Struttura del progetto: Vite + Preact + TS, script npm (anche `validate` e `lighthouse` minimi), `.gitignore`, `LICENSES.md`, test dei confini | — | frontend-dev / release-engineer |
| 2 | `core/chess` (chiave EPD, SAN con lettere internazionali e sue parti per la resa a simboli, materiale, fatti statici, principi) e `core/model` (tipi e schemi) | 1 | data-engineer |
| 3 | `scripts/lib`: client HTTP con cache e limiti, lettura zstd in streaming, registro fonti, pool di Stockfish | 1 | data-engineer |
| 4 | Misure di fattibilità: velocità reale dell'explorer con il token (100 richieste, una alla volta) e stima aggiornata del tempo totale; tag dei puzzle riconosciuti; dimensione dell'archivio valutazioni (richiesta HEAD) | 3 + token disponibile | data-engineer |
| 5 | `data:aperture` + bozza del glossario italiano | 2, 3 | data-engineer, coach-writer |
| 6 | `data:frequenze` (explorer con token, livello 2 per primo, potatura di C1) | 4, 5 | data-engineer |
| 7 | `core/repertoire` (copertura, inclusione con soglia di 50 cp, linea principale estesa, profondità `maxMoves`, mia mossa, metriche, proposte) con test | 2 | trainer-dev |
| 8 | `data:grafo` + `data:valutazioni` a ondate (4.4): due passaggi sull'archivio, Stockfish sui nodi mancanti, confutazioni C4 con riepilogo della quota coperta | 6, 7 | data-engineer |
| 8b | `data:confronto-motori`: 500 posizioni dopo errori reali, lite e completo nelle condizioni del browser contro il riferimento (4.7) | 8, 12b (finché 12b manca, nodi stimati) | data-engineer |
| 9 | `core/explain` (markup, fatti, verifica, modelli di frase, spiegazione delle confutazioni generata nell'app) + `validate` V1-V6 e V12 | 2 | data-engineer + chess-validator |
| 10 | `data:repertori`, `data:piani` (Maestri), `data:spiegazioni`, `data:bundle` con `pos/` e `conf/` (prima versione dei dati pubblicati) | 7, 8, 9 | data-engineer |
| 11 | Scacchiera (`board`) | 1, 2 | board-dev |
| 12 | Motore nel browser (`engine`), versione lite | 1 | board-dev |
| 12b | Prova di fattibilità del motore completo nel browser (3.10.5): avvio senza COOP/COEP, memoria, nodi al secondo e tempo di avvio con CPU rallentata; esito in DECISIONS | 12 | board-dev |
| 12c | Download facoltativo "Analisi più forte" (pezzi, verifica, Cache Storage, service worker, stati) — solo se 12b e 8b danno esito positivo | 12b, 8b, 14 | board-dev |
| 13 | `storage` (IndexedDB, backup, persist) e `core/srs` con il piano di oggi (3.13) | 1, 2 | trainer-dev |
| 14 | Guscio dell'app: router, navigazione, temi, primo avvio, impostazioni (notazione a simboli o lettere, piano di studio, sezione Avanzate chiusa), crediti, PWA | 1 | frontend-dev |
| 15 | `trainer` (impara, ripassa, errori con confutazione, fuori repertorio, statistiche) | 7, 11, 12, 13 | trainer-dev |
| 16 | Schermate Esplora, Scheda apertura, Posizione | 10, 11, 14 | frontend-dev |
| 17 | Schermate Repertorio e Allenamento, Oggi, Statistiche | 15, 16 | frontend-dev |
| 18 | `data:puzzle` + `validate` V7 + modulo e schermata Puzzle | 3, 11, 14 | data-engineer, puzzle-dev |
| 19 | Spiegazioni del coach-writer per le linee principali delle proposte | 10 | coach-writer + chess-validator |
| 20 | Corso: testi in `docs/CORSO_DA_APPROVARE.md`, modulo e schermata, `validate` V9 | 18 | coach-writer, puzzle-dev |
| 21 | Budget, Lighthouse, workflow di pubblicazione (solo da `main`), collaudo finale | tutti | release-engineer, qa-tester |

I passi 11-14 e 12b possono procedere in parallelo ai passi 3-10 (al massimo 3 agenti insieme); le richieste all'explorer (passo 6) girano in background per 1-2 giorni mentre si lavora al resto. Per sbloccare le schermate prima dei dati completi, il passo 10 può produrre un **lotto ridotto ma reale** (il livello 2 e due aperture, i primi dati scaricati) con la stessa pipeline: mai dati scritti a mano.

---

## 9. Decisioni aperte
L'utente ha risposto alle domande della Fase 0 il 2026-12-17 (`docs/DECISIONS.md`): fonte delle frequenze (explorer con token), Maestri per i piani, livelli, soglia degli errori (50 cp), linee più lunghe, piano di oggi, notazione a simboli, Stockfish più forte. Restano aperti, con il default in uso e il segno **DA RIVEDERE** in `docs/DECISIONS.md`:
- **Da confermare con l'utente:** la proposta del director su Stockfish completo (confutazioni di tutti gli errori della fascia, confronto tra motori, download facoltativo di circa 79 MB); il modo di fornire il token all'ambiente; i nuovi tempi della pipeline (circa 1-2 giorni invece di 12 ore) e i nuovi budget (dati 32 MB, offline 35 MB).
- **Regole del team da verificare sui dati veri:** cadenze rapid e classical; dettagli della linea principale (3.6.2); soglia `wrongMoveMinFreq`; soglie della prova del motore completo (avvio 15 s, memoria 400 MB, +5 punti nel confronto, `deviceMemory` >= 4); tempi per scheda della stima dei minuti (20 s e 45 s); intervalli di `maxMoves` (6-20) e dei limiti del piano.
- **Approvazioni dopo la pull request:** glossario dei nomi italiani, principi, lezioni del corso (`docs/CORSO_DA_APPROVARE.md`).
