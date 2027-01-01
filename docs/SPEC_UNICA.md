# SPEC — App unica, senza livelli (fase 2)

Decisione dell'utente (2026-12-28, vincolante): niente divisione per livelli, un'app unica per tutti. Dove è in contrasto questo file vale più di `SPEC.md` (3.3, 3.6, 3.8, 3.11, 3.13-3.15), `SPEC_MEMORIA.md` (1, 5) e `SPEC_V2.md` (1.3, 1.4, 3.2). `VISION.md` non si tocca.
Segni: **[MISURATO]** sui dati pubblicati o in cache il 2026-12-28; **[STIMA]**; **[IPOTESI]**.
Parole interne: **fascia** = le 5 fasce di rating delle partite (`Level` nel codice, resta com'è); **giro** = la prima fascia (da 1 a 5) il cui albero contiene una linea. Nessuna delle due si sceglie, e «livello» e «giro» non compaiono mai nell'interfaccia.

## 1. Un albero solo per apertura

### 1.1 Che cosa dicono i dati [MISURATO]
- **Conflitti sulla mia mossa: zero.** Le 83 versioni pubblicate (21 aperture) danno la stessa mia mossa in ogni posizione comune: 0 conflitti sullo stesso percorso, 0 per trasposizione, 0 nelle 10 coppie Nero contro 1.e4 e contro 1.d4. Il motivo è nelle regole: SPEC 3.6.3 usa valutazione, nome e linea dell'apertura, mai la fascia. Non serve quindi scegliere tra mosse diverse; V5 lo controlla (sezione 5).
- **Le risposte dell'avversario invece cambiano.** Gli alberi uniti hanno 4.877 nodi in cui muovo io. Una fascia sola ne contiene: 177, 392, 904, 1.861 o 4.164 (dalla 1 alla 5). Degli errori utili dell'avversario (130) la fascia 3 da sola ne ha 66, la 5 ne ha 40; 19 si vedono solo sotto i 1400.

| Apertura (fasce pubblicate) | Mie posizioni fino al giro 1/2/3/4/5 | Linee intere |
|---|---|---|
| Italiana (1-5) | 13 / 28 / 72 / 166 / 341 | 133 |
| Gambetto di Donna (2-5) | 0 / 29 / 63 / 119 / 283 | 131 |
| Londra accelerato (1-3) | 11 / 26 / 56 / — / — | 29 |
| Scozzese (1-5) | 13 / 26 / 75 / 169 / 352 | 129 |
| Spagnola (2-5) | 0 / 25 / 81 / 180 / 368 | 129 |
| Alfiere (1-4) | 11 / 25 / 69 / 166 / — | 69 |
| 1...e5 (1-5) | 17 / 23 / 51 / 113 / 196 | 69 |
| Siciliana (1-5) | 14 / 23 / 42 / 93 / 171 | 67 |
| Francese (1-5) | 9 / 20 / 30 / 78 / 145 | 62 |
| Caro-Kann (1-5) | 15 / 30 / 43 / 87 / 183 | 84 |
| 1.d4 d5 (1-5) | 4 / 12 / 22 / 47 / 103 | 35 |
| 1.d4 Cf6 (1-5) | 4 / 11 / 22 / 41 / 97 | 38 |

### 1.2 Alternative

| | A. Unione delle fasce (**consigliata**) | B. Albero nuovo sulle partite sommate | C. Fascia di riferimento più le altre |
|---|---|---|---|
| Come | Ogni linea che sta in almeno un albero pubblicato | Una frequenza sola (somma delle 5 fasce), un solo `buildTree` | Si parte dalla fascia 5 e si aggiungono i rami che mancano |
| Dati mancanti | Nessuno | 1.788 posizioni nella prima ondata, circa 3.700 in tutto [STIMA]; almeno 445 valutazioni | Nessuno |
| Costo | 0 richieste, 0 ore di motore | circa 2,4 ore di explorer più il motore, a ondate; nessun albero completo oggi | 0 |
| Errori dei principianti | Tutti | Diluiti: la fascia 1 è l'11,7% delle partite, la 3 il 39,4% | Ci sono, ma con frequenze della fascia 5 l'ordine li mette tardi |
| Risultato | — | Regole, testi e controlli da rifare | Stesse linee di A (non ci sono conflitti), ordine peggiore |

**Scelta: A.** C è il caso più economico richiesto dal brief, ma costa quanto A. Tenere una fascia sola perderebbe tra il 15% (fascia 5) e il 96% (fascia 1) delle mie posizioni.

### 1.3 Che cosa manca ad A [MISURATO]
Su 9.761 nodi e 9.740 mosse:
- **valutazioni:** 0 mancanti, profondità sempre >= 18; **spiegazioni:** 0 mancanti; **frequenze della fascia da cui viene il nodo:** 0 mancanti;
- **confutazioni:** pronte tutte quelle delle fasce da cui viene il nodo (6.915, regola di V14 invariata). Contando anche le altre fasce già scaricate se ne aggiungono 1.759 senza calcoli e al massimo altre 129 con Stockfish (circa 3 minuti [STIMA]);
- **tutte e 5 le fasce nella stessa posizione:** solo in 904 posizioni su 4.227. Colmarle costerebbe 10.906 richieste (7,1 ore) o 3.323 con le fasce chieste insieme (2,2 ore). **Non si fa:** serve solo alla percentuale «di tutti» (3.1), che dichiara quali partite conta.

**Aperture con fasce mancanti: completamento consigliato.** Londra (4, 5), Alfiere (5), Gambetto di Donna (1), Spagnola (1), King's Indian Defense del Bianco (2, già completo in cache): circa 240 frequenze (10 minuti alla velocità misurata, 0,428 al secondo), 40 valutazioni e le confutazioni nuove. Meno di un'ora in tutto [STIMA; le ondate vere possono raddoppiare le richieste]. Restano come sono Tre Cavalli (fasce 1-2), Viennese (1), Lion Defense e Zukertort Opening (5): sono «altre aperture». Completare anche Tre Cavalli, Viennese e Zukertort porterebbe il totale a circa 660 richieste.

### 1.4 Regola di unione (`core/repertoire/unisci.ts`, funzione pura)
`unisciAlberi(alberi: AlberoFascia[]): RepertoireTree`, con alberi della stessa apertura, colore e prima mossa:
1. Un nodo = un percorso di mosse dalla radice. Entra se è in almeno un albero. Ordine: semimossa, giro, `reach` decrescente, percorso.
2. **La mia mossa** è quella degli alberi. Se due alberi ne danno una diversa la funzione lancia un errore: non si sceglie in silenzio.
3. `fasce` = quelle il cui albero contiene il nodo; `giro` = la più bassa; `reach` = quello dell'albero del giro.
4. **Risposte dell'avversario:** l'unione. Frequenza, partite, classe e motivi vengono dalla fascia più bassa che include la mossa, scritta in `da`. Così ogni numero resta quello di una fonte vera (Regola n.1); non si fanno medie.
5. `fine` = fasce in cui il nodo è una foglia. **Una linea finisce anche lì**, non solo alle foglie dell'albero unito: è ciò che dà linee corte a chi comincia. `leaf` = motivo della fascia più alta.
6. `excluded` = come al punto 4, tolte le mosse incluse da un'altra fascia e quelle con `campione-piccolo` (non usate da `scegliUscita`).

```ts
interface RepertoireTree {
  id: string;                 // "w-italian-game", "b-sicilian-defense-e2e4": quello della v1 senza la cifra
  color: Color; key: string; label?: string; firstMove?: string;
  bands: Level[];             // fasce unite
  params: Record<string, Record<string, number>>;   // per fascia
  nodes: TreeNode[];          // TreeNode + giro, fasce, fine?; OppMove + da
  metrics: { solidityCp: number; popularity: number; positions: number[] };  // positions: mie posizioni fino a ogni giro
}
```

### 1.5 Ordine delle linee
**Giro, poi `reach` nella fascia del giro (decrescente), poi id.** Dal 2027-01-01 (V2-043, DECISIONS) nello stesso albero le linee dell'apertura scelta vengono prima delle altre risposte dell'avversario. Dentro un giro resta la scelta di SPEC_MEMORIA 1 (prima la linea iniziata). Confronto su 11 aperture: mosse mie, per partita, ancora dentro ciò che ho studiato **[MISURATO]**:

| Ordine | 20 posizioni studiate, fasce 1/3/5 | 80 posizioni, fasce 1/3/5 | Mie mosse nelle prime 5 linee | Linee finite con 20 posizioni |
|---|---|---|---|---|
| **giro** | **2,50 / 2,73 / 2,75** | **2,87 / 3,65 / 4,31** | **3,9** | **8,8** |
| media delle fasce | 2,36 / 2,51 / 2,25 | 2,77 / 3,49 / 4,09 | 4,5 | 7,1 |
| sola fascia 3 | 2,32 / 2,57 / 2,20 | 2,80 / 3,54 / 3,99 | 4,8 | 6,3 |
| sola fascia 5 | 1,68 / 2,06 / 2,90 | 2,28 / 2,94 / 4,45 | 7,0 | 4,2 |

Il giro è il migliore per le fasce 1-4 a ogni quantità provata (10, 20, 40, 80, 150 posizioni). Per la fascia 5 l'ordine «sola fascia 5» è di poco avanti, fino a 0,25 mosse, ma a 150 posizioni la differenza sparisce (5,12 contro 5,13). Limite: dove una fascia non ha dati la mossa conta zero, per tutti gli ordini allo stesso modo.
Lunghezza mediana delle linee per giro, in mie mosse: 4, 4, 5, 6, 7 (massimo 10, 10, 10, 11, 15).

**Cambiamenti in `core/srs/linee.ts`:**
- `lineeDi` crea una linea per ogni coppia (nodo, fascia in `fine`), con `giro` e `reach` di quella fascia. Una linea che è l'inizio di un'altra **vale** se ha un `fine`; due linee con le stesse posizioni restano una (giro più basso). L'id non cambia forma.
- `scegliLinea`: linea iniziata; altrimenti l'albero la cui prossima linea ha il giro più basso; a parità quello con meno posizioni studiate nel giro, in proporzione. `reach` di giri diversi non si sommano né si confrontano.
- `prossimaDomandaProva` usa lo stesso ordine.

### 1.6 Chi è forte salta in fretta
Con Italiana, 1...e5 e 1.d4 d5 le posizioni sono 34, 63, 145, 326 e 640 fino a ogni giro. Chi comincia, con 5 nuove al giorno, chiude i primi due giri in 13 giorni. Chi è forte con 8 al giorno arriverebbe a 145 in 18 giorni: troppo lento.
- **«La so già»** all'inizio di ogni tappa: la linea si gioca dalla mossa 1 senza spiegazioni né aiuti (stesso motore di `creaProvaIniziale`). Le posizioni nuove giuste prendono la scheda con voto `Good` e **non consumano le nuove di oggi**; al primo errore si torna a «Impara» da quella posizione. Poi si propone la linea seguente, finché si vuole.
- **Prova iniziale** (SPEC_MEMORIA 5.2): resta di 12 posizioni; se gli errori sono al massimo 2 si offre «Continua la prova», 12 alla volta.
- **Primo ripasso scaglionato:** con molte schede create in un giorno, «domani» darebbe un muro di ripassi. Per queste due strade `due` cade tra 1 e 7 giorni dopo, secondo il posto della linea nella sessione (`1 + posto mod 7`). Stabilità e voti restano quelli di ts-fsrs. **DA RIVEDERE.**

Così la profondità la decide ciò che uno sa davvero, non una casella.

## 2. Proposte di apertura
Una sola schermata, tre gruppi, **8 proposte**. In ogni gruppo una è già indicata come «Per cominciare» (la prima); si può confermare tutto con un tocco.

| Gruppo | Proposte, in ordine |
|---|---|
| Con il Bianco | Italiana · Gambetto di Donna · Londra accelerato |
| Contro 1.e4 | 1...e5 · Siciliana · Francese |
| Contro 1.d4 | 1...d5 · 1...Cf6 |

**Regola (sostituisce SPEC 3.6.4, categorie comprese), ricalcolabile dai dati:** candidate = alberi con almeno 4 fasce, solidità >= −60 cp, non generici (nessun'altra apertura pubblicata dello stesso colore passa dalla loro posizione). Poi:
1. la più giocata sommando le 5 fasce (Italiana 18,1%, 1...e5 52,5%, 1...d5 50,8%);
2. la più giocata tra quelle non simili (`PROPOSALS_MAX_SHARED_MOVES` 0,5), per il Bianco con un'altra prima mossa (Gambetto di Donna 6,9%, Siciliana 12,7%, 1...Cf6 16,4%);
3. tra le rimanenti non simili, quella con meno posizioni fino al giro 3 (Londra 56, Francese 30).

La Londra entra solo dopo il completamento di 1.3; senza, al suo posto esce l'Alfiere. Scozzese e Spagnola hanno in comune con l'Italiana il 72% e il 73% delle mosse: per questo non sono proposte.
- **Altre aperture**, sotto e chiuse: le 10 rimanenti. Le tre generiche del Bianco (1.e4, 1.e4 e5 2.Cf3, 1.d4) restano nei file ma si vedono solo a chi le ha già scelte (`listed: false`).
- **Scheda:** «[28] mosse per cominciare, [341] in tutto» (giro 2 e totale), solidità, quanto è giocata. Dove i primi due giri sono vuoti: «Linee lunghe fin dall'inizio». Pro e contro solo su solidità, popolarità e posizioni; via «sistema / classica e tattica», indici S e T e il messaggio di ripiego.
- **Avanzamento:** «[12] di [28] mosse» fino al prossimo traguardo (la fine del giro in corso), poi il traguardo si sposta. Mai «12 di 341» come unico numero.

## 3. Dove serviva il livello

| Punto | Oggi | Con che cosa si sostituisce |
|---|---|---|
| Esplora, Posizione | fascia del livello | Filtro facoltativo «Partite di»: **Tutti** (predefinito), fino a 999, 1000-1399, 1400-1799, 1800-2199, da 2200. Si ricorda in `localStorage`, non nel profilo |
| Percentuali nell'Albero | «alla fascia» | Stessa funzione di Esplora, su «Tutti» |
| Ordine della ricerca (`Opening.pop`) | 5 numeri | 1 numero: partite sommate |
| Testi automatici con «nella tua fascia» (4.033 su 4.038) | livello 2, poi il più basso | «Nelle partite tra giocatori da 1000 a 1399…», «…sotto i 1000», «…da 2200 in su». Fascia = giro del nodo. Il fatto `frequenza` ha già la fascia: la verifica non cambia. `TEMPLATE_VERSION` + 1, rigenerazione senza rete |
| Testi del coach con frequenza (62 testi, 79 fatti) | frasi tolte alle altre fasce | Si pubblicano se la mossa ha lo stesso posto nella somma delle fasce (66 fatti su 79). Gli altri 13 li riscrive il coach-writer |
| `spiegazionePerLivello` | filtra le frasi | Si toglie |
| Base / approfondita | predefinita dal livello | **Base** per tutti; «Approfondisci» resta accanto |
| Confutazioni, uscita dal repertorio (`trainer`) | `albero.level` | La fascia del nodo: `giro` |
| Difficoltà dei puzzle | centro del livello | Punteggio personale (SPEC_PUZZLE_V2), 1000 all'inizio. Indice dei puzzle: `difficulty` per livello diventa `bands` (quanti per ogni 100 punti) |
| `hangingPiece` per primo ai livelli 1-2 | livello | Punteggio sotto 1400 |
| Corso, esercizi | centro del livello | Lo stesso punteggio; le lezioni hanno già un ordine unico |
| Temi dei puzzle | — | Uguali per tutti |
| Primo avvio | benvenuto, livello, colore, … | Benvenuto, colore, **aperture (sezione 2)**, «Da dove parti» facoltativo, installa, archiviazione. Il passo salvato `livello` diventa `colore` |
| Linea del giorno, `alberiDiRipiego` | proposte del livello | Le tre proposte «Per cominciare». Si pesca solo tra le linee fino al giro dopo quello in corso (minimo 2): su 2.433 linee 1.292 sono del giro 5, inadatte a chi comincia |
| Sfida, mappa degli errori, Maestri | — | Nessun cambiamento |

### 3.1 «Tutti» nel filtro
Somma dei conteggi delle fasce **presenti** nella posizione, con una funzione in `core` usata ovunque (`statisticheDi(record, filtro)`). È esatta: le fasce sono disgiunte. Errore dovuto alle mosse rare non salvate: mediana 0,05%, 95° percentile 0,5%, massimo 2,6% delle partite [MISURATO su 990 posizioni]. Se manca qualche fascia si scrive quali partite si contano («giocatori da 1800 in su»), mai «tutti». Alla radice pesano 11,7 / 30,2 / 39,4 / 17,6 / 1,0%: «Tutti» somiglia a un giocatore tra 1000 e 1800, adatto come predefinito.

## 4. Migrazione dei dati dell'utente

### 4.1 Che cosa si conserva [MISURATO]
Tutte le posizioni di tutti gli alberi v1, a ogni livello, sono nell'albero unico della stessa apertura **con la stessa mossa: 7.498 su 7.498, 100%**. Con le mosse consigliate nessuna scheda riparte da zero. Tutte le 21 aperture restano pubblicate, quindi nessun repertorio scelto sparisce.

| Dato v1 | Dopo |
|---|---|
| Schede e ripassi | Identici: l'id è colore + posizione, senza livello |
| Repertorio scelto | Stesso record; `proposalId` «prop:w2-italian-game» o «tree:…» → `treeId` «w-italian-game» (regola pura, senza leggere i dati); `level` si toglie |
| Mosse cambiate (`choices`) | Restano; si riapplicano su ogni fascia. Se i dati non bastano vale l'avviso che c'è già e le schede non si toccano |
| Record cancellati (`deleted`) | Migrati anche loro, o il backup non passa la validazione |
| Record senza `proposalId`, o con un id sconosciuto | Resta senza `treeId`: Repertorio lo mostra come non disponibile, come oggi; schede ferme |
| `profile.level` | Tolto. Se era 4 o 5 e la spiegazione non era stata scelta, si scrive `approfondita`: chi la vedeva la ritrova |
| `treeCache` | Svuotata, si ricalcola |
| Backup v1 | Si importa con la **stessa** funzione della migrazione |

Le schede studiate a un livello alto contano come già sapute anche nei giri bassi. L'albero diventa più grande (Italiana, livello 2: da 28 a 341 posizioni), ma nessuna posizione nuova si aggiunge ai ripassi: l'avviso, una volta sola, è «Le tue linee ora continuano più a fondo. I progressi sono rimasti.»

### 4.2 Schema 2 completo (IndexedDB versione 2, backup formato 2) — l'unico della fase 2
Sostituisce SPEC_V2 1.3-1.4 per l'elenco. Nessuna pubblicazione prima che sia tutto dentro.

| Archivio | Cambiamento | Backup |
|---|---|---|
| `profile` | − `level`; + `plan.ripassi`, `plan.lastProposalAt` (SPEC_MEMORIA, già nel codice), `plan.dailyGoal` (0, 5, 10, 20), `puzzleStart` (difficoltà iniziale dalla prova, 400-2900) | sì |
| `repertoires` | − `level`, − `proposalId`; + `treeId?` | sì |
| `cards`, `reviews`, `courseProgress` | nessuno | sì |
| `puzzleAttempts` | + `themes?: string[]`, `score?: { r, rd, vol }` (dopo la risposta; assente = tentativo senza punteggio) | sì |
| `answers` (nuovo) | SPEC_V2 1.1; indici `ts`, `ref` | sì |
| `games` (nuovo) | partite importate; indice `playedAt` | sì |
| `analyses` (nuovo) | analisi di una partita, chiave `gameId`; ricalcolabile | no |
| `meta` | + `accounts?: { chesscom?, lichess? }` (nomi utente: solo sul dispositivo) | no |
| `treeCache` | svuotata | no |

```ts
interface ImportedGame extends UserBase {
  id: string;                       // "chesscom:<id>", "lichess:<id>", "pgn:<sha256 delle mosse e della data>"
  source: 'chesscom' | 'lichess' | 'pgn'; url?: string; playedAt?: string;
  white: string; black: string; whiteElo?: number; blackElo?: number;
  myColor?: Color; result: '1-0' | '0-1' | '1/2-1/2' | '*';
  timeControl?: string; startFen?: string; moves: string[]; clocksMs?: number[];
}
interface GameAnalysis {
  gameId: string; formatVersion: number; engine: string; analyzedAt: string;
  positions: { ply: number; eval: Evaluation }[];   // profondità sempre presente
}
```
- **Correzione (director, 2026-12-28):** per `games`, `analyses` e il nuovo archivio `mistakes` valgono i campi di `SPEC_ANALISI.md` 6.1, che sostituiscono quelli qui sopra (niente nomi dei giocatori salvati); `answers.kind` comprende `'errori'`; `profile.plan.minutes` di SPEC_MEMORIA 10.
- `games` e `analyses` vanno confermati da V2-004 **prima** di U3: dopo la pubblicazione non si cambiano senza uno schema 3. Mai password o token in nessun archivio.
- `MIGRATIONS[1]`: `STORE_KEYS_V1` congelato (SPEC_V2 1.3), tre archivi nuovi, poi `profile` e `repertoires` record per record. Funzioni `migraProfilo` e `migraRepertorio` in `core/model/migra.ts`, usate anche da `BACKUP_MIGRATIONS[1]`, che aggiunge `answers: []` e `games: []`. Il tipo `Migration` deve accettare una Promise. Se fallisce, la transazione si annulla e i dati v1 restano intatti.
- `validateBackup` del formato 2 rifiuta `level`: l'hash si controlla sul file com'è, prima della migrazione (già così).

## 5. Pipeline, file, controlli

**Pipeline.** `data:frequenze`, `data:grafo`, `data:valutazioni` non cambiano e lavorano ancora per fascia. `data:repertori` costruisce gli alberi per fascia come oggi, poi `unisciAlberi`, metriche e proposte. L'opzione `--fasce-extra` costruisce le aperture di 1.3 anche dove non sono tra le 12 più giocate della fascia. `data:spiegazioni`, `data:confutazioni`, `data:piani` e `data:schede` leggono `fasce` e `giro` dei nodi al posto di `file.level`. `controllaCalo` confronta con il totale dei file v1 al primo giro.

**File pubblicati.** `rep/1…5.json.gz` (1,47 MB) diventano `rep/index.json.gz` (nomi, metriche, proposte) e un file per albero, `rep/<id>.json.gz`: in tutto circa 0,58 MB, il più grande 49 KB [MISURATO con la forma nuova, prima del completamento]. Si caricano solo gli alberi scelti: al massimo circa 100 KB, oggi fino a 591 KB. `pos/` e `conf/` restano; con le 1.759 confutazioni in più `conf/` cresce di circa 0,1 MB [STIMA]. Budget di SPEC 5 invariati, più: albero <= 80 KB.

**Ricalcolo nell'app** (mossa cambiata o profondità ridotta): si ricostruisce solo nelle `fasce` dei nodi toccati, poi `unisciAlberi`. Caso peggiore, Italiana su tutte le fasce: 1,5 s sul computer di sviluppo [MISURATO], quindi forse 6 s su un telefono [IPOTESI]. Per questo: indicatore «Aggiorno le linee», risultato in `treeCache`, misura con CPU rallentata 4 volte nel collaudo. Per la sola profondità ridotta non si ricostruisce: si tagliano i nodi oltre la mia N-esima mossa.

**`validate`**
- **V1, V2:** tipi nuovi `rep/index` e `rep/<id>`; `sources` con una fonte derivata per albero.
- **V4:** `pop` è un numero, ricalcolato dalla somma.
- **V5:** ricostruisce ogni albero fascia per fascia dai soli dati pubblicati, unisce e confronta nodo per nodo; controlla una sola mia mossa per posizione in ogni albero e in ogni coppia contro 1.e4 e contro 1.d4 (nelle coppie: solo le posizioni comuni a un albero contro 1.e4 e uno contro 1.d4, mai tra due alberi alternativi contro la stessa prima mossa, come Francese e Caro-Kann), `giro` mai decrescente lungo una linea, `da` e `fine` corretti; ricalcola le proposte con la regola della sezione 2.
- **V6:** la fascia scritta nel testo è quella del fatto; vietate «tua fascia» e «tuo livello».
- **V7, V13:** `bands` al posto di `difficulty`. **V14:** «livello che ha la posizione» = `fasce` del nodo, o altra fascia pubblicata in `pos/`.
- Test sull'interfaccia: nessun testo con «Livello 1…5», «fascia» o «tuo livello» (resta ammesso «quasi allo stesso livello»).

**File da toccare**

| Zona | File |
|---|---|
| `core` | `params.ts` (LEVELS diventa BANDS: etichetta della fascia, soglie; via `defaultExplanation` e `puzzleCenter`), `model/{types,repertoire,data,content,user}.ts`, `model/migra.ts` (nuovo), `repertoire/{unisci (nuovo),tree,metrics,proposals}.ts`, `srs/linee.ts`, `explain/{templates,confutazione,regole-testo}.ts`, `statistiche-fasce.ts` (nuovo) |
| `scripts` | `data-{repertori,grafo,spiegazioni,confutazioni,piani,schede,puzzle,aperture,tutto}.ts`, `lib/{repertori,spiegazioni,confutazioni,schede,piani,popolarita,puzzle,dati-pubblicati,livelli-piani}.ts`, `lib/validate/{v1,v2,v4,v5,v6,v7,v8,v13,v14,ricostruzione,indice,file-tipi}` |
| `storage`, `data` | `migrations.ts`, `db.ts`, `backup.ts`, `dati.ts` (`indiceRepertori()`, `albero(id)`) |
| `trainer`, `puzzles` | `sessione.ts`, `confutazione.ts`, `fuori.ts`, `piano.ts`, `partenza.ts`, `indice.ts`; `filtri.ts`, `caricamento.ts`, `esercizi.ts`, `tipi.ts` |
| `app`, `screens` | `primo-avvio.ts`, `impostazioni.ts`; `PrimoAvvio`, `Impostazioni`, `Repertorio`, `AggiungiRepertorio`, `Albero`, `Esplora`, `Posizione`, `Puzzle`, `Oggi`, `Statistiche`, `corso-esercizi`, `impostazioni-backup` (`.tsx`); `repertorio-dati`, `albero-dati`, `posizione-dati`, `esplora-ricerca` (`.ts`) |
| Test e documenti | i test accanto a questi file; 17 file di `tests/e2e` contengono «level» o «livello» (da controllare uno per uno); `REPORT.md`, `DESIGN.md` 3.1, 3.6, 3.11 |

### Compiti in ordine

| # | Compito | Chi | Dipende da | Finito quando |
|---|---|---|---|---|
| U1 | `unisciAlberi`, tipi dell'albero unico, `statisticheDi` | trainer-dev | V2-001 | i numeri di 1.1 escono dai dati veri; un conflitto finto dà errore |
| U2 | `linee.ts`: linee con `fine`, ordine per giro; simulazione di SPEC_MEMORIA 9 sull'albero unico | trainer-dev | U1 | primi due giri prima del terzo; coda stabile a 30 giorni |
| U3 | Schema 2, migrazione, backup 2 | trainer-dev | V2-004, campi dei puzzle | backup v1 veri dei 5 livelli importati senza perdere una scheda |
| U4 | Completamento delle fasce (1.3) | data-engineer | V2-003 chiuso | Londra, Alfiere, Gambetto, Spagnola con le fasce previste |
| U5 | `data:repertori` unito, proposte nuove, V1, V2, V5 | data-engineer | U1 (U4 per la Londra) | `validate` 100%, 8 proposte |
| U6 | Testi con la fascia a parole, confutazioni in più, V6, V14; 13 fatti del coach | data-engineer, coach-writer | U5 | nessun «tua fascia» in `public/data` |
| U7 | `pop` unico, indice dei puzzle per rating, V4, V7, V13 | data-engineer | V2-003 | `validate` 100% |
| U8 | Lettura dei file nuovi, repertorio, ricalcolo, trainer senza `level` | trainer-dev | U2, U3, U5 | mossa cambiata riapplicata; tempo misurato |
| U9 | «La so già», «Continua la prova», ripassi scaglionati (logica) | trainer-dev | U2, U8 | 145 posizioni sapute senza consumare le nuove del giorno |
| U10 | Schermate senza livelli, filtro di Esplora, primo avvio | frontend-dev | U6, U7, U8, V2-005 | test sui testi vietati; e2e aggiornati |
| U11 | Collaudo: migrazione da ogni livello, telefono, tablet, PC, offline | qa-tester | tutti | — |

**Vanno insieme in produzione U1-U10:** i file `rep/` nuovi non si leggono con il codice vecchio. Si lavora sul ramo e si pubblica una volta sola. In parallelo: U2 con U4; U6 con U8. **Non insieme:** U1 e U3 (stesso `types.ts`); U5, U6 e U7 (stesso `validate` e stesso `data:bundle`).

## 6. Rischi e decisioni DA RIVEDERE
1. **Alberi grandi:** fino a circa 370 posizioni per apertura possono scoraggiare. Rimedio: traguardi (sezione 2); il giro 5 non si nomina mai.
2. **Dati nuovi con conflitti:** oggi sono zero, ma nuove valutazioni potrebbero crearne. L'unione si ferma con un errore e V5 lo segnala.
3. **Mossa cambiata dall'utente:** può richiedere frequenze di fasce non pubblicate. Come oggi, se i dati mancano il cambio non si offre.
4. **Rating delle fasce:** sono quelli della fonte delle partite; un 1000 di Chess.com non è lo stesso numero. Nota in Esplora: «Il punteggio può essere diverso da quello di altri siti».
5. **Migrazione senza ritorno:** dopo lo schema 2 la versione vecchia non apre più il database (SPEC_V2 1.3). Prima di pubblicare si prova su copie dei backup v1.
6. Da rivedere anche: soglia di 4 fasce per le proposte, terza proposta scelta per numero di posizioni, ripassi scaglionati su 7 giorni, partite importate nel backup con i nomi dei giocatori.
