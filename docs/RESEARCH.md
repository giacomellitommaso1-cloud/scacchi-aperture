# Ricerca

Compilata dal researcher il 2026-12-17. Ogni affermazione ha il suo link.

Legenda: **[FATTO]** letto in documentazione ufficiale o nel codice sorgente; **[OSSERVATO]** verificato con una richiesta di prova fatta oggi; **[STIMA]** numero ricavato o approssimato, con il metodo; **[IPOTESI]** non verificato; **[INDIZIO]** forum, blog o riassunto di terzi (da non usare come base per decisioni senza conferma).

Limiti della ricerca (ambiente): sono raggiungibili solo GitHub, npm, lichess.org (con restrizioni), explorer.lichess.ovh e database.lichess.org. Non erano raggiungibili `explorer.lichess.org`, `docs.github.com`, `web.dev`, `developer.mozilla.org`, `huggingface.co`, `listudy.org`, `support.chess.com`, `publish.obsidian.md`, `super-memory.com`. Le pagine `lichess.org/api` e il blog di Lichess rispondevano 403 al lettore web usato: per l'API ho quindi letto le specifiche OpenAPI ufficiali nel repository `lichess-org/api`.

---

## 0. Sintesi per l'architetto (fatti che contano)

1. **L'Opening Explorer richiede autenticazione.** Una richiesta senza token a `explorer.lichess.ovh` ha risposto **401 Unauthorized** [OSSERVATO]. Le specifiche ufficiali dichiarano la sicurezza OAuth2 per `/lichess`, `/masters`, `/player` [FATTO]. Serve un token personale Lichess (senza permessi particolari, secondo progetti di terzi [INDIZIO]) usato **solo durante lo sviluppo, mai nell'app e mai nel repository**. Il cloud eval invece funziona senza token [FATTO + OSSERVATO].
2. **Stockfish su GitHub Pages:** le versioni multi-thread richiedono gli header COOP/COEP, che GitHub Pages non permette di impostare. La versione **lite single-thread** (circa 1,7 MB) non li richiede. Per la rete forte (circa 94 MB) c'è anche il limite di 100 MB per file su GitHub (vedi sezione F).
3. **Scacchiera:** Chessground (GPL-3.0-or-later, circa 10 KB gzip, tocco e trascinamento, frecce) è compatibile con il progetto GPL-3.0. Pezzi `cburnett` GPLv2+ compatibili.
4. **Archivi:** puzzle CC0, valutazioni CC0, aperture CC0. Le dimensioni dei file non sono scritte sulla pagina ufficiale (non verificate).

---

## 1. App simili (idee descritte con parole mie)

Premessa: i siti delle app (Chessable, Listudy, Chessbook) non erano raggiungibili; quanto segue viene da risultati di ricerca, quindi sono tutti **[INDIZIO]** salvo dove indicato. Le valutazioni "bene/male" sono mie ipotesi di progetto, non fatti.

### 1.1 Come applicano la ripetizione dilazionata
- **Chessable:** la pagina di assistenza ufficiale dice che, raggiunto il livello 8 per una mossa, il quiz non ricompare per molto tempo se si continua a rispondere bene ([assistenza Chess.com/Chessable](https://support.chess.com/en/articles/10319267-when-will-the-variations-be-ready-for-my-review), citata dai risultati di ricerca, non letta direttamente). Un testo scritto da un utente parla di un primo ripasso dopo circa 4 ore per mosse nuove o sbagliate ([blog utente su Lichess](https://bn.lichess.org/@/mainsequence/blog/how-to-use-chessable-when-studying-openings/o1tKSyfA)). Tabella esatta degli intervalli: **non trovata**.
  - Idea: l'unità è la **singola mossa** del repertorio (una posizione, una risposta attesa), con livelli che allungano l'intervallo; un errore riporta la mossa a un ripasso breve e mostra di nuovo la risposta giusta ([recensione su Lichess](https://lichess.org/@/CheckRaiseMate/blog/how-to-learn-an-opening-in-2023-part-2/X3mIfzpD), [INDIZIO]).
- **Chessbook:** la descrizione ufficiale nell'App Store dice che usa la ripetizione dilazionata, trova buchi nel repertorio e gestisce le trasposizioni ([App Store](https://apps.apple.com/us/app/chessbook/id6466343415)). Un recensore dice che tiene traccia delle mosse sbagliate e le richiede presto, mentre chiede meno spesso quelle giuste ([recensione su Lichess](https://en.lichess.org/ublog/B3xp08nE/redirect)). Algoritmo esatto: **non trovato**.
- **Listudy:** il blog ufficiale dice che le aperture si imparano giocando contro il proprio repertorio e che con il tempo ogni scheda si ripete solo ogni alcuni giorni ([blog Listudy, frammenti tradotti](https://listudy.org/tr/blog/spaced-repetition-for-chess)). Dettagli su scatole e intervalli: **non trovati**.
- **Lichess:** non ho trovato un allenatore di aperture a ripetizione dilazionata ufficiale. **[IPOTESI]** che non esista; non verificato.

### 1.2 Spunti di progetto (ipotesi mie, non fatti)
- **[IPOTESI]** Unità di ripasso = coppia (posizione, mia mossa del repertorio). La posizione si raggiunge giocando le mosse dell'avversario, pesate per frequenza: coerente con la VISION.
- **[IPOTESI]** Errore = rimettere la carta in ripasso breve, ma solo dopo aver mostrato la confutazione del motore e la mossa giusta (la VISION lo richiede).
- **[IPOTESI]** Rischi comuni da evitare: coda di ripasso troppo lunga dopo giorni di pausa (serve un tetto giornaliero), schermate piccole con scacchiera sacrificata dai pannelli, spiegazioni uguali per ogni mossa. Non ho misurazioni a supporto.

---

## 2. Fonti di dati e licenze

### 2.A Opening Explorer di Lichess

**Host ed endpoint.** [FATTO] La specifica ufficiale dice: "The hostname for these endpoints is `explorer.lichess.org` and not `lichess.org`" ([lichess-api.yaml](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/lichess-api.yaml)). Endpoint: `/lichess`, `/masters`, `/masters/pgn/{gameId}`, `/player`, `/broadcasts` (stessa specifica). Il codice è [lichess-org/lila-openingexplorer](https://github.com/lichess-org/lila-openingexplorer), licenza **AGPL-3.0** (solo il software, non i dati). Nota: l'ambiente del team consente `explorer.lichess.ovh`, non `explorer.lichess.org`; `.ovh` ha risposto (401) [OSSERVATO]. Se `.ovh` e `.org` siano equivalenti per sempre: **non verificato**.

**Autenticazione.**
- [FATTO] Le specifiche di `/lichess`, `/masters` e `/player` indicano "Security: OAuth2" ([lichess.yaml](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/tags/openingexplorer/lichess.yaml), [masters.yaml](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/tags/openingexplorer/masters.yaml), [player.yaml](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/tags/openingexplorer/player.yaml)). Il cloud eval, al contrario, ha lista di sicurezza vuota ([api-cloud-eval.yaml](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/tags/analysis/api-cloud-eval.yaml)).
- [OSSERVATO, 2026-12-17] `GET https://explorer.lichess.ovh/lichess?fen=...` senza token: **401 Unauthorized**.
- [FATTO] Cronologia: nel [problema #19610 di lila](https://github.com/lichess-org/lila/issues/19610), a fine febbraio 2026 il servizio rispondeva 429 a tutti; un membro dello staff scrive che "an authentication token will be required to identify who is behind the request" e il 3 marzo 2026 rimanda a un articolo del blog Lichess intitolato "The opening explorer now requires authentication". Non sono riuscito a leggere l'articolo (blog Lichess non raggiungibile): quindi la data esatta e il testo ufficiale sono **non verificati**.
- [INDIZIO] Progetti di terzi indicano di creare un token personale su `lichess.org/account/oauth/token`, senza permessi (scope), e di inviarlo come `Authorization: Bearer <token>` ([esempio](https://github.com/aaweaver-actuary/tempo/issues/3), [note di Nibbler](https://newreleases.io/project/github/rooklift/nibbler/release/v2.5.4) - quest'ultimo non raggiungibile dal mio ambiente, citato da un risultato di ricerca). Come ottenere/rinnovare il token: [pagina ufficiale dell'API](https://lichess.org/api) (non leggibile da me).
- Implicazione [IPOTESI]: lo script di preparazione dati legge il token da una variabile d'ambiente; nessun token nel repository; l'app finita non chiama l'explorer.

**Parametri.** [FATTO, da lichess.yaml e masters.yaml linkati sopra]
- Comuni: `fen` (X-FEN/EPD), `play` (mosse UCI separate da virgole, giocate da `fen`; necessario per ottenere il nome dell'apertura se `fen` non coincide esattamente con una posizione nominata), `since` / `until` (`YYYY-MM` o `YYYY`; default `1952-01` e `3000-12`), `moves` (default 12), `topGames`.
- `/lichess`: `variant` (default `standard`), `speeds` (ultraBullet, bullet, blitz, rapid, classical, correspondence; [Speed.yaml](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/schemas/Speed.yaml)), `ratings`, `recentGames` (default 4, massimo 4 o 8 a seconda della richiesta), `topGames` (default e massimo 4), `history` (booleano).
- **Fasce di rating esatte** di `/lichess`: `0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500`. "Each group runs from its value up to the next group": `0` copre 0-999, `2500` copre 2500 e oltre. Si possono combinare più valori (esempio ufficiale: `ratings=2200,2500`).
- `/masters`: nessun filtro di rating o velocità; `topGames` default 15, massimo 15.
- `/player` (risposta in JSON a righe, in streaming; 503 se la coda di indicizzazione è piena): `player`, `color`, `modes`, `recentGames` ecc. Non serve al progetto (**[IPOTESI]**).

**Risposta.** [FATTO, [OpeningExplorerLichess.yaml](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/schemas/OpeningExplorerLichess.yaml), [OpeningExplorerOpening.yaml](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/schemas/OpeningExplorerOpening.yaml)]: oggetto con `opening` (`{eco, name}` oppure `null`), `white`, `draws`, `black` (conteggi della posizione), `moves[]` (ognuna con `uci`, `san`, `averageRating`, `white`, `draws`, `black`, `game`, `opening`), `topGames[]`, `recentGames[]`, `history[]` opzionale. Errore 400 con testo semplice per mosse o parametri non validi.

**Limiti di frequenza.** [FATTO] Regole generali dell'API: "All requests are rate limited using various strategies", "Only make one request at a time", su 429 attendere un minuto, "in most cases" sufficiente ([lichess-api.yaml](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/lichess-api.yaml)). Un limite numerico specifico per l'explorer: **non pubblicato** (il README del server cita solo ~150 richieste/s di picco in produzione: [lila-openingexplorer](https://github.com/lichess-org/lila-openingexplorer)). Con il token, una prova di un utente ha dato 429 e poi 200 durante il disservizio di febbraio 2026 ([#19610](https://github.com/lichess-org/lila/issues/19610)).

**Licenza e condizioni d'uso dei dati.**
- Partite Lichess: gli archivi mensili di database.lichess.org sono CC0 ("for research, commercial purpose, publication, anything you like": [database.lichess.org](https://database.lichess.org/)). L'explorer è costruito su quelle partite, ma **non ho trovato un testo ufficiale che dichiari la licenza delle risposte dell'API** → **[IPOTESI]** che le statistiche aggregate (conteggi) siano utilizzabili; è un punto legale da confermare, a basso rischio perché l'app incorpora solo conteggi e non partite.
- Database Masters: il README del server dice solo "a database of master games" senza fonte ([README](https://github.com/lichess-org/lila-openingexplorer)). [INDIZIO] L'annuncio originale dell'explorer attribuisce la collezione iniziale a Tony Rotella ([blog Lichess](https://lichess.org/blog/Vs0xMTAAAD4We4Ey/opening-explorer), via risultato di ricerca) e una pagina di riepilogo parla di partite OTB di giocatori FIDE 2200+ dal 1952. **Fonte e condizioni d'uso delle partite Masters: non verificate.** Implicazione: usare dai Masters solo conteggi e mosse aggregate, mai testi di partite o PGN.

### 2.B Cloud eval
- Endpoint `GET https://lichess.org/api/cloud-eval` [FATTO]: parametri `fen` (obbligatorio, X-FEN), `multiPv` (default 1, fino a 5 varianti), `variant`. Descrizione ufficiale: restituisce la valutazione in cache se disponibile; "Opening positions are more likely to be cached"; "The database holds about 320 million positions"; pensato per poche posizioni alla volta, per quantità grandi usare l'archivio delle valutazioni ([api-cloud-eval.yaml](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/tags/analysis/api-cloud-eval.yaml)).
- Risposta [FATTO, [CloudEval.yaml](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/schemas/CloudEval.yaml)]: `depth`, `fen`, `knodes`, `pvs[]` con `moves` (UCI; l'arrocco è re-su-torre) e `cp` (centipawn dal punto di vista del Bianco) oppure `mate`. 404 con `{"error": ...}` se la posizione non c'è.
- Autenticazione: nessuna [FATTO]. [OSSERVATO] Una richiesta (posizione dopo 1.e4, `multiPv=2`) ha risposto con profondità 60, circa 119.000 nodi riportati, +22 cp e +27 cp per le due linee. Header `Access-Control-Allow-Origin: *` nella specifica.
- Copertura: **[IPOTESI]** buona nelle aperture frequenti, vuota in posizioni rare; va misurata sulle posizioni del repertorio durante lo sviluppo. Limiti numerici di frequenza: non pubblicati (valgono le regole generali, una richiesta alla volta).
- Licenza dei dati del cloud eval: **non dichiarata nella specifica**; l'archivio di massa delle valutazioni è CC0 (vedi 2.C). **[IPOTESI]** che valga lo stesso.

### 2.C Archivi di database.lichess.org (pagina: [database.lichess.org](https://database.lichess.org/))
- **Licenza:** tutti gli export sono CC0 [FATTO].
- **Valutazioni** `lichess_db_eval.jsonl.zst`: "418,731,891 chess positions evaluated with Stockfish" (conteggio letto oggi dalla pagina; un risultato di ricerca riportava un conteggio inferiore per una versione precedente, quindi il numero cambia nel tempo). Formato [FATTO]: JSON, una posizione per riga; `fen` più elenco `evals`, ciascuna con `knodes`, `depth`, `pvs` (ognuna con `cp` o `mate` e `line` in UCI Chess960). **Dimensione: non riportata sulla pagina.** [STIMA/INDIZIO] uno strumento di terzi dichiara circa 17 GB scaricati ([stockpile](https://pkg.go.dev/github.com/discochess/stockpile)); non confermato. Implicazione: **non scaricare**; per le nostre posizioni (migliaia) bastano cloud eval + Stockfish locale.
- **Puzzle** `lichess_db_puzzle.csv.zst`: "6,217,718 chess puzzles, rated, and tagged" (conteggio letto oggi). Colonne [FATTO]: `PuzzleId, FEN, Moves, Rating, RatingDeviation, Popularity, NbPlays, Themes, GameUrl, OpeningTags, DailyDate`. **Dimensione del file: non riportata**; **[IPOTESI]** nell'ordine di centinaia di MB compressi (da verificare con una richiesta HEAD o con `zstd -l` al momento di usarlo; il mio ambiente non permette di eseguire comandi).
  - **Regola della posizione:** [FATTO] il FEN è la posizione *prima* della mossa dell'avversario; si applica la prima mossa di `Moves` per ottenere la posizione da mostrare; la seconda mossa è l'inizio della soluzione. Tutte le mosse del giocatore sono "only moves", tranne nei matti in 1 dove vale qualsiasi matto.
  - **Temi** (elenco ufficiale in [puzzleTheme.xml](https://raw.githubusercontent.com/lichess-org/lila/master/translation/source/puzzleTheme.xml), chiavi verificate): `hangingPiece`, `fork`, `pin`, `skewer`, `discoveredAttack`, `mateIn1`, `mateIn2`, `mateIn3`, `trappedPiece`, `opening`, `middlegame`, `endgame`, `short`, `long`, `veryLong`, `oneMove`, `advantage`, `crushing`, `equality`, `sacrifice`, `defensiveMove`, `quietMove`, e molti altri (matti con nome, `attraction`, `deflection`, `xRayAttack`...).
  - **OpeningTags:** [FATTO] "The OpeningTags field is only set for puzzles starting before move 20", e l'elenco delle aperture è quello di `lichess-org/chess-openings`. [INDIZIO] anteprime di dataset di terzi mostrano nomi con trattini bassi (es. `French_Defense_Other_variations`), ma il formato esatto e la regola con cui si assegna il tag **non sono documentati** in ciò che ho potuto leggere (il README di [lichess-puzzler](https://github.com/ornicar/lichess-puzzler), AGPL-3.0, non lo spiega). **Quanti puzzle hanno il tag: non verificato** (richiede di scaricare il file; compito di sviluppo). Implicazione: il filtro "puzzle per apertura" va validato contro i nomi di `chess-openings` con una misura sui dati.
- **`lichess-org/chess-openings`** ([repository](https://github.com/lichess-org/chess-openings)): licenza **CC0-1.0**. File sorgente `a.tsv`...`e.tsv` con intestazione e colonne `eco`, `name`, `pgn` (esempio letto: `A00  Amar Opening: Paris Gambit  1. Nh3 d5 2. g3 e5 3. f4` in [a.tsv](https://raw.githubusercontent.com/lichess-org/chess-openings/master/a.tsv)). Con `make` (Python + `pip install chess`) si produce `dist/` con due colonne in più: `uci` ed `epd` (FEN senza contatori; il campo en passant solo se legale). **FEN/EPD è quindi disponibile solo nei file generati**, non nei sorgenti. Numero di righe: non dichiarato; [STIMA] circa 1.000 righe per file (valutazione a vista di `a.tsv`), quindi qualche migliaio in totale; da contare al momento dell'importazione. Esiste anche una versione Parquet su Hugging Face (non raggiungibile).

---

## 3. Motore nel browser (Stockfish WASM)

- **Pacchetto `stockfish` (nmrugg):** versione più recente **19.0.2** del 2026-12-10, licenza GPL-3.0, descrizione "The Stockfish chess engine in Web Assembly (WASM)" ([registro npm](https://registry.npmjs.org/stockfish)). Dimensione scompattata del pacchetto: 205.117.548 byte, 15 file ([npm 19.0.2](https://registry.npmjs.org/stockfish/19.0.2)).
- **Varianti** [FATTO, [README](https://raw.githubusercontent.com/nmrugg/stockfish.js/master/README.md)]:

| Variante | File | Dimensione | Header COOP/COEP |
|---|---|---|---|
| Full multi-thread | `stockfish-19.js` + `.wasm` | circa 94 MB | sì |
| Lite multi-thread | `stockfish-19-lite.js` + `.wasm` | circa 1,6 MB | sì |
| Lite single-thread | `stockfish-19-lite-single.js` + `.wasm` | circa 1,7 MB | no |
| ASM-JS | `stockfish-19-asm.js` | circa 3 MB | no (molto lento e debole) |

  Il README raccomanda la lite single-thread per la maggior parte dei progetti. Il README dice che le versioni lite "use a much smaller neural network, so they are far smaller and quite a bit weaker" (non usa il termine NNUE). Android e iOS 16+ sono tra le piattaforme supportate. Uso nel browser: un `Worker` con comandi UCI; il file `.wasm` accanto al `.js`, servito come `application/wasm`. Licenza: motore GPL-3.0, resto MIT.
  - Una variante "full" richiede il thread multipli solo per la velocità: **[IPOTESI]** non verificata che la full funzioni senza header (un risultato di ricerca la descrive come funzionante a un thread senza CORS, ma è un [INDIZIO]).
- **Pacchetto di Lichess:** `@lichess-org/stockfish-web`, GPL-3.0; compila Stockfish 19 con rete piccola (`sf_19_smallnet`), `sf_19` e uno sviluppo ([repository](https://github.com/lichess-org/lila-stockfish-web)). Dimensioni dei file NNUE e requisiti di SharedArrayBuffer: non indicati in quella pagina. Alternativa possibile; da valutare solo se la lite nmrugg non basta.
- **SharedArrayBuffer / COOP-COEP:** i build multi-thread richiedono `Cross-Origin-Opener-Policy: same-origin` e `Cross-Origin-Embedder-Policy: require-corp` ([README](https://raw.githubusercontent.com/nmrugg/stockfish.js/master/README.md)). Su GitHub Pages: vedi sezione F.
- **Prestazioni su telefoni Android:** **non trovato alcun dato affidabile** (nessun nodi/secondo pubblicato per stockfish.js lite su telefoni; vedi risultati e consigli in [TalkChess](https://talkchess.com/viewtopic.php?p=983567), [INDIZIO] su app native). **[IPOTESI]** la lite single-thread basta per analizzare una confutazione di poche mosse in qualche secondo. Va misurata con un test (`go movetime 3000`, leggere `nps`) su un telefono reale; compito di sviluppo. La Specifica deve prevedere analisi con profondità/tempo fisso e "analisi non disponibile" se scade.
- **Licenza:** Stockfish è GPL-3.0 ([Copying.txt](https://github.com/official-stockfish/Stockfish/blob/master/Copying.txt)); compatibile con il progetto GPL-3.0.

---

## 4. Archiviazione nel browser

- **Quota in Chrome:** "an origin can store up to 60% of the total disk size in both persistent and best-effort modes" (80% totale per il browser) ([MDN, quote ed eliminazione](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/api/storage_api/storage_quotas_and_eviction_criteria/index.md)).
- **Quando i dati vengono cancellati:** in modalità "best-effort" i dati restano finché l'origine è sotto quota e c'è spazio, e sotto pressione di spazio il browser elimina prima le origini usate meno di recente; in modalità persistente "only evicted, or deleted, if the user chooses to" ([MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/api/storage_api/storage_quotas_and_eviction_criteria/index.md)). La ricerca del team Chrome citata da Google dice che i dati vengono "very rarely" cancellati in automatico ([articolo Chrome](https://raw.githubusercontent.com/GoogleChrome/web.dev/main/src/site/content/en/blog/persistent-storage/index.md)). L'utente può sempre cancellare i dati dal sito o dalle impostazioni; questo vale **anche** per i dati persistenti: **[IPOTESI]** coerente con le fonti, non testata → per questo il backup esportabile è necessario.
- **`navigator.storage.persist()` in Chrome:** nessuna finestra di richiesta; Chrome decide da solo con tre indicatori: livello di coinvolgimento del sito, se è stato installato o aggiunto ai preferiti, se ha il permesso di notifiche; un rifiuto si può ritentare e viene rivalutato con gli stessi criteri ([articolo Chrome](https://raw.githubusercontent.com/GoogleChrome/web.dev/main/src/site/content/en/blog/persistent-storage/index.md)). In Firefox compare una richiesta all'utente ([MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/api/storage_api/storage_quotas_and_eviction_criteria/index.md)). Implicazione: chiamare `persist()` dopo l'installazione e dopo alcune sessioni, e mostrare lo stato reale (concessa o no) senza promettere.
- **Effetto dell'installazione sulla schermata Home:** MDN dice che un sito salvato come app sulla Home "uses the same origin quota" del sito nel browser ([MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/api/storage_api/storage_quotas_and_eviction_criteria/index.md)); l'installazione è inoltre uno degli indicatori per ottenere `persist()` (articolo Chrome sopra). Cosa cambia sul comportamento di cancellazione automatica nell'app installata oltre a questo: **non verificato**.
- **Safari/iOS (per completezza):** i dati creati da script possono essere eliminati dopo sette giorni senza interazione, con le protezioni anti-tracciamento attive (stessa pagina MDN). Fuori dal primo obiettivo (Android).
- **Quale archivio:** l'archiviazione (IndexedDB, Cache Storage del service worker) dipende dalla stessa quota di origine: **[IPOTESI]** non ho verificato differenze tra le due.

---

## 5. Ripetizione dilazionata

### 5.1 SM-2 e FSRS a confronto
- **SM-2:** algoritmo SuperMemo 2; la documentazione di Anki lo chiama "legacy SuperMemo 2 (SM-2) algorithm" ([manuale Anki](https://raw.githubusercontent.com/ankitects/anki-manual/main/src/deck-options.md)). Il testo originale di Wozniak non era raggiungibile; le formule (fattore di facilità, intervalli moltiplicativi) quindi **non verificate qui**. **[IPOTESI]** (conoscenza generale): semplice, pochi parametri, nessun ottimizzatore.
- **FSRS:** deriva dal modello DSR (difficoltà, stabilità, recuperabilità); stima la probabilità di ricordare e programma il ripasso per un livello di ritenzione desiderato ([repository FSRS](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler)). Il manuale di Anki lo presenta come alternativa a SM-2 che stima meglio l'oblio; a ritenzione desiderata più bassa si fanno molti meno ripassi ma si dimentica di più; l'ottimizzazione dei parametri richiede un certo numero di ripassi (sotto "alcune centinaia" l'adattamento è meno affidabile) ([manuale Anki](https://raw.githubusercontent.com/ankitects/anki-manual/main/src/deck-options.md)). Con i parametri predefiniti non serve storico.
- **Confronto misurato:** il benchmark pubblico ([srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark)) confronta le versioni FSRS tra loro e con altri modelli su circa 350 milioni di ripassi di quasi 10.000 collezioni, ma **non riporta SM-2**: quindi un confronto numerico FSRS contro SM-2 da fonte verificata **non l'ho trovato**. Sulle versioni FSRS: FSRS-6 ha errore (log loss) 0,3460, FSRS-5 0,3561, FSRS v4 0,3726, a fronte di 0,3945 della media di riferimento (stessa pagina). I dati sono carte di testo (Anki): **[IPOTESI]** che il comportamento sulle mosse di apertura sia simile, non verificato.
- **Libreria `ts-fsrs`:** licenza **MIT**, versione 6.0.1, 847.585 byte scompattati, una dipendenza runtime (`@open-spaced-repetition/srs-kit`), moduli ES/CJS/UMD ([npm](https://registry.npmjs.org/ts-fsrs/latest)). Il README indica `engines` Node.js >= 24 per la versione 6 (riguarda l'ambiente di build/test, non il browser; **[IPOTESI]** non verificato che funzioni identico nel browser: da provare). Il modello FSRS predefinito è FSRS-7; API: `await DefaultScheduler()`, `newCard()`, `preview()`, `review()` con voti Again/Hard/Good/Easy; opzioni `desiredRetention`, `learningSteps`, `enableFuzz`, `enableShortTerm` ([README](https://github.com/open-spaced-repetition/ts-fsrs), [README del pacchetto](https://raw.githubusercontent.com/open-spaced-repetition/ts-fsrs/main/packages/fsrs/README.md)). Dimensione del pacchetto minimizzato per il browser: **non dichiarata**.
- Un'implementazione di SM-2 si può scrivere in poche righe; **[IPOTESI]** il costo di mantenerla è basso, ma richiede di leggere la specifica originale (non raggiungibile).
- **Formato dati per la sincronizzazione futura:** il README dice di salvare sia `result.card` sia `result.revlog` ad ogni ripasso (stesso README del pacchetto). Il registro dei ripassi permette di cambiare algoritmo o riallenare i parametri in seguito [IPOTESI di progetto, coerente con questa indicazione].

---

## 6. Scacchiera, pezzi, chess.js (punto E)

| Libreria | Licenza | Note | Fonte |
|---|---|---|---|
| **Chessground** 9.2.1 | GPL-3.0-or-later | Nessuna dipendenza; senza logica scacchistica; circa 10 KB gzip (31 KB non compresso); supporto tocco completo (touchstart/move/end), trascinamento (distanza minima, fantasma), mossa a due tocchi e premove; frecce e cerchi SVG; animazioni; layout fluido | [npm](https://registry.npmjs.org/chessground/latest), [README](https://github.com/lichess-org/chessground) |
| cm-chessboard 8.15.8 | MIT (versioni visibili) | Non ho letto il README; funzioni non verificate | [npm](https://registry.npmjs.org/cm-chessboard) |
| react-chessboard 5.12.4 | MIT (versioni visibili) | Solo per React; funzioni non verificate | [npm](https://registry.npmjs.org/react-chessboard) |
| **chess.js** 1.4.0 | BSD-2-Clause | Ultima versione del 2025-06-14; 723.850 byte scompattati; logica di gioco (mosse legali, FEN, PGN) | [npm](https://registry.npmjs.org/chess.js/latest) |

- Il README di Chessground avverte che usarlo in un sito rende l'opera combinata distribuibile solo sotto GPL, con il codice sorgente disponibile: coerente con la scelta GPL-3.0 del progetto ([README](https://github.com/lichess-org/chessground)).
- **Compatibilità licenze** [STIMA, ragionamento mio, non un parere legale]: MIT e BSD-2 sono permissive e di norma si combinano con la GPL-3.0; GPL-2.0-or-later ("GPLv2+") può essere usata sotto GPL-3.0; AGPL-3.0 è combinabile con GPL-3.0 per il §13 della licenza (testo della GPL in [Copying.txt di Stockfish](https://github.com/official-stockfish/Stockfish/blob/master/Copying.txt)). Va comunque annotato in `docs/LICENSES.md`.
- **Set di pezzi** (elenco ufficiale in [COPYING.md di lila](https://raw.githubusercontent.com/lichess-org/lila/master/COPYING.md)) [FATTO]:
  - **cburnett**: Colin M.L. Burnett, **GPLv2+**; **merida**: GPLv2+; **mono**: GPLv2+; **mpchess**: GPLv3+; **chessnut**: Apache 2.0; **fantasy, spatial, celtic**: MIT; **rhosgfx**: CC0 1.0.
  - Da evitare: set **CC BY-NC-SA 4.0** (staunty, cardinal, maestro, ecc.: la clausola NC non è compatibile con la GPL); **alpha** ("free for personal non commercial use"); `chess7`, `companion`, `leipzig` ("freeware", non libere).
  - Raccomandazione [IPOTESI di progetto]: `cburnett` come set predefinito (lo stesso di Lichess, GPLv2+). Nota: bisogna copiare gli SVG dal repository lila (`public/piece/cburnett`) con l'avviso di licenza; non ho verificato se esiste un pacchetto npm dedicato.
- **Suoni:** i set di Lichess `futuristic, nes, piano, sfx` sono AGPLv3+; `lisp` è CC BY-NC-SA 4.0 (da evitare); altri suoni di `public/sound`: licenza non specificata (stesso [COPYING.md](https://raw.githubusercontent.com/lichess-org/lila/master/COPYING.md)). Per i suoni opzionali servono file con licenza verificata prima dell'uso.

---

## 7. GitHub Pages (punto F)

- **Limiti** [FATTO, [sorgente della documentazione GitHub](https://raw.githubusercontent.com/github/docs/main/content/pages/getting-started-with-github-pages/github-pages-limits.md)]: sito al massimo 1 GB; repository consigliato sotto 1 GB; banda "soft" di 100 GB al mese; pubblicazione che scade dopo 10 minuti; 10 build all'ora (soft; non vale con un workflow GitHub Actions personalizzato). Limite per singolo file nelle regole di Pages: non dichiarato. Per i file di Git su GitHub: avviso e blocco oltre soglie, il cui valore numerico non compare nella pagina sorgente ([about-large-files](https://raw.githubusercontent.com/github/docs/main/content/repositories/working-with-files/managing-large-files/about-large-files-on-github.md)); **[IPOTESI]** (mia conoscenza generale) avviso a 50 MiB e blocco a 100 MiB: da non dare per certo. Dimensione consigliata del repository: meno di 1 GB, "less than 5 GB is strongly recommended" (stessa pagina).
- **Header HTTP personalizzati:** **non supportati**. La richiesta di COOP/COEP nella [discussione #13309](https://github.com/orgs/community/discussions/13309) ha come unica risposta ufficiale (luglio 2023) "This is a scenario we would support with custom headers. No ETA..."; ci sono commenti di utenti fino a ottobre 2026 che dicono di essere ancora bloccati, quindi nessuna funzione rilasciata. 
- **Soluzione alternativa:** il service worker [coi-serviceworker](https://github.com/gzuidhof/coi-serviceworker) (MIT) aggiunge COOP/COEP lato client, "for situations in which you can't control the headers (e.g. GH pages)"; ricarica la pagina alla prima visita; richiede HTTPS. Un utente ha riferito (agosto 2025) che il trucco non funzionava nel suo caso, poi ha ipotizzato un errore proprio ([#13309](https://github.com/orgs/community/discussions/13309)). Affidabilità: **[IPOTESI]**, da provare su Android Chrome. Poiché l'app avrà già un service worker per l'uso offline, conflitto/ordine di registrazione da verificare.
- **Sottocartella:** i siti di progetto stanno a `https://<utente>.github.io/<repo>` ([documentazione](https://raw.githubusercontent.com/github/docs/main/content/pages/getting-started-with-github-pages/what-is-github-pages.md)). Implicazione [IPOTESI]: la build deve usare un percorso base configurabile (manifest, `start_url`, `scope`, service worker). Pubblicazione con `actions/upload-pages-artifact` e `actions/deploy-pages` ([documentazione](https://raw.githubusercontent.com/github/docs/main/content/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site.md)).
- **Rete forte (94 MB)**: pesa quasi quanto il tetto di 100 MB per file Git e quasi il 10% del sito; più il download su 4G. **[IPOTESI]** sconsigliata; la lite (1,7 MB) è la scelta realistica.

---

## 8. PWA su Chrome Android (punto G)

- **Requisiti di installabilità (Chrome)** [FATTO, [MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/progressive_web_apps/guides/making_pwas_installable/index.md)]: manifest con `name` o `short_name`, icone da 192 e 512 px, `start_url`, `display` e/o `display_override`, `prefer_related_applications` falso o assente; HTTPS (o localhost). Il service worker non è elencato come requisito, anche se serve per l'uso offline.
- **`beforeinstallprompt`:** scatta "as soon as the browser has determined that the PWA is installable"; MDN lo definisce meccanismo più vecchio, da usare come ripiego dove non ci sono alternative più nuove (`install()`, `<install>`) (stessa pagina). Evento solo su Chromium; su altri browser si mostra una guida testuale (**[IPOTESI]**). Il browser decide quando è installabile; conta anche l'interazione dell'utente: **non verificato**.
- **`persist()`:** vedi sezione 4 (installazione e notifiche contano per la concessione).
- **Promemoria settimanale senza server:**
  - *Periodic Background Sync:* in Chrome il permesso è dato "only to an installed web app that has been launched as a separate application" e il sito deve avere coinvolgimento sufficiente; l'API è marcata sperimentale e la frequenza non è garantita ([MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/api/web_periodic_background_synchronization_api/index.md)).
  - *Notifiche locali programmate (Notification Triggers):* la pagina Chrome riporta origin trial concluso e lancio "not started" ([Chrome](https://developer.chrome.com/docs/web-platform/notification-triggers), via risultato di ricerca): non disponibile in modo stabile. Inoltre sui telefoni serve `ServiceWorkerRegistration.showNotification()`, perché il costruttore `Notification` fallisce in quasi tutti i browser mobili ([MDN](https://raw.githubusercontent.com/mdn/content/main/files/en-us/web/api/notification/notification/index.md)).
  - **Conclusione [IPOTESI di progetto]:** un promemoria affidabile senza server non è garantito. Soluzione sicura: **avviso dentro l'app** all'apertura ("ultimo backup: N giorni fa"), con notifica di sistema solo come extra facoltativo se l'utente dà il permesso.

---

## 9. Riepilogo (max 15 righe, destinato al director)

1. Opening Explorer: oggi serve un **token personale Lichess** (401 senza token, verificato; specifiche OAuth2). Va usato solo negli script di sviluppo, letto da variabile d'ambiente, mai committato né incluso nell'app.
2. Fasce di rating dell'explorer: 0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500 (ognuna fino alla successiva); `/masters` non ha filtri di rating. Limiti numerici non pubblicati: una richiesta alla volta, 429 = attendere un minuto.
3. Cloud eval: senza autenticazione, fino a 5 linee, risposta con `depth`, `knodes`, `pvs`; copertura da misurare sul repertorio; 404 se assente (= "analisi non disponibile" o Stockfish locale).
4. Archivi CC0: puzzle (6,2 milioni, colonne note, tag apertura solo prima della mossa 20, formato dei tag e copertura da misurare), valutazioni (418 milioni, dimensione non pubblicata: non scaricare), `chess-openings` (CC0, TSV; EPD solo dopo `make`).
5. Stockfish: pacchetto npm `stockfish` 19.0.2 (GPL-3.0). **GitHub Pages non permette header**: usare la **lite single-thread (circa 1,7 MB)**, senza COOP/COEP; multi-thread solo con il service worker coi-serviceworker (da provare). Rete forte da 94 MB sconsigliata. Prestazioni su Android: nessun dato, da misurare.
6. Scacchiera: **Chessground** (GPL-3.0+, circa 10 KB gzip, tocco, trascinamento, frecce) + **chess.js** 1.4.0 (BSD-2). Pezzi `cburnett` (GPLv2+); evitare i set CC BY-NC-SA e `alpha`.
7. GitHub Pages: sito max 1 GB, 100 GB di banda al mese, sottocartella `/<repo>` (percorso base da configurare), nessun header personalizzabile.
8. Archiviazione: Chrome decide `persist()` da solo (installazione, notifiche, coinvolgimento); l'installazione condivide la stessa quota (60% del disco); dati persistenti cancellabili dall'utente: backup esportabile indispensabile.
9. Promemoria: Periodic Sync solo per app installate e instabile; notifiche programmate non stabili: usare avviso dentro l'app.
10. Ripetizione: `ts-fsrs` 6.0.1 (MIT, circa 848 KB scompattati) o SM-2 scritto in casa; confronto numerico SM-2/FSRS da fonte verificata non trovato; salvare il registro dei ripassi.
11. Non verificato: licenza esplicita delle risposte dell'explorer e provenienza delle partite Masters; algoritmi esatti di Chessable/Listudy/Chessbook.

## 10. Decisioni che spettano all'utente (max 4)

1. **Token Lichess per l'Opening Explorer.** Proposta: l'utente crea un token personale gratuito (senza permessi) e lo mette come variabile d'ambiente della sessione di sviluppo; non entra nel repository. Motivo: senza token non si ottengono le frequenze per fascia di rating, che sono il cuore del prodotto. Alternativa più lenta: ricostruire le frequenze dagli archivi mensili di partite di database.lichess.org (molto pesanti, **[IPOTESI]**).
2. **Motore: lite single-thread (circa 1,7 MB) oppure rete forte.** Proposta: lite single-thread, con analisi a profondità/tempo fisso e precalcolo delle confutazioni più comuni durante lo sviluppo. Motivo: GitHub Pages non imposta COOP/COEP e la rete forte (94 MB) è pesante da scaricare e vicina ai limiti di GitHub.
3. **Dove pubblicare.** Proposta: restare su GitHub Pages con percorso base `/<repo>`. Motivo: è gratuito e già richiesto; alternative con header personalizzabili (Netlify, Cloudflare Pages) servirebbero solo per motori multi-thread, che non servono.
4. **Promemoria del backup.** Proposta: solo avviso dentro l'app (e invito a esportare) nella prima versione; notifica di sistema solo se l'utente la concede. Motivo: le funzioni per promemoria senza server su Chrome Android non sono stabili.
