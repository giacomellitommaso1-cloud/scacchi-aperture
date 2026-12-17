# SPEC — Scacchi Aperture, versione 1

Scritta dall'architect il 2026-12-17, dopo `docs/VISION.md`, `docs/RESEARCH.md`, `docs/DESIGN.md`. Le scelte importanti sono anche in `docs/DECISIONS.md`.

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
| Motore nel browser | `stockfish` 19.0.2, variante **lite single-thread** in un Web Worker | GPL-3.0 | Non richiede COOP/COEP (impossibili su GitHub Pages). File: 28 KB + 1,85 MB; wasm compresso gzip 1,20 MB [MISURATO] |
| Motore nella pipeline | `stockfish` 19.0.2, variante **full single-thread** in Node | GPL-3.0 | Stesso pacchetto e versione del browser; rete completa più forte; risultati ripetibili a nodi fissi |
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
│  │  ├─ chess/        # chiave EPD, UCI↔SAN, SAN italiana, materiale, fatti statici, controlli dei principi
│  │  ├─ model/        # tipi del modello dati, schemi e validatori dei file (sezione 3)
│  │  ├─ params.ts     # livelli, soglie, scale (sezione 3.3): unica fonte dei parametri
│  │  ├─ repertoire/   # costruzione dell'albero, regola della mia mossa, metriche e proposte
│  │  ├─ explain/      # markup, verifica dei fatti, modelli di frase (pipeline e dal vivo)
│  │  └─ srs/          # Scheduler (adattatore ts-fsrs), coda giornaliera, statistiche
│  ├─ data/            # caricamento dei file di public/data (fetch + decompressione + cache in memoria)
│  ├─ board/           # componente scacchiera (Chessground + chess.js), frecce, promozione, tastiera, suoni
│  ├─ engine/          # Web Worker di Stockfish lite: coda UCI, limiti di tempo, risultato in formato Evaluation
│  ├─ trainer/         # sessioni di allenamento: impara, ripassa, gioca la linea, errori, fuori repertorio
│  ├─ puzzles/         # filtri, risoluzione, spiegazione della soluzione
│  ├─ course/          # lezioni, passi, esercizi
│  ├─ storage/         # IndexedDB, migrazioni, backup (esporta/importa/valida), persist()
│  ├─ ui/              # componenti condivisi (pulsanti, schede, chip, pannello spiegazioni, barra di valutazione) e testi
│  ├─ screens/         # una cartella per schermata di DESIGN.md 3.x
│  ├─ app/             # avvio, router, navigazione, tema, primo avvio
│  └─ pwa/             # registrazione del service worker, installazione, aggiornamenti
├─ scripts/
│  ├─ lib/             # http con cache e limiti, lettura zstd in streaming, registro fonti, pool di Stockfish
│  ├─ data/            # passi della pipeline (sezione 4.2), numerati
│  ├─ validate.ts      # npm run validate
│  └─ copy-engine.mjs  # copia i due file di Stockfish lite in public/engine/ (prebuild, predev)
├─ data/manual/        # testi scritti a mano: glossario nomi italiani, principi, lessico dei giudizi,
│                      #   spiegazioni del coach-writer, corso (con stato bozza/approvato)
├─ public/
│  ├─ data/            # FILE FINALI generati dalla pipeline e committati (sezione 3.15)
│  ├─ engine/          # (generato, non committato) stockfish-19-lite-single.js/.wasm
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
| `board` | `core/chess`, `chessground`, `chess.js` | `data`, `storage`, `trainer` |
| `engine` | `core/model` | tutto il resto |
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
- **Scala a parole** (unica, in `params.ts`), sul valore dal punto di vista di un lato: < 30 cp **equilibrio**; 30-99 **leggero vantaggio**; 100-299 **vantaggio chiaro**; >= 300 o matto **vantaggio decisivo**.
- **Notazione nell'interfaccia**: SAN italiana generata da chess.js sostituendo le lettere dei pezzi (N→C, B→A, R→T, Q→D, K→R, anche nella promozione).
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

| Livello | Etichetta (DESIGN 3.1) | Fasce (`ratings`) | Copertura minima τ | Frequenza minima f_min | Profondità max (semimosse) | Spiegazione predefinita | Centro rating puzzle |
|---|---|---|---|---|---|---|---|
| 1 | Principiante (fino a 999) | 0 | 4% | 10% | 12 | base | 800 |
| 2 | Intermedio (1000-1399) | 1000, 1200 | 2% | 7% | 16 | base | 1200 |
| 3 | Avanzato (1400-1799) | 1400, 1600 | 1% | 5% | 20 | base | 1600 |
| 4 | Esperto (1800-2199) | 1800, 2000 | 0,5% | 4% | 24 | approfondita | 2000 |
| 5 | Maestro (2200 e oltre) | 2200, 2500 (+2800, 3200 se l'API li accetta, IPOTESI) | 0,25% | 3% | 30 | approfondita | 2400 |

Altri parametri (tutti in `params.ts`, con i nomi qui sotto):

| Nome | Default | Significato |
|---|---|---|
| `speeds` | `blitz, rapid, classical` [UTENTE] | Cadenze usate per le frequenze. Escluse bullet e ultraBullet (aperture giocate di fretta) e corrispondenza (poche partite) |
| `window` | ultimi 12 mesi completi (oggi `2025-12`…`2026-11`) [UTENTE] | Finestra `since/until` dell'explorer; per gli archivi, i mesi letti si scelgono dentro questa finestra a partire dal più recente |
| `minGamesPosition` | 50 | Sotto questo numero di partite in una posizione non si usano le frequenze: la linea finisce con "dati insufficienti" |
| `minGamesMove` | 20 | Una mossa con meno partite mostra "Poche partite" e non entra nel repertorio |
| `storedMovesPerLevel` | mosse con >= 1% e >= 5 partite, al massimo 10, più il totale "altre" | Mosse salvate per posizione e livello |
| `toleranceCp` | 30 (0,3 pedoni), intervallo 10-50, passo 5 [UTENTE] | Tolleranza della mia mossa rispetto alla migliore |
| `soundLossCp` | 50 | Una mossa dell'avversario che perde al massimo 50 cp rispetto alla migliore è "solida" |
| `clearAdvantageCp` | 100 | "Vantaggio chiaro" (coincide con la scala a parole) |
| `tacticGain` | 2 punti di materiale entro 6 semimosse, oppure matto entro 5 mosse | "Tattica" lungo la linea del motore |
| `trapLossCp` | 150 | "Trappola da evitare" |
| `wrongMoveMinFreq` | 3% e >= 20 partite, al massimo 5 per posizione | Errori dell'utente per cui la confutazione è precalcolata |
| `materialValues` | P1 C3 A3 T5 D9 | Conteggio del materiale nei fatti |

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
In una posizione `P` in cui muove l'avversario, una mossa `m` entra nell'albero se **tutte** queste condizioni valgono:
1. **Frequente**: `f(P,m) >= f_min`, `reach(P)·f(P,m) >= τ`, `partite(P,m) >= minGamesMove`, `partite(P) >= minGamesPosition`.
2. **Utile da preparare**: è *solida* (`perdita(m) <= soundLossCp`) **oppure** è un errore (`perdita > soundLossCp`) per cui vale almeno uno di:
   - **vantaggio**: dopo la mia risposta migliore la valutazione per me è >= `clearAdvantageCp`;
   - **tattica**: la linea migliore da `P+m` mi fa guadagnare almeno `tacticGain` (materiale contato con chess.js alla fine dei primi 6 semimosse della linea) o porta al matto;
   - **trappola da evitare**: in `P+m` la mossa più giocata dalla fascia è diversa dalla migliore e perde almeno `trapLossCp`.

   `perdita(m)` = punteggio della migliore − punteggio di `m`, dal punto di vista dell'avversario; si usa la linea di `m` nell'analisi MultiPV di `P` se c'è, altrimenti la valutazione di `P+m` (le due profondità restano nei fatti).

   *Interpretazione della VISION (DA RIVEDERE):* le mosse solide e frequenti entrano sempre, perché sono la teoria che si incontra davvero; il filtro "utile" serve per gli errori.
3. Le mosse escluse restano registrate nell'albero con il motivo (`rara`, `campione-piccolo`, `non-utile`): servono al "fuori repertorio".

La linea finisce (foglia, con motivo mostrato da DESIGN 3.6) quando nessuna mossa supera le soglie (`copertura`), a `maxPly` (`profondita`), con dati scarsi (`dati-insufficienti`) o senza analisi (`analisi-non-disponibile`).

#### 3.6.3 La mia mossa: una sola per posizione
In una posizione `P` in cui muovo io, i **candidati** sono le linee dell'analisi MultiPV di `P` con perdita <= `toleranceCp` rispetto alla migliore. Regola deterministica, nell'ordine:
1. **Punizione**: se l'ultima mossa dell'avversario è un errore (perdita > `soundLossCp`), gioco la **migliore** del motore, sempre.
2. **Scelta dell'utente**: se l'utente ha scelto una mossa in `P` ed è tra i candidati, gioco quella.
3. **Identità dell'apertura**: se il repertorio ha una chiave d'apertura (sezione 3.6.4) e un candidato porta a una posizione il cui nome in `chess-openings` contiene la chiave, gioco quello (se sono più d'uno, regola 4 tra loro).
4. **Migliore del motore** (prima linea della MultiPV). Parità impossibile: le linee sono già ordinate.

La tolleranza dell'utente cambia quali mosse può scegliere con "Cambia mossa"; la mossa predefinita resta la migliore salvo le regole 2-3. Se la nuova mossa porta fuori dai dati disponibili, la linea finisce con "dati non disponibili".

#### 3.6.4 Repertori proposti per livello
**Chiavi candidate.** Per ogni colore e livello: le famiglie (`Caro-Kann Defense`) e le varianti di primo livello (testo prima della prima virgola, `London System`) di `chess-openings` la cui linea più corta finisce con una mossa del mio colore. Per il Nero si raggruppano per prima mossa del Bianco giocata in almeno il 10% delle partite della fascia (di solito 1.e4 e 1.d4: da verificare sui dati); le altre prime mosse si coprono con la regola 3.6.3 senza chiave. Si costruisce l'albero solo per le 12 chiavi più popolari per (colore, livello, prima mossa).

**Metriche** (calcolate sull'albero con i parametri di default del livello):

| Metrica | Definizione | Scala a 5 punti (DESIGN 4.9) |
|---|---|---|
| Solidità | valutazione per me nella posizione della chiave − valutazione per me della posizione iniziale (cp) | >= −10: 5 · −25: 4 · −50: 3 · −80: 2 · peggio: 1 |
| Popolarità alla fascia | prodotto delle frequenze delle **mie** mosse lungo la linea della chiave | >= 20%: 5 · 10%: 4 · 5%: 3 · 2%: 2 · meno: 1 |
| Carico di teoria | numero di posizioni in cui muovo io nell'albero (= schede da imparare); si mostra anche la copertura alla mossa 5 | <= 30: 5 · 60: 4 · 100: 3 · 200: 2 · oltre: 1 |
| Indice di sistema S | quota (pesata con `reach`) delle foglie in cui le mie prime 5 mosse, come insieme di (pezzo, casa d'arrivo), coincidono con l'insieme più frequente | — |
| Indice tattico T | somma dei `reach` delle mosse dell'avversario incluse come errore con vantaggio o tattica = probabilità di incontrare un errore punibile | — |

**Idoneità:** solidità >= −60 cp, popolarità >= 1%, almeno `minGamesPosition` partite nella posizione della chiave.
**Classificazione:** **Sistema** se S >= 0,6; **Classica e tattica** se S < 0,6 e T >= mediana di T tra le chiavi idonee dello stesso gruppo.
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
    my?: { uci: string; rule: 'punizione' | 'scelta' | 'identita' | 'migliore' };
    opp?: { uci: string; freq: number; games: number; cls: 'solida' | 'errore-utile';
            why?: ('vantaggio' | 'tattica' | 'trappola')[] }[];
    excluded?: { uci: string; freq: number; reason: 'rara' | 'campione-piccolo' | 'non-utile' }[];
    leaf?: 'copertura' | 'profondita' | 'dati-insufficienti' | 'analisi-non-disponibile';
  }[];
  metrics: { solidityCp: number; popularity: number; theoryLoad: number; coverage5: number; S: number; T: number };
}
interface Proposal { id: string; treeId: string; category: 'sistema' | 'classica-tattica';
  pros: Explanation[]; cons: Explanation[]; planId?: string; }
```
L'app ricalcola un albero con lo stesso codice (`core/repertoire`) solo quando l'utente cambia una mossa o la profondità; altrimenti usa quello salvato.

### 3.7 Scheda "Obiettivo e piani" (`public/data/piani.json.gz`)
**Insieme di riferimento:** partite Masters (`/masters`, solo conteggi aggregati, mai partite) se c'è il token; altrimenti partite di Lichess con media >= 2200 (livello 5), cadenze rapid e classical [UTENTE, va con la decisione sulla fonte]. Dalla posizione della chiave si calcolano, con i soli conteggi:
- **linea più giocata**: si segue la mossa più frequente finché ha almeno il 25% e 50 partite, per al massimo 12 semimosse;
- **spinte di pedone**: mosse di pedone che catturano o attaccano un pedone nemico, nell'albero delle continuazioni con `reach` >= 5% entro 12 semimosse, con la loro frequenza pesata;
- **arrocco**: quota pesata delle posizioni a 12 semimosse con re in g1/c1 (g8/c8) e diritto d'arrocco perso, per lato;
- **struttura** alla fine della linea più giocata: pedoni centrali, colonne aperte e semiaperte, pedoni isolati, doppiati, passati (calcolati sulla FEN);
- **case dei pezzi leggeri**: case di arrivo più frequenti di cavalli e alfieri nello stesso albero;
- **valutazione** della posizione della chiave e della fine della linea.

Testo: modello di frase automatico con questi fatti; per le proposte, versione del coach-writer con gli stessi fatti. Senza dati sufficienti: "Scheda non ancora disponibile per questa apertura" (DESIGN 3.4).

### 3.8 Spiegazioni

```ts
interface Explanation {
  pos: string;                       // P = posizione prima della mossa spiegata
  move?: string;                     // mossa spiegata (assente per piani e pro/contro)
  type: 'mossa' | 'errore-avversario' | 'confutazione' | 'piano' | 'pro' | 'contro' | 'puzzle' | 'fuori-repertorio';
  author: 'auto' | 'coach';
  base: string;                      // coach 2-4 frasi (automatiche 1-4), con markup
  deep: string;                      // coach 4-8 frasi (automatiche 2-8), con markup
  facts: Fact[];                     // ogni affermazione verificabile
  src: string[];                     // fonti dei dati collegati (+ team-text per il coach)
  template?: string;                 // per 'auto': identificativo e versione del modello di frase
}
```
**Markup nel testo** (unico per pipeline, coach e app):
- `[[l:P:<uci> <uci> ...]]` linea di mosse giocata da `P` (o `Q` = posizione dopo la mossa spiegata, o una chiave EPD): diventa un chip in SAN italiana che anima la linea sulla scacchiera (DESIGN 4.7);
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
| `statico` | pos, tipo (attacca, indifeso, centro, sviluppo, arrocco), parametri | chess.js sulla posizione |
| `principio` | pos, id del principio, esito | funzione di controllo del principio (3.9) |
| `nome` | pos, id apertura | indice delle aperture |
| `tema` | id puzzle, tema | colonna `Themes` dell'archivio |

**Regola dei giudizi.** Il file `data/manual/lessico-giudizi.json` elenca le radici delle parole di giudizio (vince, guadagna, perde, matto, minaccia, vantaggio, decisivo, errore, svista, trappola, pari, migliore, peggiore, ...). Ogni frase che contiene una di queste radici deve contenere almeno un `[[f:n]]` a un fatto vero. Ogni mossa citata deve stare dentro un `[[l:...]]` legale.

**Spiegazioni automatiche** (`core/explain/templates`): modelli di frase in italiano con condizioni sui fatti; tra varianti equivalenti si sceglie con l'hash di `pos+move` (deterministico, evita testi tutti uguali). Base: idea (fatti statici e minaccia), valutazione a parole. Approfondita: alternative con valutazione, linea concreta, errori frequenti dell'avversario e come punirli.
**Spiegazioni del coach-writer:** file `data/manual/spiegazioni/<chiave>.json` con lo stesso formato. Il coach lavora su una **scheda dei fatti** generata dallo script `data:schede` (valutazioni, linee, statistiche, fatti statici per ogni mossa da spiegare). Nel bundle una spiegazione del coach sostituisce quella automatica per la stessa mossa.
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
1. **Precalcolata** (pipeline): in ogni posizione in cui muovo io negli alberi pubblicati, per le mosse della fascia diverse dalla mia con frequenza >= `wrongMoveMinFreq` e fuori tolleranza (al massimo 5), si analizza `P+w`. La confutazione è la prima linea di `eval(P+w)` (record della posizione figlia, nessuna copia) e la spiegazione `confutazione` sta in `explanations[w]` di `P`.
2. **Calcolata nel browser** per tutte le altre mosse: Worker con Stockfish lite, `go movetime 2000` con profondità massima 18, `Hash 16`; tempo limite complessivo 5 s (avvio compreso). Profondità < 10 o tempo scaduto → "Analisi non disponibile", e si mostra comunque la mossa giusta con la sua spiegazione precalcolata.
3. **Regole della spiegazione dal vivo:** stesso codice dei modelli di frase, ma solo fatti `materiale` (lungo la linea dal vivo, <= 8 semimosse), `matto`, `valutazione` della sola analisi dal vivo e `statico`. Il controllo dei fatti gira nel browser con lo stesso codice del validatore: una frase con un fatto non confermato viene tolta; se non resta nulla, si mostra solo la linea con "Spiegazione non disponibile". Nessun confronto numerico tra analisi diverse. Niente viene salvato come contenuto verificato.
4. Se la mossa dell'utente è tra i candidati entro tolleranza ma non è quella del repertorio: nessuna confutazione; messaggio "Buona mossa, ma nel tuo repertorio giochi [[l:P:<uci>]]" e voto `Again`.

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
  | { type: 'concetto'; text: string }
  | { type: 'esempio'; fen: string; prompt: string; expect: string[];
      check: 'mosse-legali' | 'scacco' | 'matto' | 'stallo' | 'materiale'; src: string }
  | { type: 'esercizi'; theme: string; count: number };       // puzzle del tema, difficoltà del livello
```
- I testi nascono in `docs/CORSO_DA_APPROVARE.md` (coach-writer). Nel bundle entrano solo le lezioni `approvato`; con `VITE_CORSO_BOZZE=1` (sviluppo e test) entrano anche le bozze.
- **Esempi:** modulo Basi, posizioni costruite dal team solo per mostrare regole verificabili con chess.js (mosse legali di un pezzo, scacco, matto, stallo); moduli Tattica e Principi, posizioni dei puzzle (sezione 3.11) o dei dati delle aperture. Ogni esempio passa dal validatore.

### 3.13 Dati dell'utente (IndexedDB, database `scacchi-aperture`, versione schema 1)

| Archivio | Chiave | Contenuto |
|---|---|---|
| `meta` | `id` | `deviceId`, `schemaVersion`, `lastBackupAt`, `persist` (concessa/no), contatore sessioni |
| `profile` | `'profile'` | livello, colore preferito, `toleranceCp`, profondità massima scelta, spiegazione predefinita, tema, suoni, movimento ridotto |
| `repertoires` | `id` (UUID) | colore, livello, proposta di partenza, `choices: {key, uci}[]`, `dataVersion` usata |
| `cards` | `${color}:${key}` | mossa attesa (`uci`), stato ts-fsrs (`due, stability, difficulty, elapsed_days, scheduled_days, reps, lapses, state, last_review`), `suspended` |
| `reviews` | `id` (UUID) | registro dei ripassi, solo aggiunte: `cardId, ts, rating, answerUci, correct, hintUsed, ms`, campi del log ts-fsrs, `deviceId` |
| `puzzleAttempts` | `id` | `puzzleId, ts, solved, firstTry, ms` |
| `courseProgress` | `lessonId` | stato, data di completamento |
| `treeCache` | `repertoireId` | albero calcolato (ricalcolabile, non va nel backup) |

Ogni record (tranne `reviews` e `treeCache`) ha `createdAt`, `updatedAt` e `deleted` (cancellazione logica): servono a una futura sincronizzazione (unione per record con "vince l'ultimo `updatedAt`", registro dei ripassi unito per `id`).

**Ripetizione dilazionata** (`core/srs`): una scheda = una posizione del mio repertorio con la mia mossa. Voti: giusta al primo tentativo senza suggerimento → `Good`; giusta dopo suggerimento o secondo tentativo → `Hard`; sbagliata → `Again` (la scheda torna nella stessa sessione dopo 3 altre posizioni). `desiredRetention` 0,9, intervallo massimo 365 giorni, `enableFuzz` falso (test deterministici). Coda del giorno: scadute entro la mezzanotte locale, al massimo 100 ripassi e 10 posizioni nuove al giorno (impostabili). Ordine: scadenza, poi `reach` più alto. Se una nuova versione dei dati cambia la mossa attesa, la scheda riparte da nuova; se la posizione esce dal repertorio, la scheda viene sospesa.
**Statistiche:** linea imparata = tutte le schede del percorso in stato `review`; "da ripassare" = schede scadute; errori frequenti = schede con più `Again` negli ultimi 30 giorni.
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
  "sha256": "<hash di JSON canonico di stores>"
}
```
**Importazione:** 1) JSON leggibile; 2) `format` giusto e `formatVersion` <= quella supportata (versioni vecchie: migrazioni in ordine; più nuove: rifiuto con messaggio chiaro); 3) `sha256` corrisponde; 4) ogni record rispetta lo schema (date valide, chiavi EPD valide, UUID, voti 1-4); 5) anteprima di cosa verrà sostituito; 6) scrittura in **una sola transazione** IndexedDB: se qualcosa fallisce, i dati esistenti restano intatti. Un file rovinato non modifica mai nulla.

### 3.15 File finali e caricamento

| File | Contenuto | Caricato |
|---|---|---|
| `public/data/manifest.json` | `formatVersion`, `dataVersion`, parametri usati, elenco dei file con byte e SHA-256 | all'avvio (piccolo) |
| `sources.json` | registro delle fonti | dal validatore e dai crediti |
| `openings.json.gz` | indice delle aperture | entrando in Esplora o Repertorio |
| `pos/00.json.gz` … `pos/ff.json.gz` | record delle posizioni, 256 secchi scelti con i primi 2 caratteri esadecimali di FNV-1a a 32 bit della chiave | quando serve la posizione (nessun indice da scaricare) |
| `rep/<livello>.json.gz` | alberi e proposte del livello | aprendo Repertorio |
| `piani.json.gz`, `corso.json.gz`, `puzzles/*` | vedi sopra | quando servono |

- I file sono **pre-compressi gzip** nella pipeline (intestazione senza data, quindi ripetibili). L'app li legge con `fetch` + `DecompressionStream('gzip')`, ma solo se i primi due byte sono `1f 8b` (se un server li avesse già decompressi, li legge direttamente).
- **Offline:** il service worker mette in precache app, motore e tutti i file di `public/data` (con revisioni dal manifest) dopo l'evento `load`, quando il browser è libero. Le schermate caricano solo i file che servono. Se l'utente va offline prima che il download sia finito, i contenuti mancanti mostrano "Dati non ancora scaricati" (IPOTESI di caso raro).

---

## 4. Pipeline dei dati (`scripts/`, solo durante lo sviluppo)

### 4.1 Regole comuni (`scripts/lib`)
- **Rete:** solo `lichess.org`, `explorer.lichess.ovh`, `database.lichess.org`, GitHub, npm. Un client HTTP con **una richiesta alla volta per host** (coda), pausa minima di 1 s tra richieste alle API di Lichess, timeout 30 s; su **429 attesa di 60 s**, poi raddoppio fino a 10 minuti, al massimo 5 tentativi; su 5xx ed errori di rete, stessi tentativi. User-Agent generico, senza dati personali né nome del progetto.
- **Cache** in `.cache/http/<host>/<sha1(url)>.json` con stato, data e intestazioni utili (mai `Authorization`). Le risposte 200 e 404 (404 = "non disponibile" per il cloud eval) si salvano e non si richiedono più. Opzione `--solo-cache` per lavorare senza rete.
- **Token** (solo se l'utente sceglie l'explorer): variabile d'ambiente `LICHESS_TOKEN`, letta solo dal client HTTP per l'host dell'explorer; mai scritta su disco, nei log o nei metadati; `.env` è in `.gitignore`. Il validatore cerca in `public/` e `data/` stringhe del tipo `lip_` e `Bearer` e fallisce se le trova.
- **Archivi grandi:** letti in streaming (`fetch` → `zlib.createZstdDecompress` → righe), filtrati al volo; si salvano solo gli estratti in `.cache/` (non committati).
- **Ripetibilità:** ordinamenti stabili, nessun numero casuale, Stockfish con `Threads 1`, `Hash 64`, `ucinewgame` prima di ogni posizione e `go nodes`. Ogni passo scrive un riepilogo in `reports/data/<passo>.json` (conteggi, fonti, tempi, scarti).

### 4.2 Passi

| Script (`npm run ...`) | Legge | Produce (in `.cache/` salvo dove indicato) |
|---|---|---|
| `data:aperture` | `chess-openings` a commit fissato, `data/manual/nomi-it.tsv` | indice aperture con chiavi EPD e UCI calcolate con chess.js |
| `data:frequenze` | `FrequencySource` (4.3) | indice delle frequenze per posizione e livello |
| `data:grafo` | aperture + frequenze | insieme delle posizioni da analizzare (4.4) |
| `data:valutazioni` | `EvalSource` (4.5) | `eval` e `threat` per ogni posizione dell'insieme |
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

**A. Opening Explorer (serve il token).** `GET https://explorer.lichess.ovh/lichess?variant=standard&fen=<FEN>&speeds=<speeds>&ratings=<fasce del livello>&since=<AAAA-MM>&until=<AAAA-MM>&moves=20&topGames=0&recentGames=0` con `Authorization: Bearer $LICHESS_TOKEN`. `topGames=0` e `recentGames=0` evitano di ricevere partite. Per i piani: `/masters?fen=...&moves=20&topGames=0`. Oggi senza token risponde 401 [FATTO, RESEARCH 2.A].
- Volume [STIMA]: 7.983 posizioni di Esplora × 5 livelli ≈ 40.000 richieste, più gli alberi e i figli: **50.000-90.000 richieste**. A una richiesta al secondo (il limite non è pubblicato: IPOTESI) sono **14-25 ore**, ripartibili grazie alla cache.
- Licenza delle risposte dell'API: non dichiarata (IPOTESI di uso lecito dei conteggi, RESEARCH 2.A).

**B. Archivi mensili di partite (piano B, senza token).** Fonte: `https://database.lichess.org/standard/lichess_db_standard_rated_<AAAA-MM>.pgn.zst` (CC0). L'explorer stesso è costruito da questi archivi [FATTO: "Input: ~2.4 TiB of monthly game dumps from https://database.lichess.org", [README](https://github.com/lichess-org/lila-openingexplorer)].
1. **Lettura in streaming** del mese più recente della finestra (nessun salvataggio del file). Per ogni partita si leggono `WhiteElo`, `BlackElo`, `TimeControl`, `Result`, `WhiteTitle`/`BlackTitle` e le prime 30 semimosse. **Stessi filtri dell'explorer** [FATTO, [pgn_to_parquet](https://raw.githubusercontent.com/lichess-org/lila-openingexplorer/main/src/pgn_to_parquet/mod.rs)]: si scartano partite con meno di 2 semimosse, senza risultato, con un BOT, senza rating. **Cadenza** = `base + 40 × incremento` secondi: ultraBullet < 30, bullet < 180, blitz < 480, rapid < 1500, classical < 21600 [FATTO, [Speed.scala](https://raw.githubusercontent.com/lichess-org/scalachess/master/core/src/main/scala/Speed.scala), [Clock.scala](https://raw.githubusercontent.com/lichess-org/scalachess/master/core/src/main/scala/Clock.scala)]. **Livello** = fascia della media dei due rating (3.3). Ogni partita tenuta diventa una riga compatta (livello, risultato, mosse SAN) in un estratto `.cache/archivio/<mese>.txt.gz`.
2. **Fine della lettura**: quando ogni livello ha almeno **2 milioni** di partite, oppure a fine file; se un livello resta sotto, si legge il mese precedente (al massimo 3 mesi). Si registrano byte letti, partite lette e tenute per livello, ETag e Last-Modified.
3. **Conteggio esatto** sull'estratto, una semimossa alla volta: una sequenza di mosse si conta solo se la sequenza "madre" ha almeno 20 partite (in tutti i livelli insieme). Poi chess.js calcola la chiave EPD una volta per sequenza (non per partita: chess.js impiega circa 75 µs per mossa [MISURATO], troppo per rigiocare ogni partita) e le sequenze con la stessa chiave si sommano (trasposizioni).

Stime per il piano B:
- **Dimensione:** il file di novembre 2026 pesa **30.885.485.643 byte** (circa 31 GB; Last-Modified 2026-12-02) [MISURATO con una richiesta HEAD].
- **Partite per mese:** circa 90-100 milioni [STIMA: una partita PGN con orologi è circa 2,2 KB, compressa con zstd circa 7 volte, quindi 300-340 byte → 31 GB / 320 B]. Quota nelle cadenze scelte e per livello: IPOTESI, misurata al primo passaggio.
- **Tempo:** limitato dal download. A 25 MB/s un mese si legge in circa 21 minuti, a 10 MB/s in circa 52 minuti; decompressione e lettura in Node circa 25-40 minuti per mese, in parallelo al download [STIMA]. Con 1-3 mesi: **1-3 ore**. L'estratto occupa circa 1-1,5 GB per mese (cancellabile dopo il conteggio).
- **Qualità rispetto all'explorer:** un mese è circa 1/12 della finestra di 12 mesi. Con 2 milioni di partite per livello, una posizione al 0,25% di copertura ha circa 5.000 partite se le mie mosse sono popolari (500 se le mie mosse sono giocate dal 10% della fascia): l'errore sulle frequenze (95%) è circa ±1,4 punti con 5.000 partite e ±4,4 con 500, piccolo rispetto alle soglie (3-10%). Le linee molto rare hanno meno dati e finiscono prima ("dati insufficienti"). Differenze: l'explorer esclude anche i giocatori segnalati dai moderatori (lista non pubblica, non replicabile) e conta tutta la finestra; i numeri non coincidono con quelli visibili su Lichess.
- **Cosa cambia rispetto a `CLAUDE.md`** (oggi: "mosse giocate e frequenze per fascia di rating: Opening Explorer di Lichess"): la riga diventerebbe "frequenze per fascia di rating calcolate dagli archivi mensili di partite di database.lichess.org (CC0), con le stesse fasce e gli stessi filtri dell'explorer". Senza `/masters`, la scheda "obiettivo e piani" userebbe le partite Lichess con media >= 2200 invece delle partite dei Maestri (VISION 3.2). **Decisione dell'utente.**

**Proposta di default [UTENTE]:** fonte **B** per tutte le frequenze (nessun segreto da gestire, licenza CC0 dichiarata, ripetibile, ore invece di giorni). Se l'utente fornisce il token, l'explorer serve solo per `/masters` (piani) e per un controllo a campione di 200 posizioni (differenza riportata in `reports/data/`).

### 4.4 Insieme delle posizioni da analizzare (`data:grafo`)
Unione di: (C1) tutte le posizioni delle linee di `chess-openings` (7.983); (C2) i nodi degli alberi delle chiavi candidate di ogni livello; (C3) le posizioni figlie di C1 raggiunte con mosse giocate almeno nel 10% delle partite di un livello e con almeno 50 partite (per fare un passo fuori dalle linee con nome in Esplora); (C4) le posizioni dopo gli errori frequenti dell'utente (3.10). **Tetto: 30.000 posizioni**; se superato, si riduce prima C3, poi il numero di chiavi candidate.

### 4.5 Valutazioni (`EvalSource`, in ordine di priorità)
1. **Archivio delle valutazioni** `lichess_db_eval.jsonl.zst` (CC0), letto **una volta** in streaming: si tengono solo le righe con chiave nell'insieme 4.4. Per ogni posizione si sceglie la valutazione con profondità massima tra quelle con abbastanza linee. Motivo: la documentazione del cloud eval indica l'archivio per le grandi quantità [FATTO, RESEARCH 2.B]. Dimensione non pubblicata (circa 17 GB secondo terzi: IPOTESI).
2. **Cloud eval** (`https://lichess.org/api/cloud-eval?fen=...&multiPv=5`, senza token) solo per aggiunte piccole: al massimo 500 posizioni per esecuzione.
3. **Stockfish in Node** (pool di 3 processi, full single-thread): `go nodes 2000000` con `MultiPV 3` dove muovo io, `MultiPV 1` altrove; se la profondità raggiunta è < 18, si raddoppiano i nodi una volta. 7,6 s per posizione con MultiPV 3 [MISURATO] → circa 2,5 s effettivi con 3 processi.
4. **`threat`** (cosa minaccia una mossa) si calcola solo per le posizioni delle linee spiegate dal coach e delle proposte: Stockfish sulla posizione con il tratto passato all'altro lato (casa en passant tolta; non si calcola se il lato che ha appena mosso dà scacco).
Accettazione: profondità >= 18; nelle posizioni in cui muovo io almeno 3 linee (o tutte le mosse legali); altrimenti si passa alla fonte successiva.

### 4.6 Tempi complessivi [STIMA]
Piano B: archivi 1-3 h + conteggio circa 0,5 h + archivio valutazioni 0,5-1,5 h + Stockfish per le posizioni mancanti (se il 20% di 30.000: circa 4 h) + puzzle circa 0,5 h + spiegazioni e bundle pochi minuti = **circa 7-10 ore**, eseguibili in background e ripartibili. Piano A: aggiungere 14-25 ore di richieste all'explorer.

---

## 5. Budget

| Voce | Limite | Come si misura |
|---|---|---|
| Primo caricamento (rete, schermata Benvenuto/Oggi) | <= 150 KB compressi tra HTML, CSS e JS; nessun dato scacchistico, nessun motore | `reports/build-size.json` scritto dopo `vite build` (test che fallisce oltre il limite) |
| Pezzo JS di una schermata | <= 50 KB compressi; scacchiera (Chessground + chess.js + codice) <= 60 KB, caricata quando serve | stesso report |
| Motore | 1,2 MB compresso (wasm) + 28 KB; caricato al primo uso, poi in precache | — |
| Lighthouse mobile (emulazione di telefono di fascia media, CPU rallentata 4 volte, 4G lento simulato) | Prestazioni >= 90, Accessibilità >= 90, LCP <= 2,5 s, TBT <= 200 ms, CLS <= 0,1 | `npm run lighthouse` |
| Avvio a caldo (app in cache) con CPU rallentata 4 volte | `performance.mark('app-pronta')` <= 1,5 s | test e2e con CDP `Emulation.setCPUThrottlingRate` |
| Apertura di una posizione dalla cache | <= 300 ms con CPU rallentata 4 volte | test e2e |
| Prima analisi del motore (avvio + 2 s) | <= 5 s, altrimenti "Analisi non disponibile" | test e2e |
| Dati in `public/data` | <= 25 MB compressi in totale; ogni file <= 5 MB; secchio `pos/` <= 80 KB; indice aperture <= 150 KB | validatore (fallisce oltre i limiti) |
| Spazio offline | <= 30 MB all'installazione (app + motore + dati); dati dell'utente <= 5 MB dopo un anno di uso quotidiano | somma del manifest; stima: 100 ripassi al giorno × 100 B × 365 = 3,6 MB |
| Repository | nessun file > 10 MB; `.cache/` mai committata; dati rigenerati non più di una volta per versione | controllo del code-reviewer |
| Pipeline completa | <= 12 ore sulla macchina di sviluppo, ripartibile | riepiloghi in `reports/data/` |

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
| V5 | **Repertori:** il validatore **ricostruisce ogni albero** con `core/repertoire` dai soli dati pubblicati e confronta tutto: una sola mia mossa per posizione, entro tolleranza, punizione = migliore del motore, mosse dell'avversario con frequenze reali della fascia e sopra le soglie, `reach`, classificazioni, metriche, proposte |
| V6 | **Spiegazioni:** markup valido; ogni `[[l:...]]` legale dalla sua posizione; ogni fatto ricalcolato e vero; ogni frase con una parola di giudizio ha un fatto; lunghezze: coach base 2-4 e approfondita 4-8 frasi, automatiche base 1-4 e approfondita 2-8; nessun nome di fonte nel testo |
| V7 | **Puzzle:** mosse legali dalla FEN; posizione mostrata = dopo la prima mossa; difficoltà ricalcolata; famiglie collegate esistenti; con `--profondo`, riga uguale all'archivio (`rowHash`) |
| V8 | **Piani:** fatti ricalcolati dalle statistiche dell'insieme di riferimento |
| V9 | **Corso:** nel bundle solo lezioni approvate; esempi validi e controlli (`matto`, `stallo`, ...) veri con chess.js; esercizi con puzzle esistenti del tema dichiarato |
| V10 | **Principi e lessico:** ogni principio usato esiste e ha una funzione di controllo; ogni voce del glossario corrisponde a un nome dell'archivio |
| V11 | **Segreti e budget:** nessun token (`lip_`, `Bearer`) nei file; limiti di dimensione della sezione 5 |

Uscita: totale controllato e scarti per tipo, ciascuno con file, identificativo e motivo, anche in `reports/validate.json`. Tempo atteso: pochi minuti (circa 1 milione di mosse da rigiocare a 75 µs).

---

## 7. Rischi e alternative

| Rischio | Cosa si fa |
|---|---|
| Nessun token Lichess (explorer 401) | Piano B (4.3), già proposto come default |
| Explorer lento o 429 frequenti | Una richiesta alla volta, attesa di 60 s e poi raddoppio, cache e ripartenza; se la velocità misurata nella prima ora è sotto 0,5 richieste/s, si passa al piano B |
| database.lichess.org lento o irraggiungibile | Misura iniziale (primi 200 MB: velocità e partite per MB). Se troppo lento: si legge solo una parte del mese (il campione resta registrato), si abbassa l'obiettivo a 1 milione di partite per livello, o si usa l'explorer con token |
| Partite di un livello troppo poche (es. livello 1 o 5) | Si leggono fino a 3 mesi; se ancora poche, le linee di quel livello finiscono prima ("dati insufficienti") |
| Archivio delle valutazioni troppo grande o lento | Stockfish in Node sulle sole posizioni necessarie (tetto 30.000 × 2,5 s = circa 21 ore al massimo, quindi si riduce l'insieme 4.4); in alternativa il binario ufficiale di Stockfish da GitHub (GPL-3.0, solo per lo sviluppo, più veloce: IPOTESI) |
| Cloud eval non raggiungibile o 404 | Valutazione dall'archivio o da Stockfish locale; 404 è salvato come "non disponibile" |
| Stockfish lite troppo lento sugli Android | Le confutazioni degli errori frequenti sono precalcolate; dal vivo tempo più breve; oltre 5 s "Analisi non disponibile" |
| `.wasm` servito con tipo MIME sbagliato da GitHub Pages | IPOTESI da provare dopo la pubblicazione; il service worker lo serve dalla cache; alternativa: caricare il wasm come `ArrayBuffer` |
| Pochi puzzle con `OpeningTags` riconosciuti | Misura nella pipeline; per le aperture senza puzzle, "Nessun puzzle con questi filtri"; i puzzle per tema restano disponibili |
| Dati oltre il budget | Prima si riducono le posizioni C3, poi le spiegazioni approfondite automatiche fuori dalle proposte (generate nel browser con gli stessi modelli e fatti), poi le chiavi candidate |
| `ts-fsrs` si comporta diversamente nel browser | Test unitari nello stesso ambiente; l'interfaccia `Scheduler` permette SM-2 scritto in casa |
| `chess-openings` cambia | Commit fissato nella fonte; aggiornamento solo con una nuova versione dei dati |
| Persistenza negata da Chrome | Stato mostrato senza promesse; promemoria del backup |
| Licenze non verificate (risposte dell'explorer, partite Masters) | Piano B usa solo archivi CC0; dai Masters solo conteggi aggregati |

---

## 8. Ordine di costruzione suggerito (per il BACKLOG)

| # | Modulo | Dipende da | Chi |
|---|---|---|---|
| 1 | Struttura del progetto: Vite + Preact + TS, script npm (anche `validate` e `lighthouse` minimi), `.gitignore`, `LICENSES.md`, test dei confini | — | frontend-dev / release-engineer |
| 2 | `core/chess` (chiave EPD, SAN italiana, materiale, fatti statici, principi) e `core/model` (tipi e schemi) | 1 | data-engineer |
| 3 | `scripts/lib`: client HTTP con cache e limiti, lettura zstd in streaming, registro fonti, pool di Stockfish | 1 | data-engineer |
| 4 | Misure di fattibilità: velocità di download e partite per MB (primi 200 MB), tag dei puzzle riconosciuti, dimensione dell'archivio valutazioni (richiesta HEAD) | 3 + decisione dell'utente sulla fonte | data-engineer |
| 5 | `data:aperture` + bozza del glossario italiano | 2, 3 | data-engineer, coach-writer |
| 6 | `data:frequenze` (fonte scelta) | 4, 5 | data-engineer |
| 7 | `core/repertoire` (copertura, inclusione, mia mossa, metriche, proposte) con test | 2 | trainer-dev |
| 8 | `data:grafo` + `data:valutazioni` | 6, 7 | data-engineer |
| 9 | `core/explain` (markup, fatti, verifica, modelli di frase) + `validate` V1-V6 | 2 | data-engineer + chess-validator |
| 10 | `data:repertori`, `data:piani`, `data:spiegazioni`, `data:bundle` (prima versione dei dati pubblicati) | 7, 8, 9 | data-engineer |
| 11 | Scacchiera (`board`) | 1, 2 | board-dev |
| 12 | Motore nel browser (`engine`) | 1 | board-dev |
| 13 | `storage` (IndexedDB, backup, persist) e `core/srs` | 1, 2 | trainer-dev |
| 14 | Guscio dell'app: router, navigazione, temi, primo avvio, impostazioni, crediti, PWA | 1 | frontend-dev |
| 15 | `trainer` (impara, ripassa, errori con confutazione, fuori repertorio, statistiche) | 7, 11, 12, 13 | trainer-dev |
| 16 | Schermate Esplora, Scheda apertura, Posizione | 10, 11, 14 | frontend-dev |
| 17 | Schermate Repertorio e Allenamento, Oggi, Statistiche | 15, 16 | frontend-dev |
| 18 | `data:puzzle` + `validate` V7 + modulo e schermata Puzzle | 3, 11, 14 | data-engineer, puzzle-dev |
| 19 | Spiegazioni del coach-writer per le linee principali delle proposte | 10 | coach-writer + chess-validator |
| 20 | Corso: testi in `docs/CORSO_DA_APPROVARE.md`, modulo e schermata, `validate` V9 | 18 | coach-writer, puzzle-dev |
| 21 | Budget, Lighthouse, workflow di pubblicazione (solo da `main`), collaudo finale | tutti | release-engineer, qa-tester |

I passi 11-14 possono procedere in parallelo ai passi 3-10 (al massimo 3 agenti insieme). Per sbloccare le schermate prima dei dati completi, il passo 10 può produrre un **lotto ridotto ma reale** (es. un livello e due aperture) con la stessa pipeline: mai dati scritti a mano.

---

## 9. Decisioni aperte
Le voci segnate [UTENTE] (fonte delle frequenze e insieme di riferimento dei piani, cadenze e finestra, livelli e soglie di copertura, tolleranza e regola della mia mossa, approvazione di glossario e principi) sono in `docs/DECISIONS.md` con il default in uso e il segno **DA RIVEDERE**.
