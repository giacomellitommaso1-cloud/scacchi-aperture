# SPEC v2 — Le cinque funzioni della seconda fase (VISION 4)

Estende `docs/SPEC.md`; dove è in contrasto vale questo file. L'interfaccia è in `docs/DESIGN_V2.md`, il nuovo metodo di studio in `docs/SPEC_MEMORIA.md`, i puzzle con punteggio in `docs/SPEC_PUZZLE_V2.md`: qui non si ripetono.
Segni: **[MISURATO]** qui il 2026-12-28; **[STIMA]** calcolata da misure; **[IPOTESI]** da verificare.

## 0. Principi e confini

1. Nessuna di queste funzioni scrive in `cards` o `reviews`. Solo l'allenamento normale cambia la ripetizione dilazionata.
2. I calcoli sono funzioni pure: tempo, fuso e seme entrano come parametri.
3. Un solo archivio nuovo (`answers`), una sola migrazione del database e del backup, condivisa con SPEC_PUZZLE_V2.
4. L'utente ha chiesto un'app **senza livelli** (DECISIONS, 2026-12-28). Chi cerca alberi «di ripiego» lo fa da una sola funzione (3.2), così quel cambiamento tocca un punto solo.

| Modulo | Nuovo contenuto | Può importare |
|---|---|---|
| `core/srs/serie.ts` | giorni di studio, serie, settimana | `core/*` |
| `core/srs/linea-giorno.ts` | scelta della linea dalla data | `core/*` |
| `core/maestri/giudizio.ts` | giudizio della mossa in «Indovina la mossa» (app e validatore) | `core/*` |
| `core/model` | tipi e validatori di `answers`, `GuessGame`, indice | come oggi |
| `trainer/mappa-errori.ts` | mappa degli errori sul repertorio | come oggi |
| `puzzles/mappa-temi.ts` | errori per tema | come oggi |
| `src/sfida/` (nuovo) | cronometro, mazzo, stato della sfida | `core/*`, `data`, `storage`, `trainer`, `puzzles`, `sfida` |
| `src/maestri/` (nuovo) | lettura delle partite, stato della partita | `core/*`, `data`, `storage`, `maestri` |
| `screens/` | `Palestra`, `LineaGiorno`, `Sfida`, `Errori`, `Maestri` (un pezzo JS ciascuno) | come oggi |

`sfida` è un modulo a parte perché `trainer` e `puzzles` non possono importarsi tra loro. `src/architettura.test.ts` (tabella `AMMESSI`, elenco `TUTTI`, `PACCHETTI`) si aggiorna nel compito T1.

**Rotte:** `palestra`, `linea`, `sfida`, `errori`, `maestri` in `ROTTE`, `TITOLI` e nelle funzioni della voce evidenziata (DESIGN_V2 0). Parametri: `#/maestri/<id partita>`, `#/allenamento?modo=ripassa&errori=1[&albero=<id>]`. Un indirizzo sconosciuto torna a Oggi, come ora.

## 1. Dati dell'utente

### 1.1 Archivio `answers` (solo aggiunte, come `reviews`)
Serve perché linea del giorno, sfida e partite non lasciano altrove nessuna traccia delle risposte.
```ts
interface ExtraAnswer {
  id: string;          // UUID
  ts: string;          // ISO UTC
  kind: 'linea' | 'sfida' | 'maestri';
  run: string;         // UUID della sessione
  ref?: string;        // linea: id della linea · maestri: id della partita · sfida: assente
  item: string;        // linea e maestri: semimossa ("12") · sfida: "r:<cardId>" o "p:<id puzzle>"
  answerUci?: string;  // assente con «Mostra la mossa»
  result: 'giusta' | 'equivalente' | 'sbagliata' | 'mostrata' | 'senza-analisi';
  ms: number;
  deviceId: string;
}
```
- Un record per posizione a cui si risponde, salvato **subito**; dell'eventuale secondo tentativo non si scrive nulla (`result` è quello del primo).
- `storage.answers = { add, list({ since?, kind?, ref? }), count }`. Indici `ts` e `ref`. Doppioni di `(run, item)`: vale il primo.
- Dimensione [STIMA]: circa 250 byte; 20 al giorno = 1,8 MB l'anno, dentro i 5 MB di SPEC 5.

### 1.2 Campi facoltativi nuovi
- `profile.plan.dailyGoal`: `0 | 5 | 10 | 20` (0 = nessuno; assente = `GOAL.default`).
- `puzzleAttempts.themes?: string[]`: i temi del puzzle al momento del tentativo. I campi del punteggio li definisce SPEC_PUZZLE_V2.

### 1.3 Migrazione di IndexedDB: versione 1 → 2
- `MIGRATIONS[1]` crea solo `answers` (chiave `id`) con i due indici. Nessun archivio esistente si tocca.
- **Attenzione:** la migrazione 1 oggi scorre `STORE_KEYS`. Aggiungere lì `answers` lo creerebbe due volte in un'installazione nuova (`ConstraintError`, l'app non parte). La migrazione 1 deve usare un elenco **congelato** `STORE_KEYS_V1`.
- Non si torna indietro: dopo la pubblicazione, una versione vecchia dell'app non apre più il database. In caso di guasto si pubblica una correzione, non la versione precedente.

### 1.4 Backup: formato 1 → 2
- `BACKUP_FORMAT_VERSION = 2`; `BACKUP_STORES` guadagna `answers`.
- `BACKUP_MIGRATIONS[1]`: aggiunge `stores.answers = []` e lascia il resto com'è. L'hash si controlla **prima** della migrazione (`parseBackup` lo fa già): un file v1 resta integro e importabile.
- Un'app v1 rifiuta un file v2 con «versione più nuova», senza cambiare nulla.
- I campi già aggiunti da SPEC_MEMORIA (`plan.ripassi`, `plan.lastProposalAt`) e quelli dei puzzle escono con lo stesso formato 2: **nessuna pubblicazione della fase 2 prima di T1**, altrimenti nascerebbero file «formato 1» che l'app v1 giudica rovinati.
- Da aggiornare insieme: `STORE_VALIDATORS`, `STORE_ID` (due copie: `core/model/user.ts` e `storage/backup.ts`), `BACKUP_VALIDATORS`, `replaceAll`, l'anteprima dell'importazione e i nomi in `impostazioni-backup.tsx`.

## 2. Serie di giorni e obiettivo

**Eventi** (una «risposta»), ognuno con un istante: ogni `reviews.ts`; ogni `puzzleAttempts.ts` non cancellato (comprende gli esercizi del corso); ogni `answers.ts`; ogni `courseProgress.completedAt` (rende il giorno «studiato», ma non conta nell'obiettivo).

**Giorno:** `localDay(istante, fuso attuale del dispositivo)`. Mai sottrarre 24 ore: il giorno prima si ottiene dal calendario (`giornoPrima`, da spostare da `trainer/statistiche.ts` a `core/srs/day.ts`).

```
giorni  = mappa giorno -> numero di risposte, scartando i giorni > oggi (orologio spostato)
cursore = oggi se è in giorni, altrimenti ieri
serie   = 0; finché cursore è in giorni: serie += 1; cursore = giorno prima
fatte   = giorni[oggi] o 0
settimana = gli ultimi 7 giorni, da oggi-6 a oggi, con studiato sì/no
```
- Ora legale: i giorni di 23 e 25 ore contano uno, perché si confrontano date e non durate.
- Viaggio: cambiando fuso, tutta la storia si rilegge nel fuso nuovo. Una risposta vicina a mezzanotte può passare al giorno accanto. Accettato: salvare il giorno in ogni record complicherebbe backup e sincronizzazione.
- **Velocità:** `Intl` è lento su migliaia di record. Si memorizza il giorno per blocchi di 15 minuti (`floor(ms / 900000)`): i fusi di oggi differiscono dall'UTC per multipli di 15 minuti.
- **Obiettivo raggiunto** = `dailyGoal > 0` e `fatte >= dailyGoal`. «La prima volta nel giorno» (DESIGN_V2 1.2) = all'inizio della sessione `fatte` era sotto l'obiettivo e ora non lo è: nessun dato da salvare.
- Se una lettura fallisce la riga non compare; il resto di Oggi funziona.

## 3. Linea del giorno

### 3.1 Scelta
```
linee  = lineeDi(alberi) con almeno LINE_OF_DAY.minMyMoves mosse mie, id in ordine alfabetico; N = quante
d      = Date.parse(giorno + "T00:00:00Z") / 86400000
giro   = floor(d / N); posto = d mod N
ordine = id ordinati per fnv1a32(giro + ":" + id), a parità per id
scelta = ordine[posto]
se posto = 0, N > 1 e la scelta è l'ultima del giro precedente: ordine[1] (e ordine[0] il giorno dopo)
```
Stessa data e stesso repertorio danno sempre la stessa linea; in un giro ogni linea esce una volta sola, mai la stessa due giorni di fila. Con N = 2 le due linee si alternano (`d mod 2`). `fnv1a32` è già in `core/model/bucket.ts`.
- **Stabilità nel giorno:** alla prima apertura si salva in `localStorage` (`scacchi-aperture:linea-giorno`) `{ giorno, lineaId, mossa }`. Se il giorno è oggi e la linea esiste ancora, vale quella, anche se nel frattempo il repertorio è cambiato. Se `localStorage` manca resta la formula.
- **Fatta:** esiste oggi un `run` di `answers` con `kind: 'linea'` e l'ultima mia mossa della linea.

### 3.2 Quali alberi
Repertorio scelto (`leggiScelti`); se è vuoto, `alberiDiRipiego(dati)`: gli alberi delle proposte del livello del profilo (o 2 se manca). È l'unico punto da cambiare per l'app senza livelli.

### 3.3 Contenuti
Spiegazione della mossa: `posizione(chiave).explanations[uci]`; se manca, «Spiegazione non disponibile». Copertura **[MISURATO]**: 100% delle mosse, mie e dell'avversario, in tutti gli alberi dei cinque file (14.948 su 14.948). Linee per file: 58, 123, 253, 471, 909; mosse mie per linea: mediana 4-7, massimo 15.
La prova usa `answers`; una buona alternativa entro la tolleranza vale `equivalente` e si dice qual è la mossa della linea.

## 4. Sfida a tempo (`src/sfida`)

**Cronometro** (puro, riceve `performance.now()`):
- Stati: `domanda` (il tempo corre), `esito`, `pausa`, `finita`. Il tempo scende **solo** in `domanda`.
- `visibilitychange` verso nascosto e `pagehide` portano in `pausa`; si riparte solo con «Riprendi».
- Il tempo rimasto si calcola dalla differenza tra istanti, mai contando gli scatti dell'intervallo. Se tra due letture passano più di `CHALLENGE.maxGapMs` (telefono sospeso senza avviso) l'eccesso non si conta.
- A tempo finito la domanda a video si può chiudere e **conta**; poi il riepilogo.

**Mazzo** (seme = `fnv1a32(run)`):
- *Repertorio:* posizioni con scheda, non sospese e con la mossa attesa invariata, mescolate; esaurite, la sfida finisce. Servono almeno `CHALLENGE.minPositions`. Una posizione mai studiata non si chiede: contraddirebbe SPEC_MEMORIA (il testo di DESIGN_V2 3.1 diventa «posizioni già studiate»).
- *Puzzle:* mai visti, con rating tra `r − 300` e `r − 50` (`r` = punteggio personale, o il centro di SPEC 3.11 se non c'è) e al massimo 2 mosse da trovare. Se sono meno di 10 si scende di 200 punti alla volta.
- *Misto:* uno e uno, cominciando dal repertorio.

**Giudizio:** un tentativo. Repertorio: mossa attesa → `giusta`; altra mossa entro la tolleranza (`candidatesWithinTolerance`) → `equivalente`, conta tra le giuste; dati non leggibili → `senza-analisi`, non si conta; il resto → `sbagliata`. Puzzle: regole di `giocaPuzzle`, il primo errore chiude.

**Effetti sugli altri dati:** nessuna scrittura in `cards`, `reviews`, `puzzleAttempts`. Un puzzle visto in una sfida vale però come **già visto**: SPEC_PUZZLE_V2 non lo propone per il punteggio, altrimenti il punteggio premierebbe la memoria. `statoTentativi` riceve anche questi id.

## 5. Mappa degli errori

### 5.1 Repertorio (`trainer/mappa-errori.ts`)
Si parte da `reviews` e si tengono solo le risposte che dicono qualcosa:
1. la scheda è nel repertorio attuale e la mossa attesa è la stessa;
2. non `log.alternativa`, non `log.nonGiudicata`;
3. non `log.passaggio`: i passaggi giusti non vengono registrati, quelli sbagliati sì, quindi includerli gonfierebbe la quota di errori;
4. **la prima risposta del giorno locale per ogni scheda**: la ripetizione pochi minuti dopo non è una prova nuova.

`errore` = `rating` 1 e `answerUci` diversa dalla mossa attesa. `Hard` non è un errore (DESIGN_V2, decisione 8).

| Che cosa si mostra | Soglia minima |
|---|---|
| Qualunque classifica | 20 risposte tenute, in tutto |
| Un'apertura (albero) | 10 risposte tenute |
| Una posizione | 2 errori, quindi in 2 giorni diversi |
| Un tema dei puzzle | 5 puzzle diversi |

- Una posizione presente in più alberi conta nel primo, come in `indicizza`: ogni risposta si conta una volta.
- Ordine delle posizioni: errori, poi errori/risposte, poi il più recente, poi `cardId`. Delle aperture: errori/risposte, poi errori, poi nome.
- «Che cosa gioco invece»: la mossa sbagliata più frequente; a parità, la più recente.
- Periodo: ultimi 30 giorni o sempre.
- `Statistiche` mostra le prime 3 voci **della stessa funzione**: `erroriFrequenti` di `calcolaStatistiche` si toglie, così i due elenchi non possono dire cose diverse.

### 5.2 Allenare quelle posizioni
«Allena queste posizioni» apre `#/allenamento?modo=ripassa&errori=1`: `carica` ricalcola la mappa (ultimi 30 giorni, prime 5) e prepara la coda come fa oggi con `scheda`. Nessun elenco nell'indirizzo, quindi una ricarica funziona. È un allenamento vero: qui i ripassi si registrano.

### 5.3 Puzzle per tema (`puzzles/mappa-temi.ts`)
Primo tentativo di ogni puzzle; «non risolto al primo colpo» = `firstTry` falso. Temi da `puzzleAttempts.themes`; per i tentativi della versione 1 si cercano negli 8 file `t-*.json.gz` (123 KB in tutto), altrimenti non si contano. Si mostrano solo i temi con nome italiano approvato (oggi gli 8 di `course/temi.ts`, che va spostato in `core`).

## 6. Indovina la mossa

### 6.1 Che cosa contiene l'archivio [MISURATO su novembre 2026]
`lichess_db_broadcast_2026-11.pgn.zst`: 23.066.630 byte, 36.537 partite, 159,9 MB decompressi. È in formato pzstd: `zlib` di Node da solo restituisce 0 byte senza errore; si legge con `scripts/lib/zstd.ts`.
- **Valutazioni nel PGN:** presenti (`%eval`) in 28.741 partite, il 79%. **La profondità non è scritta da nessuna parte**: non si usano, nemmeno per scegliere le partite.
- Orologi (`%clk`) in quasi tutte le partite di vertice; `TimeControl` è testo libero, quindi la cadenza si ricava dall'orologio alla prima mossa.
- `Event` e `Site` sono irregolari (a volte contengono i nomi dei giocatori o un indirizzo). Il torneo si prende da `BroadcastName`.

### 6.2 Criteri e partite rimaste

| Criterio, applicato in ordine | Partite |
|---|---|
| Tutte | 36.537 |
| Scacchi standard, dalla posizione iniziale | 33.015 |
| Con un vincitore | 24.891 |
| Elo >= 2500 per entrambi (con >= 2400: 1.300; con >= 2600: 457) | 713 |
| Titolo GM per entrambi | 562 |
| Cadenza lunga: orologio >= 60 minuti alla prima mossa di entrambi | 166 |
| Da 20 a 40 mosse del vincitore | 60 |
| Famiglia dell'ultima posizione con nome tra quelle dei repertori pubblicati | 35 |
| Senza doppioni | 35 |
| Vantaggio finale >= 300 cp per il vincitore, profondità >= 18, oppure matto | 34 |

La partita esclusa all'ultimo passo non aveva raggiunto la profondità 18 con 2 milioni di nodi.
Nei file pubblicati i repertori hanno 21 chiavi d'apertura, che appartengono a **18 famiglie** (il brief diceva 22): l'elenco si ricava dai dati, non si scrive a mano.
Delle 35, 14 seguono un albero del colore del vincitore per almeno 6 semimosse; 15 sono Siciliane. Servono quindi più mesi e un tetto per famiglia.

### 6.3 Raccolta
- **Mesi:** da 2025-12 a 2026-11 (404.859 partite secondo `counts.txt`, 250,6 MB), un file alla volta, letti in streaming; restano solo le partite scelte, in `.cache/`.
- Candidate attese: circa 390 [STIMA: 35 × 404.859 / 36.537].
- **Scelta:** ordine per semimosse passate negli alberi del colore del vincitore (al massimo 10), poi Elo più basso dei due, poi id; al massimo 12 per coppia (famiglia, colore del vincitore); ci si ferma a **100 partite**. Con le proporzioni di novembre il tetto lascia circa 130 posti [STIMA]. Se i dati veri ne danno meno, se ne pubblicano meno: i criteri non si allentano.

### 6.4 Quali posizioni si chiedono
Dalla 6ª mossa del vincitore, o dalla prima dopo l'ultima posizione con nome se viene più tardi (mai oltre la 12ª), per al massimo 20 mosse. Una posizione si chiede solo se la mossa della partita perde al massimo 50 cp (`SOUND_LOSS_CP`): così l'app non presenta come modello un errore. Nel campione: 115 su 120 [MISURATO]. Le altre mosse le gioca l'app, come il finale dopo la finestra.

### 6.5 Analisi e tempi
Motore della pipeline (`scripts/lib/stockfish.ts`, Stockfish 19 full, un thread, 64 MB). Misure su 48 posizioni di 12 partite (mosse 9, 15, 21, 27):

| Linee | Nodi | Processi | Secondi per posizione | Sotto profondità 18 | Mediana |
|---|---|---|---|---|---|
| 5 | 1 M | 4 | 0,93 | 45 su 48 | 16 |
| 5 | 2 M | 4 | 1,84 | 19 su 48 | 18 |
| 5 | 2 M | 3 | 2,35 | 19 su 48 | 18 |
| 3 | 2 M | 4 | 1,85 | 2 su 48 | 20 |
| **5** | **4 M** | **3** | **5,28** | **0 su 48** | **20** |

1. **Primo passaggio:** 5 linee, 4 M nodi.
2. **Mossa della partita fuori dalle 5 linee** (8 su 120): analisi della posizione dopo la mossa, 1 linea, 2 M.
3. **Secondo passaggio**, solo dove la quinta linea è ancora «buona» (48 posizioni su 115): 10 linee, 4 M nodi, raddoppio se la profondità è sotto 18. Misurato su 24: 5,30 s, 5 sotto profondità 18 (il raddoppio costa 10,55 s), 16 risolte. Le posizioni in cui **ogni** mossa ha un giudizio passano dal 58% a circa l'86% [STIMA].
4. Dopo un raddoppio ancora sotto 18: la posizione non si pubblica e la mossa la gioca l'app.

**Tempo totale con 3 processi [STIMA]:** circa 170 s per partita, quindi 4,7 ore per 100 partite, più 0,3 ore per il vantaggio finale delle candidate: **circa 5 ore**, sotto il tetto di 6. Con altri lavori in corso sulla stessa macchina il campione di 6 partite è andato circa 1,5 volte più lento: conviene lanciarlo da solo. Lo script salva dopo ogni posizione, riparte da lì e si ferma a 6 ore con le partite complete.

### 6.6 Giudizio (`core/maestri/giudizio.ts`)
Punteggi dal punto di vista di chi muove (SPEC 3.1). `B` = migliore, `P` = mossa della partita, `U` = mossa dell'utente, `Z` = ultima linea calcolata; `soglia = min(B − GUESS.equivalentCp, P)`.

| Caso, in ordine | `result` |
|---|---|
| Stessa mossa della partita | `giusta` |
| Dà matto subito | `equivalente` |
| `U` calcolata e `U >= soglia` | `equivalente` |
| `U` e `P` entrambe >= 500 cp, senza matto per `P` | `equivalente` |
| `U` calcolata e `U < soglia` | `sbagliata` |
| `U` non calcolata e `Z < soglia` | `sbagliata`: per definizione delle linee multiple vale al massimo `Z` |
| `U` non calcolata e `Z >= soglia` | `senza-analisi`, non si conta |

Con `sbagliata` risulta sempre `U < P`: la frase «per il motore è più forte della tua» è vera. Con «Mostra la mossa»: `mostrata`, che conta nel totale ma non tra le buone. La riga con le due valutazioni compare solo se `U` è calcolata, mai con il limite `Z`.

**Precisazioni fissate con il codice (T3):**
- `B`, `P`, `U` si leggono solo da valutazioni con profondità >= 18. Se manca `eval`, o `P` non è né in `eval` né in `played`, il risultato è `senza-analisi` (le prime due righe valgono comunque).
- Alla riga «`Z < soglia`» si aggiunge un'eccezione: se `P >= 500` senza matto e `Z >= 500`, è `senza-analisi`. La mossa potrebbe valere almeno 500, cioè essere `equivalente` per la riga sopra: non si può chiamarla sbagliata.
- Il matto di `played` si conta dalla posizione dopo la mossa: se è a favore di chi ha mosso vale una mossa in più prima di confrontarlo.

**Partita a metà:** è l'ultimo `run` con `kind: 'maestri'`, se non ha tutte le posizioni chieste. Si riprende dalla prima senza risposta. Iniziandone un'altra, la vecchia non è più l'ultima: nessuno stato in più da salvare.

### 6.7 File
```ts
interface GuessGame {
  id: string;                    // ultimo segmento di GameURL
  src: string;                   // fonte `lichess-broadcast` del mese
  url: string; white?: string; black?: string; whiteElo: number; blackElo: number;   // nomi solo se presenti nel PGN
  event: string; date: string; round?: string;
  opening: string;               // id dell'ultima apertura con nome
  winner: 'w' | 'b'; moves: string[];              // UCI, partita intera
  finalEval?: Evaluation;        // assente solo se finisce con matto
  questions: { ply: number; eval: Evaluation; played?: Evaluation }[];
}
// index.json.gz
interface GuessIndexFile {
  formatVersion: 1; license: 'CC-BY-SA-4.0';
  games: { id; url; white?; black?; whiteElo; blackElo; event; date; round?; opening; winner;  // copiati dalla partita
           file: 'g-0' | …;  family: string;  questions: number }[];                             // family = Opening.family
}
// g-<n>.json.gz
interface GuessGamesFile { formatVersion: 1; games: GuessGame[] }
```
- `ply`: indice in `moves`, da 0, della mossa da indovinare (pari se vince il Bianco, dispari se vince il Nero); `questions` in ordine di `ply`, senza doppioni.
- `eval`: posizione **prima** di `moves[ply]`. `cp` e `mate` dal punto di vista del **Bianco** (come in tutto il progetto); linee ordinate dalla migliore per chi muove; `multipv` = linee chieste nell'ultimo passaggio.
- `played`: presente se e solo se `moves[ply]` non apre nessuna linea di `eval`; è la valutazione della posizione **dopo** la mossa (la linea comincia con la risposta dell'avversario), 1 linea, profondità >= 18.
- Mosse in UCI standard (arrocco `e1g1`), anche nelle linee.
- `data:bundle` deve mettere i file di `maestri/` nel manifest: l'app legge solo ciò che è elencato lì.
- `public/data/maestri/index.json.gz` (dati per l'elenco) e `g-0.json.gz` … `g-4.json.gz` da 20 partite. Linee salvate: 8 semimosse la prima, 4 le altre.
- Peso: 1,64 KB per partita compressa [MISURATO su 6 partite con 5 linee]; circa 2,2 KB con il secondo passaggio: **circa 0,25 MB per 100 partite** [STIMA].
- Fonte nuova `lichess-broadcast`, una voce per mese: `version` = ETag e Last-Modified, `license` = `CC-BY-SA-4.0`, `params` = `months`, `gamesRead`, `gamesKept`. Le valutazioni hanno la loro fonte `stockfish-pipeline`.
- Script: `data:maestri` (scarica, filtra, analizza, scrive), poi `data:bundle`.

### 6.8 Licenza
- **Fatti:** il sito dichiara «Broadcast games are released under the Creative Commons Attribution-ShareAlike 4.0 license» ([database.lichess.org](https://database.lichess.org/#broadcasts)). La licenza chiede autore, avviso di licenza, rimando all'esclusione di garanzia, link all'originale e **indicazione delle modifiche** (sez. 3.a); chi pubblica materiale adattato usa CC BY-SA 4.0 o una licenza compatibile (3.b); vale anche per parti sostanziali di una banca dati (sez. 4) ([testo](https://raw.githubusercontent.com/github/choosealicense.com/gh-pages/_licenses/cc-by-sa-4.0.txt)).
- La FAQ di Creative Commons dice che BY-SA 4.0 è **compatibile in una sola direzione** con la GPLv3 e che serve soprattutto quando contenuto e codice non si distinguono ([faq-en.md](https://raw.githubusercontent.com/creativecommons/faq/main/faq-en.md)).
- **Scelta:** non si converte nulla. I file di `public/data/maestri/` restano **CC BY-SA 4.0**, valutazioni aggiunte comprese, separati dal codice GPL: la GPL-3.0, sezione 5, ammette opere indipendenti nello stesso insieme («aggregate», `LICENSE`). Così non si tocca il dubbio seguente: il progetto è GPL-3.0-**or-later**, mentre la compatibilità dichiarata riguarda la versione 3.
- È una lettura tecnica, non un parere legale.
- **Crediti** (`data/manual/crediti.json`, voce `lichess-broadcast`, e `docs/LICENSES.md`):
  - nome: «Partite dei Maestri: archivio delle trasmissioni di Lichess»;
  - uso: «Le partite di "Indovina la mossa". Modifiche: scelta di alcune partite, commenti e orologi tolti, valutazioni di Stockfish aggiunte. Anche questa raccolta è distribuita con licenza CC BY-SA 4.0, senza garanzie.»;
  - licenza: «CC BY-SA 4.0», con il link `https://creativecommons.org/licenses/by-sa/4.0/` (campo nuovo `linkLicenza`); link: `https://database.lichess.org/#broadcasts`.
  - Accanto, un elenco richiudibile con giocatori, torneo e link di ogni partita, preso dall'indice.
- `public/data/maestri/LICENZA.txt` non è possibile: `data:bundle` accetta solo JSON. L'indice ha quindi un campo `license` con lo stesso testo.

## 7. Parametri (`core/params.ts`)
```ts
export const GOAL = { default: 5, choices: [0, 5, 10, 20] } as const;
export const LINE_OF_DAY = { minMyMoves: 2 } as const;
export const CHALLENGE = { minutes: [1, 3, 5, 0], defaultMinutes: 3, minPositions: 5, maxGapMs: 2000,
  rightMs: 600, wrongMs: 1500, puzzleFrom: -300, puzzleTo: -50, puzzleMaxMyMoves: 2 } as const;
export const ERROR_MAP = { minAnswers: 20, minPerOpening: 10, minErrorsPerPosition: 2, minPerTheme: 5,
  maxPositions: 10, trainPositions: 5, windowDays: 30 } as const;
export const GUESS = { minElo: 2500, title: 'GM', minClockMinutes: 60, minWinnerMoves: 20, maxWinnerMoves: 40,
  finalAdvantageCp: 300, maxGames: 100, maxPerGroup: 12, treePliesCap: 10, firstMove: 6, lastFirstMove: 12,
  maxQuestions: 20, equivalentCp: 30, decisiveCp: 500, multipv: 5, nodes: 4_000_000, playedNodes: 2_000_000,
  multipvWide: 10, gamesPerFile: 20, maxHours: 6 } as const;
// BUDGET: maestriTotalBytes 1 MB, maestriFileBytes 150 KB
```

## 8. Budget
- **Dati:** oggi 15,3 milioni di byte [MISURATO in `dist/data`]; più al massimo 5 MB di puzzle generali e circa 0,25 MB di partite: circa 21 MB su 32.
- **Primo caricamento:** oggi 42 KB su 150 [MISURATO, build del 25 dicembre]. Rotte e titoli aggiungono meno di 1 KB; schermate, `sfida` e `maestri` arrivano dopo. In Oggi si aggiunge solo `serie.ts`.
- Ogni schermata nuova <= 50 KB compressi (attese sotto 10). Calcolo della serie con 40.000 eventi <= 100 ms in Node. Offline: i file nuovi entrano da soli nella precache.

## 9. Validatore (`npm run validate`)
- **V1, V2:** tipi `maestri` in `file-tipi.ts`; `lichess-broadcast` in `SOURCE_KINDS` con i parametri obbligatori; `license` esattamente `CC-BY-SA-4.0`.
- **V11:** i due limiti nuovi di `BUDGET`.
- **V12:** se una fonte pubblicata ha licenza CC BY-SA, i crediti devono avere la voce, `linkLicenza` e la parola «Modifiche».
- **V15 (nuovo), Indovina la mossa:** partita legale dall'inizio alla fine; vincitore coerente (matto, o `finalEval` >= 300 cp a profondità >= 18); Elo, durata e famiglia entro i criteri; `opening` ricalcolata; nessuna partita doppia; indice uguale ai file. Per ogni domanda: tratto al vincitore, dentro la finestra, profondità >= 18, linee legali, ordinate e in numero giusto (o tutte le mosse legali), `played` presente se e solo se serve, perdita della mossa della partita <= 50 cp, e `giudizio` che dà `giusta` alla mossa della partita. Con `--profondo`: confronto con il PGN in cache. [STIMA: pochi secondi]
- Titolo GM e orologio non sono nei file pubblicati: li controlla lo script, V15 solo con `--profondo`.

## 10. Test richiesti
- **Serie:** Europe/Rome a cavallo del 2026-10-25 e del 2027-03-28; risposta alle 23:59 e alle 00:01; oggi vuoto; buco di un giorno; date future; cambio di fuso; confronto con il calcolo ingenuo su date casuali con seme.
- **Linea:** stessa data, stessa linea; N giorni dentro un giro danno N linee diverse; mai due giorni uguali di fila nemmeno al cambio di giro; N = 0, 1, 2; repertorio cambiato nel giorno.
- **Sfida:** pausa, salto di tempo, tempo che finisce durante una domanda; **`cards`, `reviews` e `puzzleAttempts` identici prima e dopo**.
- **Mappa:** ogni soglia appena sotto e appena sopra; `alternativa`, `nonGiudicata`, `passaggio`; due errori nello stesso giorno contano uno.
- **Giudizio:** una prova per ogni riga di 6.6, con Bianco e Nero e con i matti.
- **Archivio:** da v1 con dati a v2 senza perdite; installazione nuova; importazione di un backup v1 **vero**, salvato come file di prova prima di T1; v2 rifiutato dalla versione 1; esporta e importa v2.
- **E2E:** i percorsi di DESIGN_V2 a 360 px, offline, con ricarica a metà; app in secondo piano durante la sfida.

## 11. Ordine di costruzione

| # | Compito | File principali | Dipende da |
|---|---|---|---|
| T1 | `answers`, migrazione 2, backup 2, campi facoltativi, parametri, tabella dei confini | `core/model`, `core/params.ts`, `storage`, `architettura.test.ts`, `impostazioni-backup.tsx` | V2-001 chiuso; accordo con i campi dei puzzle |
| T2 | Serie e linea del giorno, calcolo | `core/srs/serie.ts`, `linea-giorno.ts`, `day.ts` | — |
| T3 | Giudizio della mossa e tipi delle partite | `core/maestri`, `core/model` | T1 |
| T4 | `data:maestri`: scarico, filtri, analisi (circa 5 ore in sottofondo) | `scripts/data-maestri.ts`, `scripts/lib/maestri.ts`, `package.json` | T3 |
| T5 | V15, V2, V11, V12 e crediti | `scripts/lib/validate`, `crediti.json`, `LICENSES.md`, `Crediti.tsx` | T3 (si prova sulle prime partite di T4) |
| T6 | Rotte, Palestra, riga dell'obiettivo in Oggi e Impostazioni | `router.ts`, `navigazione.ts`, `Sezione.tsx`, `Oggi.tsx` | T1, T2 |
| T7 | Schermata Linea del giorno | `LineaGiorno.tsx` | T2, T6 |
| T8 | Mappa: calcolo, schermata, allenamento mirato | `mappa-errori.ts`, `mappa-temi.ts`, `Errori.tsx`, `Statistiche.tsx`, `allenamento-dati.ts` | T1, T6 |
| T9 | Sfida: logica, poi schermata | `src/sfida`, `Sfida.tsx` | T1, T6; punteggio dei puzzle, se pronto |
| T10 | Indovina la mossa: lettura, stato, schermata | `src/maestri`, `Maestri.tsx`, `data/dati.ts` | T3, T4 (bastano 20 partite), T6 |
| T11 | Collaudo, Lighthouse, budget | — | tutti |

**In parallelo:** T2 con T1; poi T4, T5 e T6; poi T7, T8 e T9, che toccano schermate diverse. **Non insieme:** T1 con SPEC_MEMORIA o i puzzle con punteggio (stessi `types.ts`, `user.ts`, `params.ts`); T4 con altri calcoli del motore. Se l'interfaccia verrà rifatta, le schermate usano solo i componenti comuni di `ui/`.

## 12. Decisioni DA RIVEDERE
1. Un archivio unico `answers` per le tre attività, senza toccare i ripassi.
2. La serie segue il fuso attuale del dispositivo, anche per i giorni passati.
3. Nella sfida si chiedono solo posizioni già studiate; i puzzle visti lì non valgono per il punteggio.
4. La mappa conta la prima risposta del giorno per posizione e ignora i passaggi.
5. 100 partite, solo GM da 2500 Elo a cadenza lunga, al massimo 12 per famiglia e colore.
6. «Quasi equivalente» = entro 30 cp dalla migliore, o non peggiore della mossa della partita.
7. La raccolta delle partite resta CC BY-SA 4.0, separata dalla GPL del codice.
8. Nomi dei giocatori ed Elo sono pubblicati perché servono all'attribuzione: sono dati di tornei pubblici, ma `CLAUDE.md` vieta i dati personali e la conferma spetta all'utente.
