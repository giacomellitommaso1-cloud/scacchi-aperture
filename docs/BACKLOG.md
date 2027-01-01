# Backlog

Lo scrive il director nella Fase 0. Stati: `[ ]` da fare · `[~]` in corso · `[x]` finito (definizione di finito in `CLAUDE.md`).

Formato di ogni compito:

```
- [ ] V1-001 Titolo breve — responsabile: nome-agente — dipende da: —
  Criteri di accettazione:
  - ...
```

## Regole comuni a tutti i compiti
- Oltre ai criteri elencati vale sempre la **definizione di finito** di `CLAUDE.md`: test automatici che passano, `npm run validate` al 100% se il compito tocca contenuti scacchistici, approvazione del `code-reviewer` e, se il compito tocca l'interfaccia, del `qa-tester` su telefono, tablet e PC, senza errori nella console.
- Riferimenti: `docs/SPEC.md` (regole tecniche e numeri), `docs/DESIGN.md` (schermate), `docs/VISION.md` (prodotto).
- **Dati di prova sintetici** (frequenze o valutazioni inventate per collaudare un algoritmo) sono ammessi **solo** dentro i file di test, marcati come tali, e non finiscono mai in `public/data/` o `data/manual/`.
- Ogni nuova libreria va registrata in `docs/LICENSES.md` da chi la installa.
- Le domande della Fase 0 hanno avuto risposta il 2026-12-17: i riferimenti "risposta Qn" rimandano alle voci "Risposte dell'utente" di `docs/DECISIONS.md` (Q1 fonte = explorer con token; Q2 livello 2; Q3 rapid + classical; Q4 errori da 0,5 pedoni; Q5 linee lunghe; Q6 piano di oggi; Q7 spiegazioni curate livelli 1-3; Q8 prove di tono; Q9 approvazione alla fine; Q10 design in autonomia; Q11 notazione a simboli).
- **Design:** per i compiti delle sezioni F e G serve anche l'approvazione dell'`ux-designer`, che confronta gli screenshot con `docs/DESIGN.md`.
- Se un compito supera mezza giornata di lavoro di un agente, il director lo divide prima di assegnarlo.

## Versione 1

### A. Fondamenta

- [x] V1-001 Struttura del progetto — responsabile: frontend-dev — dipende da: —
  Criteri di accettazione:
  - `package.json` con le versioni fissate di SPEC 1.2 e gli script `build`, `test`, `test:e2e`, `validate`, `lighthouse`, `dev`, `preview`, `typecheck`; `build`, `test`, `test:e2e` e `validate` escono con codice 0 (in questo compito `validate` può solo stampare "0 contenuti controllati").
  - Vite con `base: '/scacchi-aperture/'`, Preact + TypeScript in modalità strict, cartelle di SPEC 2.
  - Pagina minima in italiano che registra `performance.mark('app-pronta')`.
  - Playwright 1.63.0 configurato con i viewport telefono 390×844 (tocco), telefono piccolo 360×740, tablet 820×1180 e PC 1440×900; un test apre la pagina su tutti e verifica zero errori in console.
  - Test dei confini tra moduli (`src/architettura.test.ts`) con la tabella di SPEC 2.
  - File `LICENSE` (GPL-3.0), `.gitignore` (`.cache/`, `.env`, `reports/`, `dist/`, `node_modules/`), `docs/LICENSES.md` con ogni dipendenza installata.

- [x] V1-002 Lighthouse e dimensione della build — responsabile: release-engineer — dipende da: V1-001
  Criteri di accettazione:
  - `npm run lighthouse` gira in questo ambiente (Chromium in `/opt/pw-browsers`, `--headless --no-sandbox`), 3 esecuzioni, stampa in modo leggibile i punteggi mobile e salva i rapporti in `reports/lighthouse/`; esce con errore se prestazioni o accessibilità sono sotto 90.
  - Dopo la build viene scritto `reports/build-size.json` (byte gzip per file); un test fallisce se si superano i budget di SPEC 5 (primo caricamento ≤ 150 KB, pezzo di una schermata ≤ 50 KB).
  - Esito sulla pagina minima riportato nel riassunto.

### B. Nucleo scacchistico e modello dei dati

- [x] V1-003 `core/chess`: chiave della posizione e notazione — responsabile: data-engineer — dipende da: V1-001
  Criteri di accettazione:
  - `positionKey(fen)` con la casa en passant solo se la presa è legale; conversione dell'arrocco da UCI Chess960 (re prende torre) a UCI standard; UCI ↔ SAN; SAN nelle due notazioni scelte dall'utente (simboli dei pezzi, default, e lettere internazionali), con resa robusta dei simboli su Android come da SPEC; conteggio del materiale.
  - Test unitari: arrocchi dei due lati e dei due colori, en passant legale e non legale, promozione con e senza cattura, suffissi di scacco e matto. Le posizioni di test si ottengono giocando sequenze di mosse con chess.js.

- [x] V1-004 `core/chess`: fatti statici e controlli dei principi — responsabile: data-engineer — dipende da: V1-003, V1-005
  Criteri di accettazione:
  - Funzioni pure `sviluppo`, `centro`, `sicurezzaRe`, `stessoPezzo`, `donnaPresto`, `pezziIndifesi`, `torriCollegate` e attacchi/difese (SPEC 3.9), senza DOM.
  - Test unitari per ciascuna, compresi posizione iniziale, arrocco ed en passant.
  - `src/core/chess/valoriMateriale.ts` (con `TODO(V1-005)`) eliminato: `materiale()` usa `materialValues` di `src/core/params.ts`, unica fonte.
  - Ritocco dalla revisione di V1-003: in `chess.ts` il commento di `positionKey` dice "FEN non valide: errore (i diritti di arrocco non vengono verificati)".

- [x] V1-005 `core/model`: tipi, schemi e parametri — responsabile: data-engineer — dipende da: V1-001
  Criteri di accettazione:
  - Tipi TypeScript e validatori di schema per tutti i formati di SPEC 3 (fonti, aperture, posizioni, valutazioni, alberi, proposte, spiegazioni, fatti, puzzle, lezioni, principi, manifest, backup).
  - Un dato senza `src`, o una valutazione senza `depth`, viene rifiutato (test).
  - Tutti i parametri di SPEC 3.3 in `src/core/params.ts`, aggiornati con le risposte Q2-Q6; test sui valori predefiniti.

- [x] V1-006 Principi dell'apertura (bozza) — responsabile: coach-writer — dipende da: V1-004
  Criteri di accettazione:
  - `data/manual/principi.json`: un testo breve e originale per ogni controllo di SPEC 3.9, stato `bozza`, fonte `team-text`.
  - Copia leggibile nella sezione "Principi dell'apertura" di `docs/CORSO_DA_APPROVARE.md`, perché l'utente la approvi.
  - Ogni principio punta a una funzione di controllo esistente; nessun giudizio scacchistico che non sia verificabile da quella funzione.

- [x] V1-007 `validate`: struttura e primi controlli — responsabile: chess-validator — dipende da: V1-005
  Criteri di accettazione:
  - `npm run validate` esegue i controlli V1 (schema e manifest), V2 (fonti), V3 (posizioni e mosse legali) e V11 (segreti e dimensioni) di SPEC 6; rapporto in `reports/validate.json` con totali e scarti per tipo; esce con errore se non è al 100%.
  - Test con file volutamente rotti (mossa illegale, fonte mancante, profondità < 18, stringa `lip_`): ognuno è scartato con il motivo giusto.

### C. Pipeline dei dati

- [x] V1-008 `scripts/lib`: rete, cache e archivi — responsabile: data-engineer — dipende da: V1-005
  Criteri di accettazione:
  - Client HTTP: una richiesta alla volta per host, pausa di almeno 1 s per le API di Lichess, su 429 attesa di 60 s e poi raddoppio (massimo 10 minuti, 5 tentativi), cache su disco delle risposte 200 e 404, opzione `--solo-cache`.
  - Token letto da `LICHESS_TOKEN` (variabile d'ambiente oppure, se manca, dal file `.env` nella radice del progetto, ignorato da git e già presente), usato solo per l'host dell'explorer, mai scritto su disco, nei log o nei metadati; se manca, gli script dell'explorer si fermano con un messaggio chiaro.
  - Lettore zstd in streaming (zlib di Node) a righe, con arresto anticipato e conteggio dei byte letti.
  - Registro delle fonti (`sources.json`) e riepiloghi in `reports/data/`.
  - Test con un server HTTP locale finto: coda, 429, cache, assenza del token nei file scritti.

- [x] V1-009 `scripts/lib`: Stockfish in Node — responsabile: data-engineer — dipende da: V1-001
  Criteri di accettazione:
  - Pool di processi `stockfish` 19.0.2 full single-thread (`Threads 1`, `Hash 64`, `ucinewgame`, `go nodes`, MultiPV) che restituisce una `Evaluation` con profondità, nodi e linee (arrocco in UCI standard).
  - Test: due analisi della posizione iniziale con gli stessi parametri danno risultati identici.

- [x] V1-010 Misure di fattibilità — responsabile: data-engineer — dipende da: V1-008 (token disponibile nel file `.env` dal 2026-12-17, verificato con una richiesta: risposta 200)
  Criteri di accettazione:
  - Velocità reale dell'explorer su 100 richieste con il token (una alla volta), risposte 429 incontrate, stima del tempo per l'intero insieme di richieste.
  - Dimensioni dell'archivio puzzle e dell'archivio valutazioni (richiesta HEAD); quota di `OpeningTags` riconosciuti su un campione di puzzle.
  - Esiti in `reports/data/fattibilita.json` e una voce in `docs/DECISIONS.md` con la stima del tempo della pipeline completa.
  - Ritocchi dalla revisione di V1-008 in `scripts/lib/http.ts`: in `flusso` annullare il corpo nel ramo "404 o senza corpo" e in un `finally` se `uso` non lo legge tutto; applicare il controllo del pattern `lip_` anche quando un redirect arriva all'host del token.

- [x] V1-011 `data:aperture` — responsabile: data-engineer — dipende da: V1-003, V1-005, V1-008
  Criteri di accettazione:
  - Indice delle aperture da `chess-openings` a un commit fissato: ogni riga rigiocata con chess.js, con chiave EPD, mosse UCI, famiglia e prima mossa; numero di righe uguale all'archivio, zero scarti.
  - Fonte registrata (commit, data, licenza CC0-1.0).
  - Due esecuzioni producono file identici (stesso hash).

- [x] V1-065 `data:bundle` minimo: manifest e registro delle fonti in `public/data/` — responsabile: data-engineer — dipende da: V1-007, V1-011
  Criteri di accettazione:
  - Aggiunto dal director il 2026-12-18 (revisione di V1-007): `npm run validate` è severo e rifiuta il registro delle fonti preso da `.cache/`; servono quindi `public/data/manifest.json` (byte e SHA-256 di ogni file, SPEC 3.15) e `public/data/sources.json` (solo le fonti usate dai file pubblicati, SPEC 3.2) già ora, non solo in V1-023.
  - Script `data:bundle` ripetibile (stessi input, stessi byte) che oggi copre `openings.json.gz` e che V1-023 estenderà a tutti i file; nessun token o percorso locale nei file.
  - `npm run validate` (severo) al 100% sui dati attuali; test unitari del manifest.

- [x] V1-012 Glossario dei nomi italiani (bozza) — responsabile: coach-writer — dipende da: V1-011
  Criteri di accettazione:
  - `data/manual/nomi-it.tsv` con la forma italiana più conosciuta solo dove esiste; dove non esiste, nessuna voce (resta il nome inglese). Fonte `team-text`, stato bozza.
  - Ogni voce corrisponde esattamente a un nome dell'archivio (controllo V10).
  - Copia leggibile nella sezione "Nomi italiani delle aperture" di `docs/CORSO_DA_APPROVARE.md`.

- [x] V1-013 `data:frequenze`: lettura della fonte — responsabile: data-engineer — dipende da: V1-010, V1-011
  Criteri di accettazione:
  - `FrequencySource` dell'explorer (SPEC 4.3 A) con i parametri di `params.ts` (fasce del livello, rapid + classical, finestra di 12 mesi), una richiesta alla volta, cache, ripartenza dopo un'interruzione; per `/masters` solo conteggi.
  - Riepilogo con numero di richieste, risposte 429, tempi e parametri nella fonte (mai il token).
  - Prima esecuzione con un limite ridotto; esecuzione completa in background, ripartibile dalla cache.
  - Il piano B (archivi mensili) si costruisce solo se l'explorer risulta impraticabile, dopo averlo detto all'utente.
  - Ritocchi dalla revisione di V1-010 (`scripts/lib/zstd.ts` e `zstd.test.ts`): riconoscere la prova del byte anche da `e.code` e non solo dal messaggio; test di troncamento con `toThrow(/troncato/)`; caso di archivio normale a due frame troncato nel secondo; frame saltabile dopo un frame normale saltato come da documentazione.
  - Ritocchi dalla revisione di V1-011 (`scripts/data-aperture.ts`, `scripts/lib/aperture.ts`): scrivere lo gzip finale con `scriviSicuro`; sha256 di ogni `.tsv` nel riepilogo; righe con fine riga CRLF o righe vuote finali gestite (o messaggio chiaro); test su ripetibilità (`jsonStabile` e gzip identici) e id unico; versione di Node annotata nel riepilogo.

- [x] V1-014 `data:frequenze`: conteggio — responsabile: data-engineer — dipende da: V1-013
  Criteri di accettazione:
  - Statistiche per posizione e livello con trasposizioni unite, regola della sequenza "madre" con almeno 20 partite, mosse salvate come `storedMovesPerLevel`.
  - Test: somma delle partite delle mosse + `otherGames` = partite della posizione; conteggi identici rieseguendo.
  - (I ritocchi dalla revisione di V1-013 sono spostati in V1-025: si fanno a corsa ferma.)

- [x] V1-015 `core/repertoire`: copertura e regole delle mosse — responsabile: trainer-dev — dipende da: V1-003, V1-005, risposte Q4-Q5
  Criteri di accettazione:
  - `reach` e copertura; inclusione delle mosse dell'avversario (frequente + utile: solida, vantaggio, tattica, trappola) secondo la risposta Q4; esclusioni con motivo; foglie con motivo; regola della mia mossa (punizione, scelta, identità, migliore) e tolleranza (SPEC 3.6.1-3.6.3).
  - Test unitari per ogni regola e ogni motivo di foglia (dati sintetici solo nei test).

- [x] V1-016 `core/repertoire`: metriche e proposte — responsabile: trainer-dev — dipende da: V1-015
  Criteri di accettazione:
  - Solidità, popolarità, carico di teoria, copertura alla mossa 5, indici S e T, idoneità, classificazione "sistema" / "classica e tattica", scelta delle proposte e fatti per pro e contro (SPEC 3.6.4).
  - Test: classificazione e casi di parità deterministici; messaggio "nessun sistema adatto trovato nei dati" quando manca.
  - Ritocchi dalla revisione di V1-015: (1) `opponent.ts:199` confronto `reach * freq >= coverageMin` con una tolleranza (es. 1e-12) o in interi, con test sul confine; (2) test della tattica (materiale e matto) quando io sono il Nero; (3) funzione di aiuto sopra `opponentLoss` che applichi `soundLossCp` e tratti in modo esplicito la perdita mancante.

- [x] V1-017 `data:grafo` — responsabile: data-engineer — dipende da: V1-014, V1-016
  Criteri di accettazione:
  - Insieme delle posizioni da analizzare C1-C4 (SPEC 4.4) con tetto e riduzione documentata; riepilogo con i conteggi per gruppo.
  - C4 comprende le posizioni dopo **tutte** le mosse realmente giocate dalla fascia (soglia di SPEC) nelle mie posizioni degli alberi pubblicati, per precalcolare le confutazioni con Stockfish completo; il riepilogo riporta la quota di partite della fascia coperte.
  - Da V1-014: aggiungere a `package.json` lo script `"data:conteggio": "tsx scripts/data-conteggio.ts"`; correggere il commento di `scripts/lib/conteggio.ts` ~riga 144 ("ogni figlio tenuto ha la sua mossa"): un figlio ammesso tramite la mossa non elencata (20ª, `figlioAmmesso` ~97-98) non ha la sua mossa in `s.moves`; documentarlo in DECISIONS.

- [x] V1-018 `data:valutazioni` — responsabile: data-engineer — dipende da: V1-009, V1-017
  Criteri di accettazione:
  - Archivio delle valutazioni letto una volta in streaming (solo le chiavi dell'insieme), poi cloud eval (al massimo 500 posizioni), poi Stockfish in Node; profondità ≥ 18 e almeno 3 linee dove muovo io; `threat` dove previsto.
  - Ogni valutazione ha fonte e profondità; riepilogo con la quota per fonte e le posizioni rimaste senza analisi.
  - Esecuzione ripartibile dalla cache.
  - Ritocchi dalla revisione di V1-009 (`scripts/lib/stockfish.ts`): controllo `k >= 0` prima di `splice` (riga ~362); commento della profondità (riga ~136) aggiornato: ora è unica per tutte le linee; `chiudi()` fra due `attendi` consecutive rifiuta sempre con "Pool chiuso".
  - Da V1-017:
    - si lavora a ondate: `data:grafo`, poi `data:valutazioni` sui pendenti (`.cache/grafo/pendenti.json.gz`), poi di nuovo `data:grafo`, fino a quando i pendenti sono vuoti o restano solo dati non ottenibili, contati nel riepilogo;
    - il formato provvisorio di `.cache/valutazioni/*.json` si fissa qui, insieme a `leggiValutazioniNote` di `grafo.ts`;
    - il riepilogo riporta i numeri reali di C4 e la quota di partite coperte; questo punto è spostato in V1-023, perché è la prima esecuzione vera;
    - il giro completo a ondate va fatto dopo V1-066 (regola d'identità corretta); prima si possono costruire e provare i meccanismi.
  - Chiuso il 2026-12-18 con il meccanismo provato in piccolo. I passaggi veri, cioè archivio, Stockfish e ondate, li lancia il director in background e servono a V1-023 e V1-025.

- [x] V1-070 `data:valutazioni`: lettura dell'archivio veloce e ripartibile — responsabile: data-engineer — dipende da: V1-018
  Criteri di accettazione (dalla prima lettura vera, 2026-12-18):
  - La lettura andava a 0,7 MB/s (2,7 GB in 3.808 s, cioè il 12% del file) con la CPU all'85%: un passaggio completo durerebbe circa 9-11 ore.
  - Dopo 1 ora e 11 minuti il flusso si è chiuso («Errore del consumatore del flusso: terminated»), il programma è uscito con errore e **non ha salvato nulla**.
  - Cosa fare:
    - (1) Salvare sempre le valutazioni trovate, anche quando il flusso o la rete cadono.
    - (2) Ripartire dall'ultimo frame completo. L'archivio è pzstd, con frame saltabili che portano la dimensione: si salva l'offset in byte e si riprende con una richiesta HTTP `Range`, una connessione alla volta. Se il server non accetta `Range`, si riparte da capo, con un avviso.
    - (3) Velocità: prima di `JSON.parse` si estrae la FEN con operazioni sulle stringhe e si confronta la chiave, così si analizzano e si rigiocano solo le righe che servono. Obiettivo: lettura limitata dalla rete, circa 10 MB/s, con un passaggio sotto 1 ora. Va misurato.
    - (4) Avanzamento con stima del tempo; checkpoint periodico dell'offset e delle valutazioni ogni N minuti.
    - (5) Test: ripresa da un offset su un archivio pzstd sintetico a più frame; caduta del flusso a metà con salvataggio; filtro rapido equivalente al filtro con `JSON.parse` sulle stesse righe.

- [x] V1-064 Confronto tra Stockfish leggero e completo — responsabile: data-engineer — dipende da: V1-018, V1-009
  Criteri di accettazione:
  - Su 500 posizioni dopo errori reali della fascia: mossa migliore e valutazione della versione leggera (stesse condizioni del browser) contro la versione completa della pipeline.
  - Rapporto in `reports/data/confronto-motori.json` e riassunto in linguaggio semplice per l'utente: in quanti casi la confutazione coincide, differenze di valutazione. Il confronto non decide più se costruire il motore completo nel browser (l'utente lo vuole comunque, 2026-12-18): serve a informare l'utente e a regolare i limiti di tempo.

- [x] V1-019 `core/explain`: markup e verifica dei fatti — responsabile: data-engineer — dipende da: V1-004, V1-005
  Criteri di accettazione:
  - Parser del markup `[[l:...]]` e `[[f:n]]`; verifica di ogni tipo di fatto di SPEC 3.8; regola dei giudizi con `data/manual/lessico-giudizi.json`; conteggio delle frasi.
  - Lo stesso codice gira in Node e nel browser.
  - Test: mossa illegale nel markup, fatto falso, frase con giudizio senza fatto → rifiutati.
  - Da V1-016: in `src/core/model` un tipo di fatto per le metriche d'albero (carico di teoria, indici S e T, copertura, popolarità, solidità) con la sua verifica, così che pro e contro delle proposte (`ProCon` con `Evidence` in `core/repertoire/proposals.ts`) diventino `Explanation` con `Fact` verificabili.

- [x] V1-020 `core/explain`: modelli di frase automatici — responsabile: data-engineer — dipende da: V1-019
  Criteri di accettazione:
  - Modelli in italiano per `mossa`, `errore-avversario`, `confutazione`, `piano`, `pro`, `contro`, `puzzle`, `fuori-repertorio`, in versione base e approfondita, con varianti scelte con hash deterministico.
  - Ogni testo generato nei test passa la verifica di V1-019; un fatto mancante produce "analisi non disponibile", mai un testo di riempimento.

- [x] V1-021 `validate`: aperture, repertori, spiegazioni e piani — responsabile: chess-validator — dipende da: V1-007, V1-016, V1-019
  Criteri di accettazione:
  - Controlli V4, V5 (ricostruzione di ogni albero con `core/repertoire`), V6, V8 e V10 di SPEC 6.
  - Test con file rotti per ciascun controllo.
  - Da V1-012: V10 legge `data/manual/nomi-it.tsv` (righe `#` = commenti con fonte, stato e formato; poi `nome inglese<TAB>nome italiano<TAB>famiglia|variante`): ogni nome inglese esiste esattamente nell'archivio, nessun duplicato, niente CRLF o spazi ai bordi.
  - Da V1-019: collegare `validateLexiconFile` (`src/core/model/lexicon.ts`) in `scripts/lib/validate/file-tipi.ts` per `data/manual/lessico-giudizi.json` (oggi solo avviso "tipo non ancora controllato").
  - Dalla revisione di V1-051 (`scripts/lib/validate/v7-puzzle.ts`): in modalità severa, `openings.json.gz` illeggibile o assente → scarto, non avviso né salto silenzioso (~righe 148-150); con `--profondo` in modalità severa la cache dei puzzle mancante → scarto (~209-211); test con indice illeggibile e puzzle illegali, `rating` mancante o non numerico, `openings.json.gz` illeggibile.

- [x] V1-066 `core/repertoire`: costruzione unica dell'albero — responsabile: data-engineer — dipende da: V1-016, V1-017
  Criteri di accettazione:
  - Funzione pura in `src/core/repertoire` (es. `tree.ts`, `buildTree`), con un fornitore di dati iniettato (frequenze, valutazioni, nomi d'apertura) e senza import di Node. Produce un `RepertoireTree` di SPEC 3.6.5 completo: `main`, `my` con regola, `opp` con `cls`, `why` ed `ext`, `excluded` con motivo, `leaf`. Restituisce anche l'elenco dei dati mancanti (pendenti) per le ondate.
  - Decisioni del director del 2026-12-18 (DECISIONS):
    - `key` è il nome inglese della chiave d'apertura;
    - la radice è la posizione iniziale;
    - negli alberi del Nero l'avversario alla radice gioca solo `firstMove`;
    - regola 3 precisata: si segue la linea più corta della chiave finché la mossa è tra i candidati, poi vale «il nome contiene la chiave»;
    - una chiave che non raggiunge la sua posizione è non idonea e contata, senza metriche.
  - `scripts/lib/grafo.ts` usa questa funzione e non ha più una costruzione sua; i test di V1-017 passano ancora (adattati se serve).
  - Dalla seconda revisione di V1-017, in `grafo.ts` e `grafo.test.ts` (minori):
    - (a) nel denominatore della quota C4 una P conta una sola volta per livello anche se due alberi vi scelgono mosse diverse; in alternativa la scelta va scritta in DECISIONS;
    - (b) i comparatori inline (~righe 47 e 124) vanno sostituiti con `ordina`;
    - (c) l'asserzione tautologica su `e.nodi.slice(1)` (~righe 97-101 del test) va tolta o corretta.
  - Test su dati sintetici:
    - identità lungo la linea della chiave (esempio stile Londra: 1.d4 scelto anche se il nome dopo 1.d4 non contiene la chiave);
    - `firstMove` del Nero;
    - mossa della chiave fuori tolleranza → non idonea;
    - dato mancante → foglia `analisi-non-disponibile` più pendente, mai uno zero;
    - stesso risultato a parità di dati.

- [x] V1-067 `core/chess`: struttura dei pedoni — responsabile: board-dev — dipende da: V1-004
  Criteri di accettazione:
  - Funzione pura dalla FEN, per ciascun colore: pedoni centrali (colonne d ed e), colonne aperte e semiaperte, pedoni isolati, doppiati e passati, con definizioni scritte nel codice e in DECISIONS.
  - Test su posizioni costruite apposta, in cui ogni caso si verifica dalla definizione (anche pedoni passati bloccati e pedoni doppiati e isolati insieme).
  - La usano `data:piani` (V1-022) e V8 (V1-068).

- [x] V1-022 `data:repertori` e `data:piani` — responsabile: data-engineer — dipende da: V1-016, V1-018, V1-066, V1-067
  Criteri di accettazione:
  - Alberi per ogni chiave candidata e livello, metriche, almeno 2 proposte per colore e livello (per il Nero, per ogni prima mossa principale del Bianco).
  - Da V1-016: la scelta delle chiavi candidate (`KEYS_PER_GROUP`, le più popolari per gruppo) si fa qui, prima di costruire gli alberi.
  - Schede "obiettivo e piani" dall'insieme di riferimento scelto con Q1; "Scheda non ancora disponibile" dove mancano i dati.
  - Gli alberi si costruiscono solo con la funzione di V1-066.
  - Dalla seconda revisione di V1-066, da fare in `src/core/repertoire/tree.ts` prima di pubblicare gli alberi:
    - (1) se una metrica diversa da solidità e popolarità (coverage5, S, T, popolarità incoerente) non si calcola, lo stato non può essere `incompleto` senza pendenti: serve uno stato o un motivo esplicito (per esempio `non-calcolabile` con la ragione);
    - (2) una mossa della chiave che resta «non nota» anche nella risposta grezza (oltre le 20 mosse o con 0 partite) va distinta da «da scaricare» (non idonea, oppure popolarità 0 se l'elenco grezzo è completo), così il pendente non resta aperto per sempre;
    - (3) `data-grafo.ts:131`: `pendFrequenze` non deve includere le frequenze degli alberi non idonei e di `scegliChiavi`, oppure va corretto DECISIONS;
    - (4) in `tree.test.ts:241` controllare lo stato e il motivo attesi; aggiungere un test per la solidità non calcolabile con la chiave raggiunta.
  - Dalla revisione del ritocco di `data:grafo` (2026-12-22), da sistemare nella parte 2:
    - `scripts/lib/repertori.test.ts:199-216`: il test di coerenza deve fallire se i pendenti sono vuoti (`expect(pend.frequenze.size).toBeGreaterThan(0)`). Va tolto `mancanti`, che non si usa, e il trucco di tipo `undefined as unknown as LevelStats`. Meglio una sola funzione che ricava l'elenco dei pendenti, usata da entrambi gli script.
    - `:218-223`: il controllo con regex sul sorgente resta solo come protezione in più.
    - (Fatto nella parte 2, commit `data:piani`.)
  - Dalla seconda revisione di `data:piani`, minori:
    - `scripts/data-frequenze.ts:83`: passare `chi: 'data:frequenze'` ad `acquisisciBlocco()`;
    - `scripts/lib/piani.ts:324`: con `--pubblica --solo-cache` e chiavi `incompleto`, rifiutare la pubblicazione oppure scrivere in DECISIONS che è voluto;
    - `data-piani.ts:70-72`: un segnale prima di `process.on` lascia un lock vecchio (innocuo).
  - Le schede «obiettivo e piani» si pubblicano solo quando ci sono alberi completi e le valutazioni delle posizioni a fine linea (`valutazione-fine-mancante`). Le valutazioni vanno aggiunte all'insieme di `data:valutazioni` (V1-023). Il testo dice solo linea più giocata e valutazioni: per spinte, arrocco, struttura e case dei pezzi servono nuovi tipi di fatto in `core/explain` (V1-023 o V1-045).
  - `data:piani` salva i conteggi aggregati di `/masters` che ha usato in `data/riferimento/masters-piani.json.gz` (nel repository, non in `public/`), con metadati di fonte `lichess-masters`, data e parametri. Solo conteggi, mai partite. La struttura dei pedoni viene da V1-067.

- [x] V1-068 `validate`: repertori e piani completi — responsabile: chess-validator — dipende da: V1-021, V1-066, V1-067, V1-022
  Criteri di accettazione:
  - V5 ricostruisce ogni albero con la funzione di V1-066 e non con una copia propria (`scripts/lib/validate/ricostruzione.ts` si toglie o si riduce a un adattatore). V3 non controlla `RepertoireTree.key` come posizione. V4 e V5 controllano che la chiave esista come famiglia o variante di primo livello nelle aperture pubblicate.
  - V8 ricalcola i fatti dei Maestri da `data/riferimento/masters-piani.json.gz`, con fonte e data controllate, e la struttura con V1-067. Un fatto che non si ricalcola resta uno scarto.
  - Test con file rotti per ogni controllo nuovo; `npm run validate` al 100% sui dati di V1-022.
  - Dalla seconda revisione di V1-021 (minori):
    - (a) in `v4-aperture.test.ts` (~75-80), il test di `uci` mancante deve controllare il motivo «campo mancante»;
    - (b) in `v4-aperture.ts` (~15-21), un commento che dica che `uci` vuoto è rifiutato da V1;
    - (c) in `v5-repertori.ts` (~198), una proposta con categoria non ammessa non conta per il minimo;
    - (d) in `v7-puzzle.ts` (~181), indice e file di puzzle entrambi assenti: oggi lo copre solo V1 tramite il manifest; valutare uno scarto se il manifest dichiara i puzzle.

- [x] V1-071 `data:frequenze`: scaricare le frequenze pendenti degli alberi — responsabile: data-engineer — dipende da: V1-066, V1-022
  Criteri di accettazione (dalla prova di `data:repertori` sul livello 2, 2026-12-19: 0 alberi completi su 36, con 241 frequenze da scaricare, perché la corsa per livelli non scende nelle posizioni che servono agli alberi):
  - Nuova modalità di `data:frequenze` (per esempio `--pendenti`): legge le frequenze da scaricare scritte da `data:grafo` e `data:repertori` (`frequenzeDaScaricare`, per livello) e le chiede all'explorer con la stessa forma di richiesta, la stessa cache e lo stesso checkpoint della corsa normale. Le API di Lichess vanno chiamate una richiesta alla volta, e in caso di 429 si aspetta almeno un minuto.
  - Per le chiavi segnate come filtrate, la richiesta si rifà senza filtro (punto di V1-066, prima annotato su V1-025).
  - La corsa normale per livelli non cambia: test che lo provano. Il director ferma la corsa lunga (SIGTERM, che salva il checkpoint) prima di lanciare la modalità `--pendenti`, e la rilancia dopo.
  - Test con un server finto: lettura dell'elenco dei pendenti, richiesta senza filtro, ripresa dalla cache, nessuna richiesta per le posizioni già presenti.
  - I giri `data:grafo` → `data:frequenze --pendenti` → `data:valutazioni` → `data:repertori` si ripetono fino a esaurire i pendenti o fino a quando restano solo dati non ottenibili, contati nel riepilogo. Li coordina il director in V1-023.

- [x] V1-023 Lotto ridotto ma reale: spiegazioni, schede dei fatti e bundle — responsabile: data-engineer — dipende da: V1-020, V1-021, V1-022, V1-068, V1-070, V1-071
  Criteri di accettazione:
  - Pipeline intera su un lotto ridotto (livello 2, due proposte per colore) → `public/data/` con manifest, fonti, aperture, posizioni, alberi e piani.
  - Da V1-053 (DECISIONS V1-053, DA RIVEDERE): `data:bundle` (`scripts/lib/bundle.ts`) deve registrare la fonte `team-chessjs` e leggere anche `data/manual/corso/`. Oggi rigenera `sources.json` solo dalle fonti citate in `data/manual/*.json`, quindi `team-chessjs` sparirebbe. Serve un test.
  - Da V1-068:
    - `data:piani --pubblica` oggi rifiuta il file, perché la fonte `lichess-eval-archive` non è nel registro in cache: va registrata prima della pubblicazione;
    - `data:piani` riscrive `data/riferimento/masters-piani.json.gz` anche con `--solo-cache`, e `data:repertori --uscita` scrive comunque `reports/data/repertori.json`. Valutare se va bene, e scriverlo in DECISIONS;
    - quando ci sono alberi completi e piani pubblicati, `npm run validate` deve controllare con V5 e V8 più di 0 contenuti. È l'ultimo criterio di V1-068 (100% sui dati di V1-022): il director lo ha spostato qui, perché i dati arrivano con questo compito;
    - minori dalla revisione di V1-068:
      - `v8-piani.ts:133`: un elemento di `plans` che non è un oggetto va scartato anche in V8, oppure un test deve dire che lo copre V1;
      - `v8-piani.ts:101`: `fornitoreDaFile` va creato una volta sola;
      - `v5-repertori.ts:55,101`: le scelte `rule: 'scelta'` lette dal file vanno scritte in DECISIONS.
  - Dalla validazione di V1-053: la fonte `team-text` (usata da `principi.json` e `lessico-giudizi.json`) ha come url un generico `https://github.com/` in `scripts/lib/bundle.ts` e in `public/data/sources.json`. Deve puntare a qualcosa di verificabile, per esempio il file del repository che contiene il testo, oppure va descritta senza url con un motivo scritto in DECISIONS.
  - Da V1-017 e V1-018: ondate `data:grafo` → `data:valutazioni` sul livello 2 fino a quando i pendenti sono vuoti, o restano solo dati non ottenibili, contati; `reports/data/grafo.json` e `reports/data/valutazioni.json` con i numeri reali di C4, la quota di partite coperte e la quota per fonte.
  - Schede dei fatti per il coach-writer in `reports/schede/`.
  - `npm run validate` al 100% sul lotto; budget dei dati rispettati.
  - Dalla revisione di V1-065: `data:bundle` legge le citazioni `src` solo dai file JSON; i file non JSON (es. puzzle) vanno resi JSON o devono portare un campo `src` a livello di file, così nessuna fonte manca dal registro pubblicato senza avviso. Rivedere anche i falsi positivi di `PERCORSO_LOCALE_RE` (`/var/`, `node_modules`) sui dati veri.
  - Da V1-012: `data:aperture` legge `data/manual/nomi-it.tsv` (formato sopra, in V1-021) e imposta `nameIt` solo sulle aperture con nome identico; da fare: le voci con `nameIt` citano anche `team-text` (oggi `data:bundle` registra `team-text` solo dalle citazioni dei `.json` di `data/manual/`, cioè da `principi.json`); `openings.json.gz` rigenerato e ripetibile.
  - Dalla revisione della fonte `team-text` (V1-006, `scripts/lib/bundle.ts`, `scripts/data-bundle.ts`): avviso a console per i file non `.json` presenti in `data/manual/` (oggi ignorati in silenzio da `citazioniCartella`); test del caso "nessun file cita `team-text` → la fonte non si pubblica" (l'`if` di `data-bundle.ts` ~riga 20 va reso testabile).

- [x] V1-073 Proposte di repertorio davvero diverse e riconoscibili — responsabile: data-engineer — dipende da: V1-023
  Criteri di accettazione:
  - Problema visto sui dati veri del livello 2 (2026-12-22): le due proposte per il Bianco sono «King's Pawn Game» e «King's Knight Opening», cioè una contiene l'altra (1.e4 e 1.e4 e5 2.Cf3), con nomi troppo generici per un principiante; l'Italiana ha un albero completo ma non viene proposta. Lo stesso va controllato per il Nero («King's Knight Opening: Normal Variation» e «Four Knights Game»).
  - `selectProposals` non sceglie insieme due chiavi quando la posizione di una sta sulla linea dell'altra; a parità di criteri preferisce la chiave più specifica. La regola usa solo i dati (posizioni e metriche), nessuna preferenza scritta a mano. Se così le proposte scendono sotto 2 per colore, si dichiara e non si riempie.
  - Regola in DECISIONS (DA RIVEDERE), test con i casi sopra, `npm run validate` al 100%, elenco delle proposte prima e dopo.
  - Dalla seconda revisione di V1-023: `data:piani --pubblica` rifiuta anche un calo del numero di schede (stesso controllo e `--accetta-calo` di `data:repertori`, `scripts/data-piani.ts:175-189`); in DECISIONS una riga sull'esito dei budget e sulle 179 posizioni senza analisi.

- [x] V1-024 Caricamento dei dati nell'app (`src/data`) — responsabile: data-engineer — dipende da: V1-005, V1-023
  Criteri di accettazione:
  - `fetch` + `DecompressionStream` (lettura diretta se il file non è gzip), secchi FNV-1a, cache in memoria, errore gestito ("Dati non ancora scaricati").
  - Test unitari sui file del lotto ridotto.

- [x] V1-075 Spiegazioni automatiche: più «perché» — responsabile: data-engineer — dipende da: V1-023, V1-072
  Criteri di accettazione (VISION 1 e 3.4: il cuore dell'app è il perché di ogni mossa):
  - Problema visto dal director sul lotto vero del livello 2 (2026-12-22): i testi sono veri ma poveri. In 64 mosse su 239 la spiegazione base dice solo la valutazione («Dopo questa mossa la posizione è in equilibrio»).
  - Nuovi tipi di fatto calcolabili con chess.js e verificati da `verifyFact`, con il verificatore indipendente: case centrali controllate dalla mossa, linea aperta per alfiere o donna, arrocco fatto o reso possibile, pezzo che viene difeso, cattura e ricattura, pezzo inchiodato, principio seguito (riusando `src/core/chess/migliora.ts`). Solo fatti della posizione: mai intenzioni («vuole», «prepara») senza la linea del motore.
  - I fatti si ordinano per importanza; la base ne mostra al massimo 2-3, prima il perché e poi la valutazione. «Ha già sviluppato almeno un pezzo» non si usa da solo quando c'è un fatto più preciso.
  - Obiettivo misurato: le spiegazioni base con la sola valutazione scendono sotto il 5% nel lotto del livello 2; quelle rimaste sono elencate.
  - Ritocco di lingua: «nel 11,4%» → «nell'11,4%» (anche 8 e 80-89, 1 e 11), nomi con forma italiana dove il glossario la prevede.
  - `npm run validate` al 100%, TEMPLATE_VERSION aumentata, test. Validazione del chess-validator su un campione.

- [x] V1-076 Confutazioni precalcolate (`conf/`, SPEC 3.10.1) — responsabile: data-engineer — dipende da: V1-023, V1-032
  Criteri di accettazione:
  - Nessun compito generava i file `conf/<hh>.json.gz`: senza, ogni errore in allenamento dipende dal motore del telefono. Le valutazioni C4 del livello 2 ci sono già.
  - File nel formato di SPEC 3.10.1, nel manifest, entro i budget; `reports/data/confutazioni.json` con la quota di partite coperte; `npm run validate` rigenera e verifica le spiegazioni `confutazione` (V6) e controlla più di 0 contenuti.
  - L'allenamento usa la confutazione salvata quando esiste (test con un file vero).
  - Visto dal director in V1-043 (`telefono-errore.png`): 1.d4 d5 2.a3 dà «Non è questa» e «Spiegazione non disponibile». Una mossa imprecisa ma non punita con materiale deve avere comunque un perché vero: quanto perde rispetto alla mossa giusta (o che la differenza è piccola), che cosa concede secondo i fatti di V1-075, e che cosa fa invece la mossa giusta. Vale anche dal vivo. Obiettivo: «non disponibile» solo se manca davvero l'analisi; quota misurata sulle 5 mosse sbagliate più giocate di ogni mia posizione del livello 2.

- [x] V1-025 Pipeline completa (tutti i livelli) — responsabile: data-engineer — dipende da: V1-023, V1-073, V1-075, V1-076
  Criteri di accettazione:
  - `npm run data:tutto` produce i dati di tutti e 5 i livelli entro i budget di SPEC 5 (≤ 25 MB compressi, ogni file ≤ 5 MB).
  - `npm run validate` al 100%; riepiloghi in `reports/data/` con fonti, conteggi e tempi.
  - Una voce in `docs/REPORT.md` (sezione fonti) con archivi, date e parametri usati.
  - Ritocchi dalla revisione di V1-013 (`scripts/data-frequenze.ts`, `scripts/lib/frequenze.ts`), da fare **solo a corsa completa ferma** (la corsa lunga usa questi file): (1) checkpoint scritto prima dell'indice, o in due `try` separati, così un errore di `salvaIndice(false)` non salta `salvaCheckpoint(false)`; (2) `leggiFileFrequenze` controlla che `entries` esista e che `f.src` sia uguale a `idFonteLivello`, con messaggio chiaro; (3) un secondo segnale d'interruzione esce subito anche durante l'attesa di 60 s dopo un 429; (4) dal riavvio del 2026-12-18: la corsa si era fermata dopo un "fetch failed" senza ripartire (processo morto o bloccato, causa non accertata): aggiungere un controllo che esca con errore se nessuna risposta arriva per più di 10 minuti, così il ciclo di ripartenza la rilancia.
  - Ritocchi minori dalla revisione di V1-070. Vanno fatti **solo quando nessuna lettura dell'archivio è in corso**, perché la lettura usa questi file:
    - (1) `scripts/lib/archivio-ripartibile.ts:224`: non mandare `If-Range` con un etag debole (`W/…`); affidarsi a `Content-Range` e alla dimensione;
    - (2) `scripts/lib/valutazioni.ts:256` e `:297`: quando si ripristinano le statistiche dopo una caduta, azzerare o salvare anche l'insieme `sotto`;
    - (3) test per la risposta 416, per un 206 senza `Content-Range` e per un frame che finisce con un carattere non ASCII;
    - (4) `ritentabile` (`archivio-ripartibile.ts:80`): riconoscere «flusso fermo» con una classe di errore dedicata, non dal testo del messaggio;
    - (5) i file `.tmp-<pid>` lasciati da `scriviSicuro` dopo un `kill -9` vanno ignorati da git, oppure ripuliti all'avvio.
  - Da V1-066: il lettore di `frequenzeDaScaricare` in `data:frequenze` è diventato il compito V1-071.
  - Ritocchi minori dalla seconda revisione di V1-018:
    - (1) `scripts/verifica-segno-archivio.ts` ~37: togliere il filtro sul segno del materiale e stampare «uguale/diverso» con un controllo automatico;
    - (2) `data-valutazioni.ts`: il commento su Ctrl+C (~15-16) va al suo posto, e i numeri scritti a mano (~219, 248) vanno presi da `MIN_PVS_MY_POSITION`;
    - (3) `valutazioni.ts` ~582: `leggiValutazioniNote` chiede sempre 3 linee anche per le posizioni dell'avversario, dove ne basta 1; correggere oppure segnare DA RIVEDERE;
    - (4) `valutazioni.ts` ~862: un motivo apposito per le valutazioni scartate oltre la profondità 200;
    - (5) `valutazioni.ts` ~750: `continue` salta `s.dopoRisultato()`;
    - (6) con `--senza-stockfish`, `--minacce` va segnalato e non ignorato in silenzio;
    - (7) una prova manuale di Ctrl+C con `--prova --limite-righe`.
  - Dal collaudo di V1-039: senza ricerca, Esplora comincia con Amar, Amsterdam e Anderssen. Con le statistiche di tutti i livelli, salvare in `openings.json.gz` (budget 150 KB) un dato di popolarità con la sua fonte, e mettere in cima le aperture più giocate alla fascia dell'utente.
  - Dalla schermata Posizione (V1-040), visto dal director:
    - `pos/` oggi contiene solo le posizioni degli alberi (734, ambito ridotto di V1-023): nella pipeline completa ci vanno anche quelle di C1, C2 e C3 con statistiche o valutazione, entro i budget, così Esplora funziona su tutte le aperture;
    - molte mosse giocate spesso hanno valutazione «n/d» perché la posizione che segue non è pubblicata (esempio: 1.d4 e6 2.Af4, 23% al livello 2). Salvare per ogni mossa mostrata la valutazione della posizione che segue, presa dalla cache dei figli dell'archivio o calcolata, con la profondità. Obiettivo: nessun «n/d» tra le mosse giocate almeno nel 5% dei casi, o l'elenco dei casi rimasti.
  - Dal collaudo di V1-040: al livello 2, 63 dei 97 nomi italiani non hanno mosse nella posizione dell'apertura (Londra, Najdorf, Francese d'avanzamento, Nimzo-Indiana…). Ogni apertura con nome italiano deve avere statistiche e valutazione in `pos/`, a tutti i livelli in cui è giocata abbastanza; l'elenco dei casi rimasti va nel riepilogo.

### D. Scacchiera e motore

- [x] V1-026 Scacchiera: mosse e aspetto — responsabile: board-dev — dipende da: V1-001, V1-003
  Criteri di accettazione:
  - Chessground + chess.js: mosse con tocco (casella di partenza e casella di arrivo) e con trascinamento; solo mosse legali; promozione con scelta del pezzo; arrocco ed en passant; orientamento; ultima mossa evidenziata; pezzi cburnett (licenza in `docs/LICENSES.md`); colori di DESIGN 4.6.
  - Ridimensionamento da 360 px al PC senza scorrimento orizzontale; lato multiplo di 8 px.
  - Test unitari della logica e pagina di prova usata dagli e2e su telefono (tocco), tablet e PC.

- [x] V1-027 Scacchiera: frecce, linee, tastiera e suoni — responsabile: board-dev — dipende da: V1-026
  Criteri di accettazione:
  - Frecce verdi piene e rosse tratteggiate, cerchi; animazione di una linea di mosse (400 ms per mossa) interrompibile; "movimento ridotto" rispettato.
  - Mosse da tastiera (es. `e2e4`) e navigazione come DESIGN 7.
  - Suoni sintetizzati con Web Audio, attivabili e disattivabili.
  - Dal collaudo di V1-026: etichette in italiano per caselle e pezzi (DESIGN 4.7, es. "e4, pedone bianco") e uso completo da tastiera; dopo un trascinamento o un'animazione non deve restare un elemento pezzo in più (33 invece di 32); alone dello scacco più visibile sulle caselle scure (valore deciso dall'ux-designer).
  - Ritocchi dalla revisione di V1-026: in `scacchiera.ts` togliere l'assegnazione ripetuta di `data-bloccata` (riga ~311); quando `bloccata` diventa vera, chiudere il pannello di promozione (`chiudiPannello()`) e annullare una selezione attiva (`cg.cancelMove()`), con test e2e.

- [x] V1-028 Motore nel browser — responsabile: board-dev — dipende da: V1-001, V1-005
  Criteri di accettazione:
  - `scripts/copy-engine.mjs` (eseguito prima di build e dev); Web Worker con Stockfish lite single-thread; coda UCI; `go movetime 2000` con profondità massima 18; limite totale 5 s; annullamento; risultato in formato `Evaluation` con profondità.
  - Test e2e: l'interfaccia resta reattiva durante l'analisi; con tempo scaduto o profondità < 10 il risultato è "analisi non disponibile".
  - Ritocco dalla revisione di V1-027: in `src/board/scacchiera.ts` (circa riga 144) `colora` esce subito se `cgBoard()` è `null`.
  - Dal collaudo di V1-027 (`src/board/`): (1) una nuova linea parte sempre dalla prop `fen`: dopo una linea `finita` la si può rifare (oggi dà "illegale, passi 0"); (2) un tasto interrompe la linea anche se il focus è fuori dalla scacchiera (es. sul pulsante che l'ha avviata), per la scacchiera attiva; (3) campo mosse: accetta UCI e SAN internazionale, il segnaposto mostra gli esempi ("es. e2e4 o Nf3"); (4) con due scacchiere, "/" chiude il campo aperto sull'altra; (5) "Blocca" riporta `aria-selected` a false; (6) mossa del lato che non ha il tratto: messaggio "Tocca al bianco/nero" invece di "Mossa non legale".
  - Decisione dell'utente del 2026-12-18 (DECISIONS): il motore completo diventa il predefinito quando è scaricato (V1-063); questo compito prepara il Worker in modo che possa caricare l'una o l'altra variante.

- [x] V1-063 Stockfish completo nel browser (predefinito, proposto al primo avvio) — responsabile: board-dev — dipende da: V1-028
  Criteri di accettazione:
  - Prova di fattibilità su Chromium senza header COOP/COEP: la versione completa a un thread si avvia e analizza; misurate dimensione dei file, memoria usata e nodi al secondo con CPU rallentata 4 volte. Esito in `docs/DECISIONS.md`.
  - Se funziona: download con avanzamento, annullabile e ripartibile, salvato per l'uso offline; proposto al primo avvio come scelta principale (V1-037) e gestibile dalle impostazioni; quando è pronto il motore usa **sempre** la versione completa con gli stessi limiti di tempo; la versione leggera serve solo finché il download non è finito o se il dispositivo non regge. Se non funziona: resta la versione leggera e l'impostazione mostra "non disponibile su questo dispositivo" (decisione dell'utente del 2026-12-18 in `docs/DECISIONS.md`).
  - Dal collaudo di V1-028 (minori): (1) campo mosse, mossa SAN del lato che non ha il tratto (es. "Nf3" col Nero al tratto): messaggio "Tocca al bianco/nero" come per l'UCI, non "Mossa non legale"; (2) dopo "Ricomincia" (cambio della prop `fen`) nessuna casa resta selezionata e `aria-selected` torna false (visto una volta anche dopo "Blocca", non riprodotto: aggiungere un test); (3) `?dev=motore&profondita=0`: chiarire se 0 vuol dire "predefinito" (oggi analisi di 2,2 s e "pronta"); una profondità massima sotto la minima deve dare "analisi non disponibile" oppure essere rifiutata.
  - I ritocchi di design di V1-036 sono stati spostati in V1-037 (li fa il frontend-dev).

- [x] V1-069 Motore completo: ritocchi dopo la revisione — responsabile: board-dev — dipende da: V1-063
  Criteri di accettazione (dal controllo finale di V1-063):
  - (1) Avvio lento ripetuto (`src/engine/completo.ts` ~549-556, `motore.ts` ~335-340): `termina()` cancella `timerAvvio`, quindi un completo abbandonato a 5 s non conta mai come avvio fallito. Un wasm rovinato o un telefono sempre lento non arrivano mai a `non-disponibile`, e a ogni sessione si perdono 5 s e si ricaricano 99 MB. Serve un contatore separato degli abbandoni (per esempio `non-disponibile` dopo 3 sessioni di fila), con test. In alternativa, correggere DECISIONS e segnare il limite DA RIVEDERE.
  - (2) Download con manifest di un'altra versione (`completo.ts` ~402-405, 459, 285): se `m.version !== ENGINE_FULL.version`, errore prima di scaricare, così 79 MB non vanno buttati. Con test.
  - (3) Minori:
    - in `avvia()` (~478-485) `ricalcola()` va in try/catch («non lancia mai»);
    - test con due richieste in parallelo durante l'avvio lento.
  - (4) Dalla revisione di design di V1-035: le coordinate della scacchiera (numeri di riga in alto a sinistra, lettere in basso a destra, CSS `.scacchiera coords` in `src/board`) coprono parte dei pezzi, per esempio la torre in a8. Vanno spostate o ridotte in modo che non coprano i pezzi, con uno screenshot su telefono a 360 px e un e2e che lo controlla.

### E. Motore di allenamento e archiviazione

- [x] V1-029 `core/srs`: pianificazione dei ripassi — responsabile: trainer-dev — dipende da: V1-005, risposta Q6
  Criteri di accettazione:
  - Adattatore `Scheduler` su ts-fsrs 5.4.2: voti Good, Hard, Again; ritenzione 0,9; intervallo massimo 365 giorni; fuzz spento.
  - "Piano di oggi": scadute entro la mezzanotte locale più posizioni nuove, con limiti di default 10 nuove e 100 ripassi (modificabili); l'utente può fermarsi prima o continuare oltre il piano; ordine per scadenza e poi `reach`; una scheda sbagliata torna dopo 3 posizioni.
  - Test con date e fusi orari (mezzanotte, cambio dell'ora legale, UTC e ora locale).

- [x] V1-030 `storage`: IndexedDB — responsabile: trainer-dev — dipende da: V1-005, V1-029
  Criteri di accettazione:
  - Schema v1 di SPEC 3.13 con `idb`: `createdAt`, `updatedAt`, `deleted`; registro dei ripassi solo in aggiunta; migrazioni; `persist()` secondo SPEC con lo stato salvato.
  - Archiviazione piena o non disponibile gestita con un errore chiaro; test con fake-indexeddb.
  - Ritocchi dalla revisione di V1-029 (`src/core/srs/`): (1) `plan.ts` ~36: una scheda con `due` non valida (NaN) non sparisce in silenzio dal piano: inclusa o scartata in modo esplicito, con test; (2) `day.ts` ~34-36: `now` non valido → errore con messaggio chiaro invece di un `RangeError` generico; (3) `day.ts` ~5: `fmtCache` con un limite (trascurabile, facoltativo).

- [x] V1-031 Backup e promemoria — responsabile: trainer-dev — dipende da: V1-030
  Criteri di accettazione:
  - Esportazione JSON (SPEC 3.14) con SHA-256; importazione con i 6 passi, anteprima e una sola transazione.
  - Test: file non JSON, hash sbagliato, versione futura, record non validi → i dati esistenti restano intatti.
  - Promemoria dovuto dopo 7 giorni dall'ultimo backup, se c'è almeno un ripasso.
  - Ritocchi dalla revisione di V1-030 (`src/storage/db.ts`): togliere il commento doppione sopra `closedError` (~riga 69); dare a `closedError` un codice dedicato (es. `chiusa`) invece di `errore`, così l'interfaccia può proporre di ricaricare; con `closed` vero un errore di dati non validi resta `dati-non-validi` (~riga 85).

- [x] V1-032 `trainer`: sessione di allenamento — responsabile: trainer-dev — dipende da: V1-015, V1-024, V1-028, V1-029, V1-030
  Criteri di accettazione:
  - Sessioni "impara" e "ripassa": l'app gioca la mossa dell'avversario secondo le frequenze della fascia (con un seme fisso nei test); voti come SPEC 3.13; suggerimento e salta.
  - Errore: confutazione precalcolata se esiste, altrimenti motore nel browser con spiegazione dal vivo verificata (SPEC 3.10); mossa entro la tolleranza ma diversa dal repertorio: nessuna confutazione e messaggio dedicato.
  - Ricarica a metà sessione senza perdita di progressi (test).

- [x] V1-033 `trainer`: fuori repertorio e statistiche — responsabile: trainer-dev — dipende da: V1-032, V1-004, V1-006
  Criteri di accettazione:
  - Avversario fuori repertorio: controlli dei principi calcolati + suggerimento del motore, al massimo N mosse, nessuna penalità nella ripetizione.
  - Statistiche: linee imparate, da ripassare, posizioni nuove, errori frequenti degli ultimi 30 giorni, dati per il grafico delle ultime 4 settimane.

### F. Guscio dell'app e componenti

- [x] V1-034 Guscio: router, navigazione e temi — responsabile: frontend-dev — dipende da: V1-001
  Criteri di accettazione:
  - Router con `#`; barra inferiore su telefono, barra laterale stretta su tablet e larga su PC (DESIGN 3); temi chiaro, scuro e automatico con i colori di DESIGN 4.1; testi in italiano.
  - Uso completo da tastiera; aree di tocco ≥ 44 px; nessuno scorrimento orizzontale a 360 px.
  - Note basse della revisione di V1-001 applicate a `src/architettura*`: import `node:` vietati in `src/` fuori dai test; rimozione dei commenti in un solo passaggio che salta le stringhe; alternativa `export … from` ridondante tolta; elenco dei globali vietati in `core` completato (`self`, `globalThis`, `indexedDB`, `fetch`, `location`, `sessionStorage`).

- [x] V1-035 Componenti condivisi e pannello spiegazioni — responsabile: frontend-dev — dipende da: V1-034, V1-019, V1-026
  Criteri di accettazione:
  - Pulsanti, schede, chip, segmentato, stepper, stati vuoto, caricamento ed errore (DESIGN 3.12, 4.4-4.9).
  - Pannello spiegazioni: interruttore base/approfondita; chip delle linee in notazione (Q11) che animano la scacchiera; "Analisi non disponibile"; scheda a scorrimento su telefono, colonna su PC.
  - Barra di valutazione orizzontale e verticale, con "n/d" quando manca il dato.
  - Pagina di sviluppo "Galleria dei componenti" (DESIGN), esclusa dalla build di produzione, con tutti i componenti nei due temi: è la base delle revisioni dell'ux-designer.
  - Note basse della revisione di V1-034: in `src/app/router.ts` azzerare il flag dei reindirizzamenti automatici dopo il primo render e riunire in una funzione la logica duplicata del primo segmento dell'hash; in `src/app/tema.ts` mantenere i `media` dei meta `theme-color` in modalità automatica. Note minori del collaudo di V1-034: con Shift+G la scorciatoia parte ancora (va ignorata); margine dell'etichetta "Impostazioni" nella barra tablet da ricontrollare con testo ingrandito. Dalla revisione di V1-027: togliere il `waitForTimeout` rimasto in `tests/e2e/guscio.spec.ts`.

- [x] V1-036 PWA e funzionamento offline — responsabile: frontend-dev — dipende da: V1-034, V1-028
  Criteri di accettazione:
  - `vite-plugin-pwa`: manifest (nome, icone 192 e 512, `start_url` e `scope` sotto `/scacchi-aperture/`), precache di app, motore e dati dopo l'evento `load`, avviso "Nuova versione pronta".
  - Test e2e: dopo il primo caricamento l'app funziona offline, compresi i dati; manifest e service worker validi.
  - Dal collaudo di V1-028: oggi il motore offline dà "non disponibile (errore)" perché i file in `public/engine/` (js, wasm, `Copying.txt`) non sono in cache; con la precache un'analisi offline deve riuscire (test e2e).

- [x] V1-037 Primo avvio — responsabile: frontend-dev — dipende da: V1-035, V1-030, V1-036, V1-063
  Criteri di accettazione:
  - Benvenuto, scelta del livello (5 schede), colore, invito a installare (solo se c'è `beforeinstallprompt`), richiesta di archiviazione persistente con lo stato reale, passo «Analisi più forte» con «Scarica il motore completo» come pulsante principale (dimensione e consiglio Wi-Fi visibili, download in background che continua mentre si usa l'app; passo assente se V1-063 dice "non disponibile"); "Più tardi" sempre disponibile; arrivo in Oggi. Il passo va prima disegnato dall'ux-designer in `docs/DESIGN.md` (3.1 e P9).
  - Dopo una ricarica il primo avvio non ricompare (test).
  - I testi d'errore del download vengono da `MESSAGGI_ERRORE` e `MESSAGGI_NON_DISPONIBILE` di `src/engine` (V1-063): non si riscrivono.
  - Ritocchi minori dalla revisione di design di V1-036:
    - (1) nell'avviso di aggiornamento «Più tardi» non va a capo (`white-space: nowrap`, area di tocco di almeno 44 px, larghezza circa 96 px);
    - (2) nelle icone `any` il cavallo è spostato a sinistra di circa il 5% del lato: va ricentrato a occhio;
    - (3) controllare che `apple-touch-icon.png` (180) sia a piena area, senza angoli arrotondati;
    - (4) il margine laterale dell'avviso misura circa 12 px contro gli 8 del design: allineare il codice o DESIGN 4.11b.

- [x] V1-038 Impostazioni e Crediti — responsabile: frontend-dev — dipende da: V1-035, V1-031, V1-063
  Criteri di accettazione:
  - Tutte le sezioni di DESIGN 3.11: in primo piano livello (con conferma), notazione (simboli o lettere), tema, stile scacchiera, spiegazione predefinita, suoni, piano di studio, esporta/importa backup con anteprima, promemoria, persistenza, "Analisi più forte" (V1-063), crediti, versione; tolleranza e profondità massima nella sezione "Avanzate", chiusa di default. Ogni modifica vale subito e resta dopo una ricarica.
  - Pagina "Crediti e licenze" generata da `data/manual/crediti.json`; test e2e: i nomi delle fonti (Lichess, Stockfish) compaiono solo in questa pagina.
  - Dalla seconda revisione di V1-035 (minori, componenti in `src/ui`):
    - (1) dialogo sopra un foglio: Esc e Tab devono agire solo sul pannello in cima (pila dei pannelli o `stopImmediatePropagation`);
    - (2) `CampoRicerca` dentro un foglio: Esc svuota prima il campo;
    - (3) l'interruttore usa `aria-labelledby` solo sul nome, perché la descrizione è già letta da `aria-describedby`;
    - (4) un clic sul velo dopo una selezione di testo trascinata fuori non deve chiudere il dialogo;
    - (5) il toast si ferma quando ci passa sopra il puntatore o il focus (WCAG 2.2.1) e non finisce sotto il velo di un foglio aperto;
    - (6) i tasti A e B del pannello si disattivano con un dialogo aperto;
    - (7) `scripts/build-budget.test.ts` esegue anche `copy-engine` come `npm run build` e controlla che `sw.js` elenchi i 10 SVG dei pezzi;
    - (8) `<AreaToast/>` va montata una volta sola in `App.tsx`.
  - Dal collaudo di V1-035 (minori):
    - (1) nel segmentato Home ed End devono portare alla prima e all'ultima voce;
    - (2) nella scheda spiegazioni, Esc con il focus su un chip deve riportare il focus alla maniglia e non al body;
    - (3) nella galleria, la barra laterale a 360 px ha le etichette attaccate e il testo tagliato: nasconderla sotto i 600 px;
    - (4) il riquadro della voce attiva del segmentato a volte sborda di qualche pixel («Approfondita», selettori a 4 voci a 360 px);
    - (5) nei chip a simboli non ci devono essere spazi attorno a «+» e «#» (deve risultare «xe7+», «e8=♛#»);
    - (6) un doppio clic rapido crea due toast uguali: unire i duplicati.
  - Da V1-037:
    - in primo piano, insieme al livello, anche il **colore preferito** (Bianco, Nero, Entrambi), perché il primo avvio si può saltare con «Più tardi»;
    - il punto (8) della revisione di V1-035 (`<AreaToast/>` una volta sola) è già fatto in V1-037: va solo verificato;
    - se si annulla il download del motore completo senza pezzi salvati, l'indicatore sparisce: «Analisi più forte» deve permettere di riscaricarlo.

### G. Schermate

- [x] V1-039 Esplora e Scheda apertura — responsabile: frontend-dev — dipende da: V1-024, V1-035
  Criteri di accettazione:
  - Ricerca per nome italiano, nome inglese e codice ECO; chip della prima mossa; pagine da 30 con "Mostra altre"; nome italiano con l'inglese accanto; stato vuoto della ricerca.
  - Scheda apertura con "Obiettivo e piani" oppure "Scheda non ancora disponibile per questa apertura".
  - Dalla revisione di design di V1-035: elenco mosse a tre colonne (DESIGN 4.10, PC e tablet) e fila di chip con «1.» davanti alla coppia (telefono), da aggiungere anche alla galleria `?dev=componenti`.
  - Da V1-052: quando il glossario dei nomi italiani è approvato, anche i filtri dei Puzzle mostrano il nome italiano con l'originale accanto. Oggi mostrano il nome inglese (DECISIONS V1-052, DA RIVEDERE).

- [x] V1-040 Posizione (Esplora) — responsabile: frontend-dev — dipende da: V1-039, V1-027
  Criteri di accettazione:
  - Mosse più giocate alla fascia del livello, con barra di frequenza o "Poche partite"; valutazione; pannello spiegazioni; tocco su una mossa per giocarla; indietro, avanti, gira; "Aggiungi al repertorio".
  - Posizione senza dati: "Analisi non disponibile", nessun contenuto riempitivo.
  - Dalla revisione di design di V1-035: contenuto «Approfondita» del pannello (DESIGN 4.8: «Alternative» con «mossa · valutazione» e «Linee concrete»), solo dai dati; anche in galleria.
  - Dal controllo di design di V1-035: su PC il pannello accanto alla scacchiera ha una larghezza minima di circa 320 px. Quando manca spazio si restringe prima la scacchiera. Il titolo non va a capo parola per parola e il segmentato non esce dal bordo.
  - Toast sopra la barra inferiore, con un margine di sicurezza, mai sovrapposto alla barra (vale per tutte le schermate).
  - Da V1-052 (DESIGN.md, «Layout generale della scacchiera»): con il telefono in orizzontale (altezza ≤ 500 px) la scacchiera sta a sinistra e la colonna a destra, il pulsante principale è sempre visibile e la pagina non scorre. Serve un e2e a 740x360.
  - «Aggiungi al repertorio» spostato in V1-041 (DECISIONS V1-040).

- [x] V1-041 Repertorio: proposte e scelta — responsabile: frontend-dev — dipende da: V1-040, V1-016, V1-030
  Criteri di accettazione:
  - Segmentato Bianco/Nero; proposte del livello con indicatori a 5 punti, pro e contro, "Obiettivo e piani"; "Scegli questo repertorio" crea il repertorio; le schede di ripasso nascono alla prima risposta in allenamento (DECISIONS V1-041).

- [x] V1-077 Proposte di repertorio comprensibili — responsabile: data-engineer (testi), poi frontend-dev (schermata) — dipende da: V1-041, V1-075
  Criteri di accettazione (visto dal director sulla schermata vera: un giocatore da 1000 non riesce a scegliere):
  - Testi: pro e contro in italiano semplice, senza «punti» né «Un numero da confrontare»; dicono che cosa significa per chi studia (per esempio «Più prevedibile: il 26% delle partite segue le tue linee fino alla quinta mossa, contro l'8%»). Stesse unità della schermata, nomi italiani dove il glossario li ha, stessi fatti verificati. Una differenza trascurabile (per esempio -0,07 contro -0,19 pedoni) non è né un pro né un contro: soglie in `params`.
  - Schermata: in ogni riquadro si vedono le mosse di partenza e una miniatura della posizione; gli indicatori sono compatti e «Come leggere i numeri» li spiega; gli «Altri repertori» sono ordinati per popolarità e più compatti delle proposte (oggi la pagina è alta 5.200 px sul telefono).
  - `npm run validate` al 100%, e2e, giudizio dell'ux-designer.
  - `templates.ts`, metrica `popularity`: `frase` («giocate dal X% delle partite») e `significato` sono sbagliate: il valore è il prodotto delle frequenze delle sole mie mosse. Per il Nero `coverage5` conta su tutte le partite, prima mossa del Bianco compresa: dirlo o misurarla dopo quella mossa. Il testo del verificatore va corretto insieme.
  - Nomi: ogni repertorio mostrato (proposte e altri, tutti i livelli) ha un nome italiano nel glossario se ne esiste uno d'uso comune (es. Sistema Londra accelerato, Tre Cavalli, Pirc, Difesa Indiana), con l'inglese accanto; l'elenco di quelli lasciati in inglese va nel rapporto. Le chiavi generiche («King's Pawn Game» = 1.e4) hanno un'etichetta che dica cosa sono.
  - Dalla revisione: stessa frase sbagliata in `src/core/repertoire/proposals.ts:349`; togliere «punti» (`templates.ts:507`) e «Un numero da confrontare» (:562). Una proposta di ripiego (`scripts/lib/repertori.ts:238`) non deve essere etichettata «Classica e tattica» se non lo è: portare `fallback` nei dati e dirlo nella scheda (SPEC 3.6.4).
  - Dal collaudo (V1-041/042):
    - i riquadri del Nero e i loro pro e contro usano la stessa etichetta («Rispondere 1...e5 a 1.e4»);
    - ogni proposta ha almeno un motivo vero per sceglierla (oggi Londra e Siciliana: «Pro: nessuno»), oppure la scheda dice onestamente per chi non è adatta;
    - i pallini della Teoria distinguono 11 posizioni da 27 (oggi 5 pallini per entrambe): soglie su valori reali;
    - nell'Albero i nomi inglesi delle varianti seguono la regola dei nomi non misti, con la famiglia in italiano quando il glossario ce l'ha.

- [x] V1-042 Repertorio: albero delle linee — responsabile: frontend-dev — dipende da: V1-041
  Criteri di accettazione:
  - Albero indentato con lo stato di ogni nodo (nuova, in studio, imparata), frequenze e motivo delle foglie; "Cambia mossa" mostra solo le mosse entro la tolleranza e ricalcola l'albero.

- [x] V1-043 Allenamento — responsabile: frontend-dev — dipende da: V1-032, V1-033, V1-035
  Criteri di accettazione:
  - Flussi: mossa giusta; errore (mossa annullata, confutazione con frecce rosse tratteggiate animata, "Perché non funziona", "Vedi la mossa giusta", freccia verde, "Perché sì"); suggerimento; salta; avversario fuori repertorio; fine sessione con riepilogo; barra di navigazione nascosta e "Esci".
  - Test e2e su tre viewport con risposte giuste e sbagliate apposta e ricarica a metà sessione.
  - Dalla revisione di design di V1-035: se lo usa, elenco mosse a tre colonne e fila di chip con «1.» (vedi V1-039).
  - Da V1-052 (DESIGN.md, «Layout generale della scacchiera»): con il telefono in orizzontale (altezza ≤ 500 px) la scacchiera sta a sinistra e la colonna a destra, il pulsante principale è sempre visibile e la pagina non scorre. Serve un e2e a 740x360.
  - Da V1-032 (decisione del director): in «Impara» una posizione nuova si **mostra** prima (mossa giusta animata e il suo perché), poi si chiede; il primo tentativo dopo la presentazione è quello che conta.

- [x] V1-044 Oggi e Statistiche — responsabile: frontend-dev — dipende da: V1-043, V1-031
  Criteri di accettazione:
  - Oggi: "piano di oggi" proposto dall'app (ripassi e posizioni nuove, con stima dei minuti) e libertà di farne solo una parte o di continuare ("Ancora 5 minuti"); "Inizia ripasso", "Impara nuove linee", progressi, promemoria del backup, stati "nessun repertorio" e "Hai finito per oggi".
  - Statistiche: tre numeri, grafico delle 4 settimane con tabella per i lettori di schermo, errori frequenti con "Allena questa", filtro per colore.

### H. Spiegazioni scritte dal coach

- [x] V1-045 Spiegazioni di prova per il tono — responsabile: coach-writer — dipende da: V1-023
  Criteri di accettazione:
  - 3 spiegazioni (base e approfondita) su mosse del lotto ridotto, scritte dalle schede dei fatti; `npm run validate` al 100%.
  - Il director le mostra all'utente per un parere; il resto del lavoro non si ferma.
  - Da V1-019: copia leggibile del lessico dei giudizi (`data/manual/lessico-giudizi.json`: radici, cosa le conferma, lato) nella sezione "Lessico dei giudizi" di `docs/CORSO_DA_APPROVARE.md`, perché l'utente la approvi.

- [x] V1-046 Spiegazioni: proposte del livello 1 — responsabile: coach-writer — dipende da: V1-025, V1-045
- [x] V1-047 Spiegazioni: proposte del livello 2 — responsabile: coach-writer — dipende da: V1-046
- [x] V1-048 Spiegazioni: proposte del livello 3 — responsabile: coach-writer — dipende da: V1-047
- [x] V1-049 Spiegazioni: linee principali delle 10 famiglie più giocate ai livelli 2-3 — responsabile: coach-writer — dipende da: V1-048
  Criteri di accettazione (V1-046 → V1-049):
  - Linea principale di un albero = il percorso che segue sempre la mossa dell'avversario con `reach` più alto, fino alla foglia. Spiegazione del coach per ogni mossa della linea principale e per ogni errore dell'avversario incluso come "utile" lungo quella linea.
  - Base 2-4 frasi, approfondita 4-8; solo fatti della scheda; ogni mossa citata in `[[l:...]]` e ogni giudizio con `[[f:n]]`; nessun nome di fonte.
  - `npm run validate` al 100% (V6). Se un lotto supera mezza giornata, il director lo divide per proposta.

### I. Puzzle

- [x] V1-050 `data:puzzle` — responsabile: data-engineer — dipende da: V1-008, V1-011
  Criteri di accettazione:
  - Archivio puzzle letto in streaming (mai salvato intero); filtro di qualità, collegamento alle famiglie tramite `OpeningTags`, selezione e file di SPEC 3.11; quota di tag riconosciuti riportata.
  - Posizione mostrata = posizione dopo la prima mossa; fonte con data ed ETag.

- [x] V1-051 `validate`: puzzle — responsabile: chess-validator — dipende da: V1-050, V1-007
  Criteri di accettazione:
  - Controllo V7 di SPEC 6 (mosse legali, posizione mostrata, difficoltà ricalcolata, famiglie esistenti; con `--profondo` riga uguale all'archivio); test con file rotti.
  - Dalla revisione di V1-050 (`src/core/model/content.ts`): `validatePuzzleIndex` richiede tutti e 5 i livelli di `difficulty` e confronta `file` con `f-<id>` / `t-<theme>`; `validatePuzzle` controlla che `families` e `openingTags` siano elenchi di testi.

- [x] V1-052 Puzzle: modulo e schermata — responsabile: puzzle-dev — dipende da: V1-050, V1-035, V1-030, V1-020
  Criteri di accettazione:
  - Filtri per apertura ("Le mie aperture" in cima) e difficoltà (Facile, Medio, Difficile da SPEC 3.11); risoluzione mossa per mossa (nei matti in 1 vale ogni matto); un secondo tentativo, poi "Vedi la soluzione" con le mosse animate e la spiegazione automatica; serie da 5 con "Ancora 5"; tentativi salvati.
  - Test di risoluzione con promozione e scacco matto; stato "Nessun puzzle con questi filtri".
  - Decisione del director del 2026-12-18 (DECISIONS), dal limite 2 di V1-020:
    - spiegazione della soluzione con fatti verificati **sulla soluzione** dell'archivio dei puzzle, come da SPEC 3.11: `materiale` si ricava rigiocando le mosse della soluzione con chess.js, `matto` vale se la posizione finale è scacco matto secondo chess.js;
    - serve un'estensione di `core/explain` (verifica di questi due fatti su una linea data, senza valutazione del motore), con test, perché oggi `verifyFact` li controlla solo su una valutazione;
    - finché non c'è, per i puzzle si usano solo `tema` e le frasi senza giudizio.
  - Dalla validazione di V1-020: oggi la linea del puzzle si scrive con la formula neutra «Una linea di gioco è …». Per dire «La soluzione è …» serve un fatto dedicato in `core/model` e `core/explain` (id del puzzle, mosse della soluzione dell'archivio in UCI, fonte). `verifyFact` lo conferma solo se la linea citata coincide con quelle mosse ed è legale dalla posizione del puzzle. Servono anche i test.
  - Gli esempi della sezione 6 di `docs/CORSO_DA_APPROVARE.md` segnati «non ancora attivo» (materiale e matto) diventano attivi con questo compito.

- [x] V1-072 `validate`: spiegazioni dei puzzle — responsabile: chess-validator — dipende da: V1-052, V1-051
  Criteri di accettazione:
  - Oggi le spiegazioni dei puzzle nascono nell'app (`fattiDelPuzzle` + template) e `npm run validate` non le controlla: V6 ne conta 0. La terza validazione di V1-052 le ha verificate solo con uno script a parte, su tutti i 22.628 puzzle.
  - Aggiungere a V7, o a un controllo nuovo, la generazione della spiegazione di ogni puzzle pubblicato con lo stesso codice dell'app, e la verifica di ogni fatto con `verifyFact`/`verifyExplanation`: mosse legali, matto, materiale con la regola di `saldoDopoRisposta`, soluzione uguale all'archivio. Una frase che non si conferma è uno scarto.
  - Test con un puzzle alterato (soluzione cambiata, matto falso); `npm run validate` al 100% e tempo di esecuzione riportato.

### J. Corso di fondamenti

- [x] V1-053 Corso: testi del modulo Basi — responsabile: coach-writer — dipende da: V1-005, V1-050
- [x] V1-054 Corso: testi del modulo Tattica — responsabile: coach-writer — dipende da: V1-053
- [x] V1-055 Corso: testi del modulo Principi — responsabile: coach-writer — dipende da: V1-054, V1-006
  Criteri di accettazione (V1-053 → V1-055):
  - Testi originali e brevi in `docs/CORSO_DA_APPROVARE.md` e lezioni in `data/manual/corso/*.json` con stato `bozza`.
  - Esempi: per Basi, posizioni che mostrano regole verificabili con chess.js; per Tattica e Principi, posizioni dai puzzle o dai dati delle aperture. Esercizi dai puzzle del tema e del livello.
  - Dalla revisione della preparazione del modello e di V1-054, minori:
    - `v9-corso.test.ts:147-149`: aggiungere un test con `principi.json` rotto o senza `principles`. Con il file illeggibile, il messaggio «non presente in principi.json» è fuorviante;
    - `corso-tattica.test.ts:321-322`: il test «giudizio non verificato» prova solo una stringa scritta nel test. Va tolto, o reso una funzione vera;
    - `corso-tattica.test.ts:66-208`: i fatti sono scritti a mano per ogni lezione, e solo la lezione 1 è legata al testo con una regex. Serve un controllo per lezione sulle case citate nel testo;
    - `corso-tattica.test.ts:31-34`: i `!` danno errori poco chiari con un file rotto;
    - `corso-tattica.test.ts:233-246`: ci sono controlli ripetuti con `problemiPuzzleId`.

- [x] V1-074 Corso: piani semplici e finali elementari (modulo Principi) — responsabile: coach-writer — dipende da: V1-055, V1-056
  Criteri di accettazione (VISION 3.7, punto 3: «principi dell'apertura, piani semplici, finali elementari»; V1-055 copre solo i principi):
  - Lezioni in `data/manual/corso/`, stato `bozza`, con testi in `docs/CORSO_DA_APPROVARE.md`, stesse regole di V1-053…V1-055 (`expect` completo, ogni frase verificabile nella posizione).
  - Finali elementari: matti con donna e con torre, regola del quadrato e opposizione in re e pedone. Le posizioni vengono dai puzzle pubblicati (temi dei finali) oppure sono verificate con Stockfish, profondità registrata.
  - Piani semplici: solo ciò che i dati dimostrano (struttura dei pedoni di V1-067, schede dei piani, linee del motore). Se i dati non bastano per un piano, la lezione non lo afferma.
  - `npm run validate` al 100%.

- [x] V1-056 `validate`: corso — responsabile: chess-validator — dipende da: V1-053, V1-051
  Criteri di accettazione:
  - Controllo V9 di SPEC 6: nel bundle di produzione solo lezioni approvate; esempi validi e controlli veri con chess.js; esercizi con puzzle esistenti del tema dichiarato. Test con file rotti.
  - Dalla validazione di V1-053 (convenzione del director, DECISIONS V1-053):
    - `expect` è l'elenco **completo** delle mosse accettate: V9 controlla che coincida esattamente con le mosse legali che soddisfano il `check`;
    - V9 controlla anche che la posizione sia legale: un re per colore, il lato che non muove non è sotto scacco, nessun pedone sulla prima o sull'ottava traversa, arrocco ed en passant coerenti. chess.js da solo non lo controlla.

- [x] V1-057 Corso: modulo e schermata — responsabile: puzzle-dev — dipende da: V1-053, V1-035, V1-030, V1-052
  Criteri di accettazione:
  - Indice dei 3 moduli con avanzamento; lezione a passi (concetto, esempio interattivo con "Riprova", esercizi); progressi salvati; con `VITE_CORSO_BOZZE=1` si vedono anche le bozze.
  - Nell'esempio interattivo è giusta ogni mossa di `expect`, che è l'elenco completo (DECISIONS V1-053); ogni altra mossa vale «Riprova».
  - Da V1-052 (DESIGN.md, «Layout generale della scacchiera»): con il telefono in orizzontale (altezza ≤ 500 px) la scacchiera sta a sinistra e la colonna a destra, il pulsante principale è sempre visibile e la pagina non scorre. Serve un e2e a 740x360.
  - Dalla revisione di V1-074: in `finali-04` altre mosse vincono oltre a quella chiesta (e4d4, e4f4): il messaggio di riprova non deve dire «mossa sbagliata», ma ripetere che cosa si cerca.

### K. Rifinitura e pubblicazione

- [x] V1-058 Prestazioni e budget — responsabile: frontend-dev — dipende da: V1-044, V1-052, V1-057
  Criteri di accettazione:
  - `npm run lighthouse`: prestazioni e accessibilità ≥ 90 su mobile.
  - Avvio a caldo ≤ 1,5 s e apertura di una posizione ≤ 300 ms con CPU rallentata 4 volte (test e2e); test di dimensione della build verde.
  - Minori dalla seconda revisione di V1-052:
    - `src/app/stili.css:302`: in orizzontale i pulsanti della testata scendono a 40 px, sotto i 44 px consigliati;
    - `Puzzle.tsx:339-343` e `stili.css:298` ripetono a mano la soglia di 500 px e i limiti 240/640: serve una sola fonte;
    - `caricamento.ts:32`: se i file dei temi finiscono senza arrivare a 5 puzzle, fare un secondo giro sui file delle famiglie;
    - `Puzzle.tsx:468`: il blocco di 400 ms ignora anche l'Invio da tastiera, in silenzio.
  - Da V1-040: allineare SPEC 3.10.5 (il motore completo si avvia aprendo «Posizione», ma la schermata non lo usa) e decidere con l'ux-designer il tablet verticale (una colonna contro DESIGN con pannello a destra).
  - Dal collaudo di V1-040: i caratteri sono in px e ignorano la dimensione del testo impostata nel browser (tutta l'app). Passare a `rem`, con prova a testo raddoppiato su tutte le schermate (DESIGN 8, bloccante).

- [x] V1-059 Revisione del design — responsabile: ux-designer — dipende da: V1-058
  Criteri di accettazione:
  - Confronto degli screenshot di tutte le schermate con i controlli di DESIGN 8; differenze importanti corrette dal frontend-dev e ricontrollate.

- [x] V1-060 Pubblicazione su GitHub Pages — responsabile: release-engineer — dipende da: V1-058
  Criteri di accettazione:
  - Workflow GitHub Actions che pubblica solo dal ramo `main` (cioè dopo che l'utente unisce la pull request); percorso `/scacchi-aperture/` corretto; istruzioni per l'utente in `docs/DEPLOY.md` (compreso l'eventuale passo da fare una volta nelle impostazioni del repository).
  - Da V1-006: la fonte `team-text` (`fonteTeamText()` in `scripts/lib/bundle.ts`) ha come url il generico `https://github.com/`; sostituirlo con l'indirizzo del repository o della pagina "Crediti e licenze" pubblicata, poi rigenerare `data:bundle`.

- [x] V1-061 Collaudo finale completo — responsabile: qa-tester — dipende da: tutti i compiti precedenti
  Criteri di accettazione:
  - Tutti i percorsi di DESIGN 2 su telefono, tablet e PC, offline compreso; rapporto senza problemi bloccanti o importanti aperti.

- [x] V1-062 Riepilogo e pull request — responsabile: director — dipende da: V1-061
  Criteri di accettazione:
  - Esito di `build`, `test`, `test:e2e`, `validate`, `lighthouse` mostrato nella conversazione; `docs/REPORT.md` scritto in linguaggio semplice; pull request verso `main` aperta e **non unita**.

## Versione 2 (avviata dall'utente il 2026-12-28)

Richieste: `docs/VISION.md` punto 4 e indicazioni dell'utente in `docs/DECISIONS.md` («Fase 2»). Specifiche: `SPEC_MEMORIA`, `SPEC_UNICA`, `SPEC_PUZZLE_V2`, `SPEC_ANALISI`, `SPEC_V2`, `DESIGN_V2`. Vale la definizione di «finito» di `CLAUDE.md`. I compiti di dettaglio si aggiungono quando la specifica relativa è pronta.

- [~] V2-001 Nuovo metodo di memorizzazione, logica — responsabile: trainer-dev — dipende da: —
  Criteri di accettazione:
  - SPEC_MEMORIA 1-4, 5.2, 6, 8, 9 con test; nessun voto nato dal copiare; simulazione di 30 giorni con coda stabile; schede della versione 1 valide. (Logica e revisione fatte; resta il collaudo con le schermate, V2-005.)

- [x] V2-002 Specifica dell'app unica senza livelli — responsabile: architect — dipende da: —
  Criteri di accettazione:
  - `docs/SPEC_UNICA.md` con misure sui dati veri, schema 2 completo dei dati utente, compiti piccoli in ordine.

- [x] V2-003 Raccolta generale di puzzle — responsabile: data-engineer — dipende da: —
  Criteri di accettazione:
  - SPEC_PUZZLE_V2 1; `npm run validate` al 100% con la raccolta; dimensioni nei limiti.

- [x] V2-004 Specifica dell'analisi delle partite — responsabile: architect — dipende da: —
  Criteri di accettazione:
  - `docs/SPEC_ANALISI.md`: importazione da Chess.com, Lichess e PGN, giudizi, tempi misurati, collegamento con il repertorio.

- [ ] V2-005 Nuova interfaccia: scelta dell'utente, sistema grafico e maestro — responsabile: ux-designer, frontend-dev — dipende da: scelta fra `docs/proposte/`
  Criteri di accettazione:
  - Stile scelto dall'utente; componenti comuni; maestro con 4 espressioni; tutte le schermate, comprese quelle del nuovo metodo (SPEC_MEMORIA 5 e 7).

- [~] V2-006 App unica: compiti U1-U11 di SPEC_UNICA sezione 5 (con i loro criteri «Finito quando») — dipende da: V2-002
- [x] V2-007 Schema 2 dei dati utente e backup formato 2 — responsabile: trainer-dev — dipende da: V2-002, V2-004
- [~] V2-008 Puzzle con punteggio — responsabile: puzzle-dev — dipende da: V2-003, V2-005, V2-007
- [~] V2-009 Analisi delle partite: compiti A0-A11 di SPEC_ANALISI sezione 7 — dipende da: V2-004, V2-005, V2-007
- [ ] V2-010 Serie e obiettivo del giorno (SPEC_V2) — dipende da: V2-005, V2-007
- [ ] V2-011 Linea del giorno — dipende da: V2-005, V2-006, V2-007
- [ ] V2-012 Sfida a tempo — dipende da: V2-005, V2-007
- [ ] V2-013 Mappa degli errori — dipende da: V2-005, V2-007
- [~] V2-014 Indovina la mossa: dati (calcolo in corso, `npm run data:maestri`) e schermata; `Crediti.tsx` deve mostrare licenza ed elenco delle partite prima di pubblicarle — dipende da: V2-005, V2-007
- [x] V2-017 In `public/data/pos` 674 valutazioni su 42.558 (archivio e cloud di Lichess) hanno due linee con la stessa prima mossa: togliere il doppione e aggiungere il controllo a V3 — responsabile: data-engineer
- [x] V2-018 Mosse consigliate dalla regola `identita` che cedono materiale: 1.e4 e5 2.Qh5 consiglia 2...Nf6 (0) invece di 2...Nc6 (-26, migliore). Contare i casi in cui la mossa consigliata lascia prendere un pedone o più e il motore ne ha una migliore; proporre la regola. **Misurato:** 2 posizioni su 2.303 (`reports/data/cessioni.json`). **Deciso (director, DA RIVEDERE):** si adotta la regola proposta con soglia 0, che cambia solo 1.e4 e5 2.Qh5 — responsabile: data-engineer, poi chess-validator — dipende da: U6-U7
- [x] V2-019 I pesi delle risposte dell'avversario in allenamento (`sessione.ts`, `indice.ts`, `fuori.ts`) usano `opp.freq` di fasce diverse: scrivere negli alberi unici la frequenza su tutte le partite (`tutti`) e usarla — responsabile: data-engineer, poi trainer-dev — dipende da: U6-U7
- [x] V2-020 Correzioni dalla revisione della pipeline U4-U7 — responsabile: chess-validator (a), data-engineer (b) — dipende da: V2-014 (dati), V2-019
  - (a) Controlli indipendenti: V5 (`v5-uniti.ts:86-102`) pretende le fasce extra e ricontrolla `bands`, `fasce`, `da`, `fine` senza riusare il codice che produce i file; V14 (`:39-44`) controlla la completezza e vede gli alberi uniti anche senza `rep/1…5`; V6 (`fasce.ts:19-27`) pretende la fascia giusta nelle frasi automatiche con percentuale; V4 (`:48,66`) scarta `pop`/`popTot` mancanti.
  - (a, resto) V4 scarta 1.126 aperture senza `pop`, ma sono **falsi**: il numero arrotondato su 10.000 è 0 in ogni fascia (massimo 0,499) e la pipeline lo omette apposta (`popolarita.ts:37`). Il controllo deve scartare solo se il ricalcolo dà più di 0 in almeno una fascia.
  - (b) «di solito» solo sopra il 50% anche nella somma (`spiegazioni-coach.ts:57`); avviso con `--livelli` parziale e `popTot` calcolato dopo le frequenze nuove; doppioni tolti prima di scegliere la valutazione (`valutazioni.ts:321`); sospetti 8-10: supplemento delle frequenze, metadati di fonte dalla cache dei figli, perdita e testo della confutazione che non concordano.
- [x] V2-021 Ricerca: abitudine quotidiana, minigiochi, classifica globale (`docs/RESEARCH_HUB.md`) — responsabile: researcher — dipende da: —
- [x] V2-022 Secondo giro di proposte: Oggi (stile 2, menù in basso, pulita e piena), Allenamento, Puzzle e Analisi ben diversi, minigiochi, personalizzazione — responsabile: ux-designer — dipende da: V2-021
- [x] V2-027 (testi corretti; manca la riga in `primoColore` di `scripts/lib/spiegazioni-coach.ts`: `return base === 'P' ? lato : base === 'Q' ? altro(lato) : (base.split(' ')[1] as Colore);`, il controllo che blocca la ripetizione e `data:spiegazioni`) Testi del maestro con la mossa ripetuta («Se il Bianco gioca c3, la tua mossa è c3 Dxe5»): contare, capire se nasce dal testo o da come l'app scrive le mosse, correggere — responsabile: coach-writer, chess-validator — dipende da: V2-020
- [x] V2-028 (fatto per l'utente; resta: spessore da 0,11 a 0,14 di casella (chiesto dall'utente); anche le frecce del maestro a L per il cavallo, `src/board/segni.ts`, insieme a H20; poi collaudo) Frecce dell'utente piene, semitrasparenti, sottili, a L per il cavallo — responsabile: board-dev — dipende da: V2-025
- [x] V2-029 Terzo giro di immagini, minimal: molte meno parole, numeri e icone al posto delle frasi, dettagli solo al tocco, tetto di parole per schermata — responsabile: ux-designer — dipende da: V2-024
- [~] V2-032 Campo `frase` (al massimo 12 parole) per ogni spiegazione: generatore per i testi automatici, coach-writer per quelli a mano, controllo in `validate` (lunghezza, mosse legali, niente che non sia nel testo base). Oggi la prima frase del testo base ha in mediana 16 parole — responsabile: data-engineer, coach-writer, chess-validator — dipende da: V2-020, V2-027
- [ ] V2-030 Voce del maestro (carattere e, se confermato, audio) — dipende da: risposta dell'utente, V2-029
- [ ] V2-031 App in inglese: (a) testi dell'interfaccia separati dal codice, dalle schermate nuove in poi; (b) testi automatici in inglese dai dati; (c) traduzione di testi del maestro e corso, con gli stessi controlli — responsabile: architect, poi frontend-dev, data-engineer, coach-writer
- [ ] V2-026 Gare sulle aperture (idea dell'utente: competere su una o più aperture, all'infinito fino all'errore o a tempo) — prima nella specifica V2-023, poi puzzle-dev — dipende da: V2-023
  - Fase 2, senza server: «Fino all'errore» (una o più aperture a scelta, risposte pescate con le frequenze vere, sempre più rare; si chiude al primo errore), «A tempo» (estende `src/sfida`), «Duello con un link» (stessa sequenza per entrambi da un seme, il link porta seme e punteggio), «Botta e risposta» in due sullo stesso telefono.
  - Una mossa è errore solo se lo dicono i dati (perdita sopra soglia, profondità registrata); una buona mossa fuori dal repertorio vale; posizione senza dati = la linea finisce e se ne apre un'altra, mai un errore.
  - Nessun effetto su `cards` e `reviews`.
  - Fase 3, con il server della classifica: duello in diretta, avversario trovato dall'app, classifica per apertura.
- [x] V2-024 Proposte per PC (e tablet) di Oggi, Allenamento, Puzzle, Analisi e Giochi: composizione propria, tastiera e mouse, non il telefono allargato (chiesto dall'utente) — responsabile: ux-designer — dipende da: V2-022
- [~] V2-025 Frecce e caselle evidenziate dall'utente (chiesto dall'utente) — responsabile: board-dev — dipende da: —
  - PC: tasto destro trascinato = freccia, tasto destro su una casella = evidenziata; ripetere lo stesso gesto toglie; clic sinistro o mossa cancella tutto; colori diversi con Maiusc/Alt; il menù del browser non si apre sulla scacchiera.
  - Telefono: pulsante «Disegna» facoltativo, solo in Analisi ed esplorazione: mentre è acceso il dito traccia e non muove i pezzi (DA RIVEDERE).
  - I segni dell'utente restano distinti dalle frecce del maestro, non si salvano, non danno indizi e non cambiano voto né tempo dell'allenamento.
- [x] V2-023 Specifica di hub personalizzabile e minigiochi «valuta la posizione» e «indovina l'Elo», poi compiti — responsabile: architect — dipende da: V2-022, risposte dell'utente
**Compiti della SPEC_HUB (sezione 11: descrizione, agente, file, criteri).** H20-H47 seguono `docs/proposte/giro-3/`, approvato dall'utente il 2026-12-29.
- [x] H01
- [x] H02
- [x] H03
- [x] H04
- [x] H05
- [x] H06
- [x] H07
- [x] H08 (fatto; manca revisione del chess-validator)
- [x] H09 (edizione A congelata; manca revisione)
- [x] H10
- [x] H11 (V16, V11, V12; manca revisione)
- [x] H12
- [x] H13
- [x] H14
- [ ] H15
- [x] H20
- [x] H21
- [x] H22 (`provvisorie.test.ts` blocca la pubblicazione finché restano schermate provvisorie)
- [x] H21b Correzioni dalla revisione della base grafica (dopo H22, stessi file) — responsabile: frontend-dev
  1. `FoglioSpiegazione.tsx:47-64`: `fondo` non si azzera quando cambia la spiegazione (PC: «non disponibile» con la base presente).
  2. `FraseMaestro.tsx:28`, `hub.css:80-82`: la frase tagliata a 3 righe deve comparire intera nel foglio; senza foglio non si taglia.
  3. `testi/index.ts:43`, `main.tsx:16`: se il pezzo della lingua non arriva, l'app resta senza testi: riserva o nuovo tentativo.
  4. `FoglioSpiegazione.tsx:70-89`: la colonna deve usare `apriStrato` (Indietro la chiude), anche su tablet orizzontale.
  5. `componenti.css:490` e `:31`: i pulsanti si rimpiccioliscono anche con «riduci movimento» del sistema.
  6. `scripts/build-size.mjs` deve contare i `.woff2`.
  7. `settimana.nome.uno` («1 giorni»); nome del riquadro calendario con il dato; punto isolato in `GraficoPartita.tsx:31`.
  8. Prove in `galleria.spec.ts`: testi arrivati davvero, movimento ridotto del sistema, 320 px e testo tagliato, Indietro e cambio mossa a foglio aperto, `data-colori` prima del JavaScript.
- [x] H23 (rivista e corretta; manca collaudo)
- [x] H24 (rivista; manca collaudo)
- [x] H25 (con l'opzione «Ripassi»; manca revisione e collaudo)
- [x] H26 (rivista; manca collaudo; prova e2e dell'avviso `studio()` e dei progressi non a zero)
- [x] H27 (manca revisione e collaudo)
- [x] H28 (rivista e corretta; manca collaudo; prove da stabilizzare: «mossa cambiata» di Oggi su tablet e PC, «tutte le linee ferme» su tablet)
- [x] H29 (manca revisione e collaudo)
- [x] H30 (rivista e corretta; manca collaudo; prove dei puzzle in `tocco-e-scorrimento.spec.ts` da aggiornare dopo H28)
- [x] H31 (manca revisione del giorno e collaudo; «Aiuto» nascosto con CSS: deve diventare una proprietà di `puzzle/Gioco`)
- [x] H32 (manca revisione e collaudo)
- [x] H33 (manca revisione e collaudo)
- [x] H34 (rivista; manca collaudo; Chess.com dal telefono dell'utente ancora non verificato)
- [x] H35 (rivista e corretta; manca collaudo)
- [x] H36 (rivista e corretta; manca collaudo)
- [x] H37 (Posizione fatta; in Analisi va collegato con V2-041; manca revisione e collaudo)
- [x] H38 (revisione in corso; manca collaudo; a 360x640 la tappa 1 scorre di circa 60 px)
- [x] H39 (manca collaudo)
- [x] H40 (manca collaudo)
- [ ] H41 (il link di un duello deve sopravvivere al primo avvio)
- [x] H42 (anticipato alla prima pubblicazione; manca revisione e collaudo)
- [ ] H43
- [ ] H44
- [ ] H45
- [ ] H46
- [ ] H47

- [x] V2-033 Scheda ripassata con l'orologio avanti: la scadenza resta lontana. Se l'ultimo ripasso è nel futuro, la scheda si considera da ripassare — responsabile: trainer-dev
- [x] V2-036 Partenza dei puzzle: al primo «Risolvi» una sola domanda con quattro livelli (600, 1.000, 1.400, 1.800) e «Non lo so» = 1.000, che scrive `puzzleStart`. Senza, chi vale 1.800 impiega 37 puzzle ad arrivare al suo livello (simulazione) — responsabile: puzzle-dev
- [ ] V2-037 Rilettura delle 7 frasi sulle frequenze riscritte dal data-engineer: `w2-three-knights-opening` n. 3 e 8, `b2-king-s-pawn-game-e2e4` n. 5, 7, 10, 11, 19 — responsabile: coach-writer
- [ ] V2-038 Prova instabile `tocco-e-scorrimento` «spiegazione: Puzzle» (dipende dal puzzle estratto): causa e correzione — responsabile: test-engineer
- [x] V2-039 Correzioni della revisione delle gare e dei giochi, dopo la sfida del giorno: due `h1` e fuoco perso in «rivedi» (`gara/Partita.tsx:274,316`); timbro rosso «errore» in una gara finita senza errori (`:319`); puzzle finiti detti «analisi non disponibile» (`gara/Scelta.tsx:125`); Elo letto come «Posizione» (`giochi/Comune.tsx:168`); gara che parte con l'app in secondo piano (`gara/Partita.tsx:58`) — responsabile: frontend-dev
- [ ] V2-040 Testi ancora solo in italiano con l'app in inglese: Corso ed esercizi, `puzzle/Esercizio`, Statistiche, Crediti, frasi di `app/filtro-partite`; allineare SPEC_MEMORIA 1 alla regola unica di «imparata» — responsabile: frontend-dev — seconda pubblicazione
- [x] V2-041 «Disegna» collegato in `analisi/Vista.tsx`; foglio «Scorciatoie» delle Impostazioni sostituito da `ui/Scorciatoie`; attesa al primo avvio senza uscita se il database non si apre mai (`app/App.tsx:83-87,195-204`): «Continua senza i progressi», senza segnare il primo avvio come fatto; «mosse che sai» in `DaDoveParti.tsx:355` con la regola unica di «imparata»; «Aiuto» della sfida del giorno come proprietà di `puzzle/Gioco`; togliere dal menu, dalle tessere e da `PROVVISORIE` `duello`, `botta`, `linea`, `errori`, `maestri` per la prima pubblicazione — responsabile: frontend-dev
- [x] V2-042 Passaggio dalla versione 1: su 6.990 posizioni una sola mossa cambiata (1.e4 e5 2.Dh5: 2...Cc6) e una non più presente, con avviso; prove su `profile` e casi di guasto (manca revisione)
- [x] V2-043 Collaudo, primo giro (1 gennaio), gruppo gare e ordine delle linee: mossa senza esito in «Fino all'errore»; «Rivedi» che va troppo avanti; freccia diversa dal testo; «A tempo» senza punteggio; freccia rossa per la mossa migliore; prima linea dell'apertura scelta che appartiene a un'altra apertura — responsabile: trainer-dev
- [~] V2-044 Collaudo, primo giro, gruppo schermate, dopo V2-041: «Obiettivo e piani» e Statistiche in italiano con l'app in inglese; «Da dove parti» saltato senza aperture porta a una schermata vuota; avviso della copia che copre «Continua» col telefono in orizzontale; passo 2 del primo avvio perso con indietro o ricarica; ricarica in gara e allenamento; partita riaperta senza «Riepilogo» vicino; ingresso a «I tuoi errori» sempre visibile; tessera «Sfida» fatta; partite senza intestazioni; PGN senza mosse accettato; promozione annullabile; «Soluzione» che toglie punti senza dirlo; «Buongiorno» di notte; parole poco chiare («nuove», «Non ancora attivo.», «provvisorie») — responsabile: frontend-dev
- [ ] V2-034 Nomi italiani delle varianti: il glossario copre 285 aperture su 3.865, negli elenchi quelle più comuni restano in inglese («Sicilian Defense: Open»). Regola proposta: famiglia dal glossario e variante originale («Difesa Siciliana: Open»), mai traduzioni inventate; estendere il glossario solo con nomi verificabili — responsabile: researcher (fonti), frontend-dev
- [x] V2-035 `tests/e2e/csp.spec.ts:99` instabile: il tema messo solo in `localStorage` è sovrascritto dal profilo; impostarlo nel profilo — responsabile: test-engineer
- [ ] V2-015 Collaudo completo, controlli finali e pull request — dipende da: tutti i precedenti
- [ ] V2-016 Nuove idee per l'utente in `docs/IDEE.md` — responsabile: director — dipende da: V2-015
