# SPEC — Hub personalizzabile, serie, minigiochi e gare (fase 2)

Completa `SPEC_V2`, `SPEC_UNICA`, `SPEC_MEMORIA`, `SPEC_ANALISI`, `SPEC_PUZZLE_V2`, `DESIGN_V2`; dove è in contrasto vale questo file (elenco in 0.2).
Segni: **[MISURATO]** il 2026-12-29 sui file della cartella di lavoro; **[STIMA]**; **[IPOTESI]**; **[A]** = dipende dalle immagini del secondo giro, non ancora approvate.

## 0. In breve

### 0.1 Scelte
1. **Un solo schema 2**, con una borsa di preferenze aperta (`prefs`): un tema, un riquadro o un maestro nuovo non richiederà un altro cambio.
2. **La serie si calcola**, non si salva. Si salva solo il giorno locale di ogni risposta.
3. **Il programma di oggi garantisce le 5 risposte**: se i ripassi sono pochi aggiunge puzzle.
4. **Gare e sfida del giorno senza server**: stessa sequenza da un seme, con numeri interi e versione dei dati.
5. **Un errore è un errore solo se i dati lo provano.** La funzione di giudizio già scritta per sfida e linea del giorno oggi non lo rispetta (6.2): va corretta prima delle schermate.

### 0.2 Che cosa sostituisce

| Prima | Ora |
|---|---|
| SPEC_V2 2, DESIGN_V2 1 e decisioni 2-3: il giorno conta con una risposta; obiettivo 0/5/10/20 | Sezione 2. `plan.dailyGoal`, `GOAL` e il foglio «Obiettivo del giorno» spariscono |
| SPEC_V2 2 «salvare il giorno in ogni record complicherebbe» | Si salva (`day`): lo schema è ancora aperto e una serie visibile non deve cambiare con un viaggio |
| DESIGN_V2 0: tono senza «record»; decisione 6: nessun primato | Record personali ammessi in Palestra. Restano vietati i rimproveri |
| DESIGN_V2 0: nessuna voce nuova nella barra; schede di Oggi | Cinque voci: Oggi, Aperture, Puzzle, Palestra, Partite [A]; Oggi a riquadri (3) |
| SPEC_V2 4, giudizio della sfida; 3.3, giudizio della linea del giorno | Regola comune (6.2) |
| SPEC_UNICA 4.2, schema 2 | Più le aggiunte di 1.1 |

## 1. Dati dell'utente

### 1.1 Aggiunte allo schema 2 (IndexedDB 2, backup formato 2)
La versione in linea ha schema 1 e backup formato 1 [MISURATO su `origin/main`]: `migrazione2` si può ancora cambiare. I database di prova con lo schema 2 di oggi vanno cancellati.

```ts
interface Profile {                       // campi nuovi, tutti facoltativi
  prefs?: Record<string, string>;         // chiave ^[a-z][a-z0-9-]{0,29}$, valore 1-60 caratteri, massimo 40 voci
  oggi?: { id: string; on: boolean }[];   // solo per «La mia»: ordine e accensione, massimo 40 voci, id come le chiavi
}                                         // tolto: plan.dailyGoal
interface Run {                           // archivio `runs` (nuovo), chiave id, indice ts, solo aggiunte, nel backup
  id: string;                             // UUID, lo stesso di answers.run
  ts: string; day: string; deviceId: string;
  game: string;                           // 'errore' | 'tempo' | 'duello' | 'giorno' | 'valuta' | 'elo'
  cat: string;                            // con che cosa si confronta il record: "errore:0k3-7ab", "tempo:3:puzzle"
  score: number; total: number; ms: number;
  end: 'errore' | 'tempo' | 'contenuti' | 'chiusa';
  seed?: string; seq?: string;            // seme e versione della sequenza (6.1)
  ref?: string;                           // giorno: "A:2026-12-30" (edizione e data)
  marks?: string;                         // giorno: una lettera per risposta, g / v / x / n
  rival?: number;                         // duello: punti di chi ha invitato
}
```

| Archivio | Aggiunta |
|---|---|
| `reviews`, `puzzleAttempts`, `answers` | `day?: string`, giorno locale al momento della risposta. Lo scrive `storage`, come `deviceId` |
| `courseProgress` | `completedDay?: string` |
| `answers` | `kind` + `'gara'`, `'giorno'`, `'valuta'`, `'elo'`; `result` + `'vicina'`; `day` |

`item` in `answers`: gara `r:<cardId>`; giorno `<n>:p:<id>` o `<n>:v:<chiave>`; valuta `v:<chiave>`; elo `e:<id>`.

### 1.2 Preferenze e valori predefiniti
Un modulo solo, `app/preferenze.ts`, con la tabella chiave → valori ammessi → predefinito.

| Chiave | Valori | Predefinito |
|---|---|---|
| `oggi` | `pulita`, `completa`, `mia` | `pulita` |
| `colori` [A] | `registro`, `circolo`, `legno` | `registro` |
| `maestro` | `ada`, `bruno`, `tasso` | `bruno` |
| `allenamento` | `maestro-sotto`, `maestro-sopra` | `maestro-sotto` [A]: è il consiglio del designer, l'utente propendeva per l'altro |
| `momento` | `mattina`, `pausa`, `cena` | assente |

`theme` (chiaro, scuro, sistema) e `notation` restano dove sono. `boardStyle` resta leggibile ma non si usa più: se `colori` manca, `classico` diventa `legno` e gli altri `registro` [A]. Lo stile ad alto contrasto della versione 1 non è nelle immagini: chi lo usa per vederci meglio lo perderebbe. **Va tenuto** come quarta scelta (`contrasto`).

### 1.3 Voci sconosciute
- `prefs` con chiave o valore che l'app non conosce: vale il predefinito, **il dato resta com'è** e torna nel backup. Così un backup di una versione futura con lo stesso formato si importa.
- `oggi` con un id sconosciuto: non si mostra, resta nell'elenco al suo posto. Doppioni: vale il primo. Un riquadro nuovo dell'app che manca nell'elenco si aggiunge in fondo, spento.
- `answers.kind`, `runs.game`: i validatori accettano qualsiasi parola `^[a-z][a-z-]{0,19}$`; chi legge ignora quelle ignote, che non contano per la serie.
- Ogni altro campo sconosciuto si rifiuta, come oggi (`only`).

### 1.4 Migrazione e backup
- `migrazione2`: `STORE_KEYS` guadagna `runs`; nient'altro da trasformare. I record v1 restano senza `day`: si calcola con il fuso attuale, come prima.
- `migraBackup1` aggiunge `runs: []`. `BACKUP_STORES`, `STORE_VALIDATORS`, `STORE_ID`, `replaceAll`, anteprima dell'importazione e nomi in `impostazioni-backup.tsx` si aggiornano insieme.
- `day` valido solo se dista al massimo un giorno dalla data UTC di `ts`.
- Peso [STIMA]: `day` 20 byte per record, un `Run` circa 300 byte: meno di 0,5 MB l'anno.
- `localStorage`: tema e colori (per il primo disegno, letti dallo script in `index.html`; l'hash della CSP si ricalcola da solo), memo del programma del giorno (2.3). Se manca, nulla si rompe.

## 2. Oggi e la serie

### 2.1 Che cosa conta
Un giorno **vale** con almeno 5 risposte, giuste o sbagliate.

| Conta 1 | Non conta |
|---|---|
| ripasso o richiamo finale salvato in `reviews`, esclusi i passaggi | passaggi, presentazione, prova, richiamo 1 |
| puzzle (`puzzleAttempts`) | «Valuta la posizione» e «Indovina l'Elo»: si sceglie, non si ricorda |
| `answers` di linea, sfida, gara, maestri, errori e puzzle del giorno | risultato `mostrata` |

**Una lezione completata vale 5**: chi impara a muovere i pezzi non ha altro da ricordare. DA RIVEDERE.
«A memoria» nel testo delle immagini non è esatto per i puzzle: si scrive «rispondi ad almeno 5 posizioni, senza aiuto».

### 2.2 Serie con riposi (pura, dal primo giorno valido in avanti)
```
serie = 0; riposi = 0
per ogni giorno di calendario g dal primo valido fino a ieri (oggi solo se vale già):
  se g è lunedì: riposi = 0
  se g vale:                          serie += 1; stato 'vale'
  altrimenti, se serie > 0 e riposi < 2:  riposi += 1; stato 'riposo'
  altrimenti:                         serie = 0; riposi = 0; stato 'vuoto'
```
- I riposi **non fanno crescere** la serie. `totale` = giorni validi in tutto, non si azzera mai.
- Oggi, finché non vale, è «in corso»: non consuma riposi.
- La settimana va da lunedì a domenica, come nelle immagini. Conseguenza accettata: a cavallo di due settimane si possono avere 4 riposi di fila. Una finestra mobile lo eviterebbe ma non si spiega in una riga.

### 2.3 Programma di oggi (tre righe, poi finisce)
1. Ripassi in scadenza e 2. novità: da `pianoOggi`, con il tetto di minuti di SPEC_MEMORIA 10, **meno** il tempo dei puzzle (40 s l'uno [IPOTESI], poi la media personale).
3. Puzzle con punteggio: `max(3, 5 − ripassi − novità)`; 2 al posto di 3 con il tetto da 5 minuti.

Così la somma è sempre almeno 5. Una riga vuota non compare. Alla prima apertura del giorno le quantità si fissano in `localStorage` (`{ giorno, ripassi, novita, puzzle }`): altrimenti «10 posizioni» calerebbe mentre si studia. «Fatto per oggi» = tutte le righe finite; può arrivare dopo che il giorno vale già.
Dopo una pausa il tetto c'è già: nessun testo sull'arretrato.

### 2.4 Casi

| Caso | Comportamento |
|---|---|
| Nessun ripasso, nessuna novità, nessun repertorio | 5 puzzle |
| Tetto di 5 minuti, primo giorno (3 novità) | 3 risposte + 2 puzzle = 5 |
| Chi non muove i pezzi | la prima lezione di Primi passi vale il giorno |
| Utente nuovo | serie nascosta finché è 0; il primo giorno si vede «1 giorno» solo dopo che vale |
| Chi aggiorna dalla versione 1 | la storia si ricalcola con la regola nuova: i giorni con meno di 5 risposte non valgono più. La versione 1 non mostrava serie, nessuno perde un numero visto |
| Cambio di fuso | i record con `day` non si spostano. Volando verso ovest lo stesso giorno può ricevere risposte in due momenti: si sommano |
| Orologio avanti e poi corretto | i giorni dopo oggi si ignorano finché non arrivano |
| Orologio indietro | si riempie un giorno passato. Accettato: è un dato personale, non una classifica |
| Ora legale | si confrontano date, mai durate |
| «Impara» interrotto prima del richiamo finale | nessuna risposta salvata, può non bastare. Limite noto (SPEC_MEMORIA 2) |

### 2.5 Codice da cambiare

| File | Cambiamento |
|---|---|
| `core/srs/serie.ts` `eventiDiStudio` | `conta: boolean` diventa `peso: 0 \| 1 \| 5`; `day` al posto del calcolo quando c'è; esclusi `mostrata` e i `kind` senza memoria; oggi le lezioni pesano 0 e tutte le `answers` contano |
| `calcolaSerie` | regola 2.2; `StatoSerie` = `{ oggi, serie, totale, fatte, valeOggi, riposiRimasti, settimane }`, con `settimane` da lunedì (1 o 5) e stati `vale`, `riposo`, `vuoto`, `in-corso`, `futuro`. Oggi `settimana` sono gli ultimi 7 giorni |
| `obiettivoAppenaRaggiunto` | diventa `giornoAppenaValido(fatteAllInizio, stato)` |
| `core/params.ts` | `GOAL` → `SERIE = { risposte: 5, riposi: 2, lezione: 5 }`, `PROGRAMMA_OGGI = { puzzle: 3, puzzleBreve: 2, secondiPuzzle: 40 }` |
| `core/model/{types,user}.ts`, `storage/schema2.test.ts` | via `dailyGoal` |
| `core/srs/serie.test.ts` | riscritto |

La memo per blocchi di 15 minuti resta, per i record senza `day`.

### 2.6 Promemoria
Un file `.ics` con evento ripetuto, creato sul dispositivo. Che Android lo apra bene è [IPOTESI]: se la prova su un telefono fallisce, il pulsante si toglie. Senza `momento` non si chiede nulla.

## 3. Personalizzazione

### 3.1 Registro dei riquadri (`screens/oggi/registro.ts`)
```ts
interface Riquadro {
  id: string; titolo: string;
  fonti: Fonte[];                                   // 'piano' | 'serie' | 'schede' | 'puzzle' | 'partite' | 'runs'
  carica: () => Promise<{ default: ComponentType<{ dati: DatiFonti }> }>;
}
```

| id | Fonti | Pulita | Completa | Senza dati |
|---|---|---|---|---|
| `programma` | piano, serie | sì | sì | sempre pieno |
| `settimana` | serie | sì | sì | «Comincia oggi» |
| `andamento` | puzzle, schede | | sì | trattini, mai zeri inventati |
| `rivedere` | schede | | sì | «Nessuna mossa sbagliata più volte» |
| `errori` | schede | | sì | soglie di SPEC_V2 5 |
| `partita` | partite | | sì | «Importa una partita» |
| `sfida` | runs | | sì | sempre pieno |
| `giorni` (5 settimane) | serie | | solo PC | griglia vuota |
| `linea` (linea del giorno) | piano | | | «Scegli un'apertura» |
| `record` | runs | | | «Nessuna gara ancora» |

- **Si carica solo ciò che è acceso:** si uniscono le `fonti` dei riquadri attivi, ogni fonte si legge una volta sola, e il JS di ogni riquadro è un pezzo a parte. Prova: con «Pulita» i file degli altri riquadri non vengono richiesti. La precache li scarica comunque, dopo.
- Un riquadro che fallisce mostra il suo errore, gli altri restano.
- `programma` si sposta ma **non si spegne**: è l'unico ingresso al ripasso del giorno. L'immagine mostra l'interruttore: lì è fisso su SÌ. DA RIVEDERE.
- Cambiando qualcosa si passa a `mia`, partendo da ciò che si vede. Tornare a un preset non cancella `oggi`. «Ripristina» = `pulita` e `oggi` tolto.
- **Una sola lista per telefono e PC.** Due liste raddoppierebbero dati e domande per un vantaggio piccolo.
- L'avviso del backup non è un riquadro: non si può spegnere.

### 3.2 Aspetto [A]
- `data-tema` (chiaro, scuro) e `data-colori` su `<html>`; i colori sono solo variabili CSS. 3 raccolte più contrasto, per 2 temi: **8 combinazioni**, ognuna con prova automatica del contrasto (4,5:1 testo, 3:1 bordi e segni). È il costo nascosto della personalizzazione: se il tempo stringe si parte con Registro e Contrasto.
- La scacchiera ha due variabili per le case e una trama facoltativa. Il tratteggio delle immagini sta dietro frecce ed evidenziazioni: da provare a 360 px con i segni di V2-025.
- **Caratteri:** nel repository non c'è nessun file di carattere; le immagini ne usano tre. Predefinito: solo quelli di sistema (con grazie e a spaziatura fissa per titoli e numeri). Se il designer ne vuole uno vero: uno solo, ridotto ai caratteri italiani, <= 40 KB, licenza OFL in `LICENSES.md`.

### 3.3 Maestri
`ui/maestri/<id>.ts`: 4 espressioni in SVG e i saluti. Cambiano **solo** volto e saluti (circa 8 frasi a testa, in `data/manual/saluti.json`, stato `bozza` finché l'utente non le legge). Un saluto non contiene mosse, giudizi né numeri: lo controlla un test. Le spiegazioni arrivano sempre dai dati e sono identiche. Si carica solo il maestro scelto, <= 12 KB compressi [STIMA]. I disegni SVG oggi non sono nel repository, solo le immagini: li consegna il designer.

### 3.4 Composizione [A]

| | Telefono (< 600) | Tablet (600-1023) | PC (>= 1024) |
|---|---|---|---|
| Menù | in basso | di lato, stretto | di lato, stretto |
| Oggi | una colonna | una o due | fino a tre, lette dall'alto in basso colonna per colonna: ordine visivo = ordine del documento |
| Con scacchiera | in colonna | scacchiera sopra, due colonne sotto | scacchiera a sinistra, tutto il resto a destra |

La posizione del maestro vale solo dove il testo sta sopra o sotto. La scacchiera non si sposta mai quando cambia il testo.
**Buco nelle immagini:** Corso, Esplora, Statistiche e Impostazioni non hanno un posto. Proposta: Esplora dentro Aperture («Tutte le aperture»); Corso in fondo a Palestra; Statistiche dal riquadro `andamento`; Impostazioni dal pulsante Personalizza. Gli indirizzi vecchi (`#/esplora`, `#/repertorio`, `#/corso`, `#/statistiche`, `#/altro`) restano validi.

## 4. Minigiochi (modulo nuovo `src/giochi`)
Può importare `core/*`, `data`, `storage`, `puzzles`. Script unico `data:giochi`; file in `public/data/giochi/`, elencati nel manifest e quindi offline. In tutto sotto 0,3 MB [STIMA].

### 4.1 Valuta la posizione
Tre risposte: meglio il Bianco, circa pari, meglio il Nero. Valutazione della prima linea, sempre dal punto di vista del Bianco.

| Filtro, in ordine | Posizioni [MISURATO] |
|---|---|
| Con valutazione in `pos/` | 42.676 |
| Profondità < 22: escluse | −3.859 |
| Matto: escluse | −18 |
| **Ambigue**, tra 0,31 e 0,99: escluse | −15.722 |
| Oltre 6 pedoni: escluse, troppo ovvie | −58 |
| Re sotto scacco | −625 |
| Prima mossa del motore = presa, promozione o scacco (posizione non ferma) | −6.021 |
| **Utilizzabili** | **16.373** |

(I numeri sono di una cartella in cui altri stanno rigenerando i dati: lo script li ricalcola.)

- **Soglie:** pari fino a 0,30 (`WORD_SCALE_CP.balanced`), meglio da 1,00 (`slight`). L'immagine scrive «pari: tra −0,5 e +0,5»: va corretta. Così il testo coincide con le parole usate altrove.
- **Le classi sono molto sbilanciate:** 1.680 meglio il Bianco, 14.054 pari, 639 meglio il Nero. Si pubblicano **400 per classe**, prima quelle con più partite, mai due posizioni a una mossa di distanza. Le domande si pescano a classi uguali: rispondere sempre «pari» deve rendere un terzo.
- **Difficoltà:** dal conto dei pezzi (`MATERIAL_VALUES`), funzione `difficoltaValuta` in `src/core/valuta.ts`. Per Bianco e Nero: facile = il conto dice già la risposta (319 e 357); media = pezzi pari ma vantaggio (1.143 e 234); difficile = il conto dice il contrario (218 e 48). Per «pari»: facile = pezzi pari; media = un punto di differenza; difficile = due o più. Si comincia dalle facili.
- **Tre gradi per classe:** il file pubblicato ha, in ogni classe, almeno 10 voci (una partita) per ciascun grado; altrimenti il posto della domanda nella partita svelerebbe la risposta.
- **Punteggio:** esatta `giusta`; pari scambiato per vantaggio o viceversa `vicina`; colore sbagliato `sbagliata`. Partita da 10 posizioni.
- **File** `valuta.json.gz`: chiave, centipedoni, profondità, fonte, classe, difficoltà. 1.200 voci: circa 17 KB (1.500 voci = 21 KB [MISURATO]). La linea del motore e l'eventuale spiegazione si leggono da `pos/` dopo la risposta. Il pulsante con il nome dell'apertura compare solo se il record ce l'ha (circa 1 su 10).
- **Da tagliare per ora:** «Voglio dire di quanto (cursore)». Raddoppia punteggio, prove e accessibilità per pochi.

### 4.2 Indovina l'Elo
**Archivio** [MISURATO, novembre 2026]: `lichess_db_standard_rated_2026-11.pgn.zst`, 30,9 GB, CC0. Il server accetta richieste parziali (`Range`), e il file è fatto di **blocchi indipendenti da circa 4,7 MB**: si può leggere anche dal centro, cercando l'inizio di un blocco (`28 b5 2f fd`). Provato: una fetta di 42 MB presa a metà file dà 114.838 partite del 15 novembre in 1,4 s di lettura.

**Campione:** 12 fette da 10 MB a distanza uguale lungo il file, una richiesta alla volta: **120 MB** invece di 30,9 GB, con giorni diversi del mese. Ogni fetta contiene almeno un blocco intero. In `.cache/` restano solo le partite scelte.

| Filtro | Nella fetta di prova (8 blocchi) |
|---|---|
| Tutte | 114.838 |
| Rapid | 21.057 |
| Via i bot (`WhiteTitle`, `BlackTitle`) | −157 |
| Rating distanti più di 100 | −3.826 |
| Rating probabilmente provvisorio (variazione oltre 20) [IPOTESI] | −3.067 |
| Fine diversa da normale o tempo | −34 |
| Meno di 20 o più di 60 mosse | −4.344 |
| **Utilizzabili** | **9.629** |

- **Bilanciamento:** 9 fasce sulla media dei due rating (sotto 800, poi ogni 200, da 2200 in su), **40 partite l'una, 360 in tutto**. Le più scarse: sotto 600 circa 6 per blocco, da 2200 circa 7: con 12 fette bastano, di poco. Se una fascia non si riempie si legge un'altra fetta, i filtri non si allentano.
- **Via:** nomi, titoli, `Site`, `Event`, orologi, commenti, `%eval`. Restano mosse UCI, i due rating, cadenza, risultato, mese. Non è anonimato perfetto: chi ha l'archivio può ritrovare la partita cercando le mosse. Nessun link, nessun nome.
- **File** `elo.json.gz`: 136 byte a partita [MISURATO su 250], circa **50 KB**.
- **Fonte:** `lichess-games`, con mese, ETag, intervalli di byte letti, filtri, partite lette e tenute.
- **Risposta:** cursore da 400 a 2400 a passi di 50, senza valore iniziale suggerito. Entro 100 `giusta`, entro 250 `vicina` [IPOTESI]. Partita da 5.
- **Spiegazione fissa:** «Media dei due punteggi Lichess rapid. Non è Elo FIDE né Chess.com. Una partita dice poco.» Un file con `cadenza` diversa da `rapid` è rifiutato. La Regola n.1 vuole le fonti fuori dall'interfaccia: qui «Lichess» è l'**unità di misura**, senza la quale il numero inganna. Eccezione da scrivere in DECISIONS.
- **«Il momento della partita»** dell'immagine: i `%eval` dell'archivio non dichiarano la profondità, quindi non si usano. Servirebbe Stockfish su circa 25.000 posizioni, circa 2 ore [STIMA]. **Da rimandare:** il gioco funziona senza.

### 4.3 Controlli (V16 in `npm run validate`)
- **valuta:** la chiave esiste in `pos/` con gli stessi numeri e la stessa fonte; ogni filtro ricalcolato senza riusare lo script; 400 per classe; nessuna coppia a una mossa; gradi controllati con `controllaGradiValuta` (`src/core/valuta.ts`).
- **elo:** partite legali; matto e risultato coerenti; solo i campi ammessi; differenza e lunghezza entro i filtri; 40 per fascia; mese uguale a quello della fonte. Con `--profondo`: confronto con la cache.
- **giorno:** sezione 5. **gare:** 6.1.
- V2, V11, V12: fonte nuova, limiti (`valuta` 30 KB, `elo` 80 KB, `giorno-*` 200 KB), voce nei Crediti.

## 5. Sfida del giorno
**Contenuto:** 5 domande, dalla più facile alla più difficile: puzzle (800-1000), Valuta, puzzle (1200-1400), Valuta, puzzle (1600-1800). I puzzle si prendono dall'archivio **fuori** dalle raccolte `g-*`: non si incontrano altrove e non toccano il punteggio. Un tentativo, primo errore chiude il puzzle.

**Uguale per tutti:** i dati di gioco cambiano a ogni versione, quindi un seme su `pos/` darebbe sfide diverse. Si usano **edizioni che non cambiano mai**:
```
public/data/giochi/giorno-a.json.gz = { edizione: 'A', dal: '2027-…', giorni: [ [5 domande complete] × 365 ] }
edizione = quella con `dal` più recente non dopo il giorno; n = giorno − dal; domande = giorni[ordine(n)]
ordine   = permutazione degli indici dal seme "A:<giro>", giro = floor(n / 365)
```
- Ogni domanda è completa (posizione, soluzione o valutazione con profondità, fonte): non dipende da altri file. Circa 110 KB per 365 giorni [STIMA].
- Un'edizione pubblicata è **congelata**: la sua impronta SHA-256 sta in `data/riferimento/edizioni.json` e V16 la confronta. Una correzione è un'edizione nuova, con `dal` almeno 30 giorni dopo la pubblicazione. Finita, ricomincia in un altro ordine.
- Chi ha un'app vecchia continua con l'edizione vecchia: per questo la lettera sta nel testo condiviso, e due lettere diverse vogliono dire sfide diverse. Prima di `dal` la sfida non compare.

**Giorno:** quello locale, preso quando si comincia; la mezzanotte non interrompe. In fusi diversi la stessa data dà la stessa sfida. Una sola volta al giorno (`runs.ref`); si può rivedere, non rifare. Interrotta: riprende dalla prima domanda senza `answers`.

**Testo:** senza mosse, senza nome.
```
Scacchi Aperture · sfida del 30 dicembre (A)
✓ ✓ ✓ ≈ ✗   3 su 5
<indirizzo dell'app>#/giorno
```
`navigator.share` se c'è, altrimenti copia, altrimenti testo selezionabile. Mai «meglio del X% dei giocatori».

## 6. Gare sulle aperture (dentro `src/sfida`)

### 6.1 Sequenza (`sequenza.ts`, pura)
Ingressi: codici delle aperture, seme. Uscita: un iteratore di `CartaRepertorio` con il numero di linea.
```
n = domande fatte; G = min(5, 1 + floor(n / 10))
apertura: a turno tra quelle scelte, rimescolate a ogni giro
si scende dalla radice: posizione mia già chiesta -> gioca l'app; non chiesta e giro <= G -> domanda
mossa dell'avversario: tra i rami con ancora domande fino a G, peso intero max(1, round(freqTutti × 1.000.000))
se sotto G non resta nulla si usa il giro più basso rimasto; linea finita -> un'altra
```
- **Difficoltà:** i giri (SPEC_UNICA) sono già l'ordine da frequente a raro. Finite le risposte comuni restano quelle rare.
- **Solo interi:** estrazione con `Math.imul`, mai `Math.pow` o confronti tra decimali, così due telefoni danno la stessa sequenza. Il generatore di `mazzo.ts` si sposta in `core/caso.ts`.
- **Prototipo** [MISURATO]: Italiana 341 domande in 125 linee; tre aperture 627; tutte 2.303. Si genera in 4-54 ms sul computer (378 ms con tutte): si produce poco alla volta.
- **«All'infinito» non esiste:** le domande finiscono. Arrivati in fondo: «Hai finito tutte le posizioni», non si ricomincia.
- **Rischio noia** [MISURATO]: con una sola apertura, 17 delle prime 20 domande sono le stesse a ogni gara. Per questo le **prime due mie mosse le gioca l'app**, e si consigliano 3 aperture. Il passo di 10 è [IPOTESI], da provare.
- **Versione della sequenza `seq`:** 6 cifre esadecimali dell'impronta di alberi pubblicati, parametri e versione dell'algoritmo; scritta in `rep/index.json.gz` da `data:bundle`, ricalcolata da V16. Non è `dataVersion`, che cambia anche per un puzzle.
- **Attenzione:** nella cartella di lavoro di oggi `freqTutti` manca in tutte le 5.282 risposte degli alberi, mentre c'è nel commit [MISURATO]. Sembra una rigenerazione a metà (`data:pesi` non ancora rieseguito). V16 pretende il campo.
- Si usa l'albero pubblicato, non quello con le mosse cambiate dall'utente: la gara è uguale per tutti e una buona mossa diversa vale comunque.

### 6.2 Che cos'è un errore (`core/srs/giudizio.ts`, `giudicaConDati`)
`B` = linea migliore, `Z` = ultima linea calcolata, `U` = la mia mossa; dal mio punto di vista, profondità >= 18.

| Caso, in ordine | Risultato |
|---|---|
| Mossa del repertorio | `giusta` |
| `U` tra le linee, perde al massimo la soglia | `equivalente`: **vale un punto** |
| `U` tra le linee, perde di più | `sbagliata` |
| `U` non calcolata e `B − Z` oltre la soglia | `sbagliata`: vale al massimo `Z` |
| Posizione dopo `U` in `pos/` o `conf/`: perdita entro la soglia / da 100 in su | `equivalente` / `sbagliata` |
| …perdita in mezzo (due analisi diverse, differenza non sicura) o nessun dato | `senza-analisi` |

**Soglia nelle gare: 50 centipedoni, uguale per tutti** (`SOUND_LOSS_CP`). Nella linea del giorno e nella sfida personale resta la tolleranza dell'utente.

**Difetto da correggere** [MISURATO]: oggi `giudicaMossa` chiama `sbagliata` ogni mossa fuori dalle linee, anche quando l'ultima linea è ancora buona. Succede in 1.153 delle 2.303 mie posizioni e riguarda il **13,7%** delle mosse che i giocatori veri fanno lì: errori affermati senza prova, contro la Regola n.1.

**Copertura con la regola nuova**, pesata sulle partite vere [MISURATO]: 90,6% buone, 4,7% errori provati, 4,6% senza giudizio.
- `senza-analisi`: «Analisi non disponibile», la linea si chiude, **nessun punto e nessuna penalità**, si passa alla linea dopo.
- **Scappatoia:** per 42.154 mosse legali su 77.548, quasi tutte assurde, non c'è un dato. Chi non sa può giocarne una per saltare la domanda. Rimedio: alla terza `senza-analisi` la gara si chiude senza chiamarla errore. Più avanti, un passaggio a 10 linee sulle 1.631 posizioni aperte (circa 2,4 ore [STIMA]).
- Dopo una mossa `equivalente` l'app rimette quella del repertorio e la linea continua: la sequenza resta uguale per tutti.

### 6.3 Le quattro gare

| Gara | Regole |
|---|---|
| **Fino all'errore** | Finisce al primo errore, alla terza `senza-analisi` o a domande finite. Punti = `giusta` + `equivalente`. Alla fine la spiegazione dell'errore (`confutazione`, già scritta) e «Ripassa», che apre l'allenamento normale |
| **A tempo** | 1, 3 o 5 minuti, più «Senza limite». È la sfida di SPEC_V2, una sola schermata: «Aperture» (sequenza con seme), «Le mie posizioni» (mazzo di oggi), «Puzzle». «Misto» si toglie: tre scelte bastano |
| **Duello con un link** | Una delle due sopra, con seme e punti nel link. Vale il primo tentativo |
| **Botta e risposta** | Due persone, stesso schermo, una posizione a testa. Chi sbaglia perde, ma se sbaglia il primo il secondo risponde ancora alla sua: entrambi hanno le stesse domande; se sbagliano tutti e due si continua. Non si salva nulla e non conta per la serie |

`creaSfida` cambia poco: `carte` diventa un `Iterable`, si aggiungono `regola: 'tempo' | 'errore'`, `kind`, salto di linea e un `Run` alla fine. **Mai scritture in `cards`, `reviews`, `puzzleAttempts`.** Uscendo prima, i punti fatti valgono per il record: non dà nessun vantaggio.
Senza aperture scelte si propongono le tre «Per cominciare».

### 6.4 Il link
`#/duello/1.<seq>.<minuti>.<aperture>.<seme>.<punti>.<controllo>`, per esempio `1.9f3a1c.0.0k3-7ab.x8w2kq4m.12.5b1e`.
- Aperture: 3 caratteri dall'impronta dell'id, unici sulle 21 di oggi [MISURATO], controllati da V16. `minuti` 0 = fino all'errore. Lunghezza massima 200.
- Il `#` non arriva mai al server. Nel link **non** ci sono nome, data, dispositivo, serie o progressi. L'indirizzo dell'app contiene il nome del profilo GitHub del proprietario, già pubblico.
- Si legge con una sola espressione regolare; punti tra 0 e 2.303; niente finisce nella pagina come HTML; la gara non parte da sola.

| Link | Che cosa succede |
|---|---|
| Rovinato o tagliato (il controllo non torna) | «Il link è incompleto. Fattelo rimandare.» |
| Formato nuovo o apertura sconosciuta | «Questo invito viene da un'app più recente. Aggiorna.» |
| `seq` diverso | «Le vostre app hanno dati diversi.» Si può giocare, **senza confronto** |
| Già giocato | si vede il risultato; rigiocare è permesso ma non cambia il confronto |
| Alterato apposta | **non si può scoprire**: il codice è pubblico. Il controllo serve contro i tagli, non contro i bari. L'app dice «Ha segnato 12», non lo certifica |

Alla fine: «Tu 14, chi ti ha invitato 12» e un link con lo stesso seme e i miei punti. «1 invito in attesa» dell'immagine **si toglie**: senza server nessuno sa di un invito non aperto. Su Android il link può aprirsi nel browser e non nell'app installata [IPOTESI: stessi dati, perché il browser è lo stesso; su iPhone no].

## 7. Primi passi
- **Blocco:** tutte le 31 lezioni del corso sono ancora `bozza` [MISURATO]; `corso.json.gz` non esiste. In produzione il corso è **vuoto**. Primi passi non deve aspettarlo.
- **Percorso:** domanda al primo avvio, «Sai già muovere i pezzi?». Se no, 6 tappe: torre e alfiere; cavallo; donna e re; pedone; scacco; matto. Si esce quando si vuole con «So già muovere i pezzi».
- **Ogni tappa:** una frase o due, un esempio guidato, 3 esercizi. Alla fine: la prima apertura. Le lezioni Basi (stallo, arrocco, presa al varco, promozione) restano l'approfondimento nel corso.
- **Esercizi dalle regole** (`course/generatore.ts`, chess.js, con seme): «porta il pezzo sulla casa segnata» in una o due mosse; «cattura»; «tocca tutte le case dove può andare»; «dai scacco». Risposte = **tutte** le mosse legali che soddisfano la richiesta. Vincoli: due re, chi non muove non è sotto scacco, nessun pedone in prima o ottava, almeno una soluzione. I matti non si generano: si usano i puzzle `mateIn1` che ci sono. Mai «buona» o «migliore»: sono regole, non giudizi. Prova su 10.000 semi.
- **Testi da scrivere** (coach-writer), in `data/manual/primi-passi.json`, `bozza` finché l'utente non approva: 6 titoli, 6 spiegazioni di massimo 160 caratteri, 6 consegne, 4 frasi per gli esercizi, chiusura. Circa una pagina: molto più rapida da approvare del corso.
- **Salvataggio:** `courseProgress` con `lessonId` `primi-1` … `primi-6`. Ogni tappa completata vale il giorno.
- Limite: chi finisce sa muovere i pezzi, non sa giocare. L'allenamento delle aperture sarà difficile: dopo Primi passi l'app propone prima qualche puzzle di matto in 1, poi l'apertura.

## 8. Fase 3: classifica e duello in diretta

**Già pronto con questa specifica:** `runs` ha seme, `seq` e categoria; `answers` ha tutte le mosse e i tempi con lo stesso `run`. Un server può **rigiocare** la gara e ricalcolare i punti. Sequenza e giudizio sono funzioni pure in `core` e `sfida`, senza DOM: girano anche sul server. Nel duello in diretta basta mandare il seme a entrambi.

**Non si prepara ora:** soprannome, account, consenso, coda di invio, indirizzi nella CSP, librerie di rete, testi «presto disponibile». Nessuna voce spenta nell'interfaccia.

**Da decidere allora, con l'utente:** servizio e costi, privacy e minori (serve un parere), cancellazione dei dati, chi se ne occupa. VISION 5 esclude account e gioco online solo dalla prima versione.
- La classifica più sensata è quella della sola sfida del giorno, facoltativa, con soprannomi scelti da due liste. A prova di bari non sarà mai: soluzioni e motore sono nell'app.
- Il duello in diretta chiede connessioni aperte tra due persone presenti insieme: con pochi utenti sarà quasi sempre vuoto. Il duello con il link dà gran parte del divertimento senza questo problema. **Consiglio: prima vedere se i link vengono usati.**

## 9. Budget e verifiche
- **Primo caricamento:** 46,3 KB su 150 [MISURATO, build del 29 dicembre]. Obiettivo con guscio nuovo, Oggi pulita e un maestro: <= 90 KB, **caratteri compresi** (oggi `build-size.mjs` non li conta: si aggiungono).
- Ogni schermata <= 50 KB, ogni riquadro <= 8 KB. Oggi pulita pronta entro 1 s con CPU rallentata 4 volte e un anno di dati finti (circa 40.000 risposte).
- **Dati:** 21,1 MB su 32 [MISURATO], più 0,3. I vecchi `rep/1…5.json.gz` (1,4 MB) sono ancora pubblicati: si tolgono.
- Lighthouse mobile >= 90 su Oggi pulita, Oggi completa e Palestra. Offline: ogni schermata si apre in modalità aereo. **CSP identica**, zero violazioni; `.ics` e condivisione compresi.

## 10. Critica: che cosa è troppo
La Palestra arriverebbe a nove attività: per chi comincia è un muro. Ordine consigliato, anche per pubblicare in due volte (lo schema è già completo, quindi la seconda non cambia i dati):
1. **Prima pubblicazione:** Oggi, Aperture, Allenamento, Puzzle, Partite e Analisi, Personalizza, sfida del giorno, Fino all'errore, A tempo, Valuta la posizione, Primi passi.
2. **Seconda:** Duello con un link, Botta e risposta, Indovina l'Elo, Indovina la mossa, Linea del giorno, mappa degli errori completa, calendario.

**Tagliati:** cursore in Valuta, momento della partita nell'Elo, inviti in attesa, «Misto», obiettivo a scelta. **Primi candidati se il tempo manca:** Botta e risposta, colori Circolo e Legno, `.ics`.

| Rischio | Rimedio |
|---|---|
| Le immagini cambiano dopo l'approvazione | i compiti [A] partono solo dopo; logica, dati e test no |
| La serie spinge a fare 5 puzzle facili e basta | il programma mette prima i ripassi; guardare dopo un mese quanti giorni valgono solo per i puzzle |
| 8 combinazioni di colori | prova automatica del contrasto, partenza con due |
| Dati in rigenerazione mentre si costruisce | H08-H10 partono solo a dati fermi, dopo V2-020 |
| Molte schermate nuove insieme | una alla volta, con l'app sempre funzionante sul ramo |

## 11. Compiti
Massimo mezza giornata l'uno. Vale la definizione di «finito» di `CLAUDE.md`; qui solo i criteri propri. H01 aggiunge **tutti** i parametri nuovi in `core/params.ts`, così gli altri non lo toccano insieme.

### Senza aspettare le immagini

| # | Compito | Chi | File | Dipende da | Criteri |
|---|---|---|---|---|---|
| H01 | Schema 2 completo, parametri | trainer-dev | `core/model/{types,user,migra}.ts`, `core/params.ts`, `storage/{migrations,db,backup}.ts`, `impostazioni-backup.tsx` | — | backup v1 vero importato senza perdite; valori ignoti conservati dopo esporta e importa; `day` scritto da `storage`; `dailyGoal` rifiutato |
| H02 | Serie e programma di oggi | trainer-dev | `core/srs/{serie,programma-oggi}.ts` | H01 | ogni riga di 2.4; terza assenza nella settimana; cambio di anno; confronto con un calcolo ingenuo su date casuali; 40.000 eventi <= 100 ms |
| H03 | `giudicaConDati`, correzione di sfida e linea del giorno | trainer-dev | `core/srs/giudizio.ts`, `sfida/sfida.ts` | — | una prova per riga di 6.2, Bianco e Nero, matti; nessuna `sbagliata` con `B − Z` entro la soglia e nessun altro dato |
| H04 | Preferenze, registro dei riquadri, fonti | frontend-dev | `app/preferenze.ts`, `screens/oggi/{registro,fonti}.ts` | H01, H02 | con «Pulita» si leggono solo `piano` e `serie`; id ignoti; doppioni |
| H05 | Sequenza e `seq` | puzzle-dev | `core/caso.ts`, `sfida/sequenza.ts`, `scripts/lib/bundle.ts` | H01, `freqTutti` nei dati | stesso seme, stessa sequenza (campione salvato, provato in due motori di browser); nessuna domanda doppia; giri in ordine |
| H06 | Gare: fino all'errore, a tempo, botta e risposta | puzzle-dev | `sfida/{sfida,gara,turni}.ts` | H03, H05 | `cards`, `reviews`, `puzzleAttempts` identici prima e dopo; terza `senza-analisi`; `Run` salvato una volta |
| H07 | Link del duello | puzzle-dev | `sfida/link.ts` | H05 | ogni riga della tabella 6.4; 1.000 testi casuali senza eccezioni |
| H08 | Dati di Valuta | data-engineer | `scripts/data-giochi.ts`, `scripts/lib/giochi.ts` | dati fermi | 400 per classe; numeri scritti in `reports/data` |
| H09 | Edizione A della sfida del giorno | data-engineer | gli stessi, `data/riferimento/edizioni.json` | H08 | 365 giorni senza ripetizioni; nessun puzzle nelle raccolte `g-*` |
| H10 | Dati di Indovina l'Elo | data-engineer | `scripts/data-elo.ts`, `scripts/lib/{elo,zstd}.ts` | — | <= 200 MB scaricati, ripartibile; 40 per fascia; nessun nome nel file |
| H11 | V16, V2, V11, V12 | chess-validator | `scripts/lib/validate/*`, `crediti.json`, `LICENSES.md` | H05, H08-H10 | file rotti a mano scartati uno per uno; `validate` 100% |
| H12 | Logica di Valuta, Elo e giorno | puzzle-dev | `src/giochi/*`, `architettura.test.ts`, `puzzles/storia.ts` | H01, H08, H09 | giorno ripreso a metà; cambio di edizione; classi uguali; testo da condividere senza mosse |
| H13 | Generatore di esercizi | puzzle-dev | `course/generatore.ts` | — | 10.000 semi, risposte confrontate con un calcolo separato |
| H14 | Testi di Primi passi e saluti dei maestri | coach-writer | `data/manual/{primi-passi,saluti}.json` | — | **approvati dall'utente**; saluti senza mosse né numeri |
| H15 | Togliere `rep/1…5` e i loro lettori rimasti | data-engineer | `data-bundle.ts`, `file-tipi.ts` | dati fermi | nessun lettore; `validate` 100% |

### Dopo l'approvazione delle immagini [A]

| # | Compito | Chi | File | Dipende da | Criteri |
|---|---|---|---|---|---|
| H20 | Colori, tema, caratteri | ux-designer, poi frontend-dev | `DESIGN_V2.md`, `app/{stili.css,tema.ts}`, `index.html` | H04 | contrasto automatico su ogni combinazione; nessun lampo al primo disegno |
| H21 | Componenti comuni e maestro | frontend-dev | `ui/*`, `ui/maestri/*`, galleria | H20, SVG del designer | 4 espressioni; un solo maestro caricato; testo al 200% |
| H22 | Guscio: cinque voci, menù laterale, rotte | frontend-dev | `router.ts`, `navigazione.ts`, `Navigazione.tsx` | H21 | indirizzi vecchi validi; ogni pagina di oggi raggiungibile |
| H23 | Oggi: programma, settimana, regole, fine | frontend-dev | `Oggi.tsx`, `screens/oggi/*` | H02, H22 | primario visibile a 360x800; i tre stati |
| H24 | Oggi: gli altri riquadri | frontend-dev | `screens/oggi/*` | H23 | stato vuoto di ognuno; un guasto non ferma gli altri |
| H25 | Personalizza: riquadri, aspetto, maestro | frontend-dev | `Personalizza.tsx` | H21, H24 | solo tastiera; ricarica; backup su un altro dispositivo |
| H26 | Aperture: le mie, proposte, tutte | frontend-dev | `Repertorio.tsx`, `AggiungiRepertorio.tsx`, `Esplora.tsx` | H22 | DESIGN 3.3-3.5 e SPEC_UNICA 2 |
| H27 | Scheda dell'apertura, linee, posizione | frontend-dev | `Albero.tsx`, `Posizione.tsx` | H26 | «Impara questa linea», «Gioca l'apertura» |
| H28 | Allenamento, maestro sopra o sotto | frontend-dev | `Allenamento.tsx` | H21 | la scacchiera non si sposta con il testo più lungo; fasi di SPEC_MEMORIA 7 |
| H29 | «Da dove parti», «La so già» | frontend-dev | `DaDoveParti.tsx`, `Allenamento.tsx` | H28 | si salta e si rifà; «Continua la prova» |
| H30 | Puzzle con punteggio | frontend-dev | `Puzzle.tsx` | H21 | SPEC_PUZZLE_V2 4; tema nascosto prima della soluzione |
| H31 | Palestra e sfida del giorno | frontend-dev | `Palestra.tsx`, `Giorno.tsx` | H12, H22 | ripresa; condivisione con e senza `navigator.share` |
| H32 | Fino all'errore e A tempo | frontend-dev | `Gara.tsx` | H06, H31 | nessun aiuto durante; app nascosta = pausa |
| H33 | Valuta la posizione | frontend-dev | `Valuta.tsx` | H12, H31 | soglie scritte giuste; solo tastiera |
| H34 | Partite: elenco e importazione | frontend-dev | `Partite.tsx` | H22, A0 | ogni messaggio di SPEC_ANALISI 1.4 |
| H35 | Analisi | frontend-dev | `Analisi.tsx` | H34 | provvisorio e certo distinti; ripresa |
| H36 | I tuoi errori | frontend-dev | `ErroriMiei.tsx` | H35 | massimo 5 al giorno; `cards` invariato |
| H37 | Pulsante «Disegna» | board-dev, poi frontend-dev | `ui/Scacchiera.tsx`, `Analisi.tsx`, `Posizione.tsx` | H27, H35 | solo col tocco, solo in quelle due; acceso non muove pezzi; stato annunciato |
| H38 | Primi passi e primo avvio | frontend-dev | `PrimiPassi.tsx`, `PrimoAvvio.tsx` | H13, H14, H21 | si salta in un tocco; una tappa vale il giorno |
| H39 | PC e tablet: Oggi, Aperture, Palestra, Personalizza | frontend-dev | CSS delle schermate | H25, H27, H31 | 820x1180, 1366x768, 1920x1080; ordine di lettura = ordine visivo |
| H40 | PC e tablet: schermate con scacchiera, tastiera, pannello «?» | frontend-dev | CSS, `ui/Scorciatoie.tsx` | H28, H30, H32, H33, H35 | nessuno scorrimento a 1366x768 in Analisi; tasti di `scorciatoie.png` |
| H41 | Duello e Botta e risposta | frontend-dev | `Duello.tsx`, `Botta.tsx` | H07, H32 | due browser diversi, stessa sequenza |
| H42 | Indovina l'Elo | frontend-dev | `Elo.tsx` | H10, H12, H31 | spiegazione sempre visibile con la risposta |
| H43 | Linea del giorno e mappa degli errori | frontend-dev | `LineaGiorno.tsx`, `Errori.tsx` | H03, H31 | DESIGN_V2 2 e 4 |
| H44 | Indovina la mossa e Crediti | frontend-dev | `Maestri.tsx`, `Crediti.tsx` | H31 | SPEC_V2 6.8 |
| H45 | Calendario `.ics` | frontend-dev | `app/calendario.ts` | H23 | prova su un Android vero, altrimenti si toglie |
| H46 | Lighthouse, budget, offline | release-engineer | `build-size.mjs`, `lighthouse.mjs` | H23-H40 | sezione 9 |
| H47 | Collaudo | qa-tester | — | tutti | telefono, tablet, PC; aggiornamento dalla versione 1 vera |

**In parallelo (massimo 3 insieme):**
1. H01, H10, H13 (H14 quando si libera un posto).
2. H02, H05, H08. H03 e H06 toccano lo stesso `sfida.ts`: in fila, H03 prima.
3. H04, H06, H09; poi H07, H12, H11.
4. Dopo l'approvazione: H20 → H21 → H22 in fila. Poi tre strade su file diversi: H23-H25; H26-H27; H28-H30. Poi H31-H33, H34-H36, H38. Infine H39, H40, H37.

**Mai insieme:** due compiti su `core/model` o `params.ts`; H08, H09, H10, H11, H15 quando scrivono manifest e `validate`; H22 con qualunque schermata nuova (stesso `router.ts`: H22 crea subito tutte le rotte).
Coprono V2-005, 008, 009 (schermate), 010-014, 023, 026 e la parte schermate di V2-006 e V2-025.

## 12. Decisioni DA RIVEDERE
1. Puzzle e lezioni valgono per la serie; Valuta ed Elo no.
2. Settimana da lunedì, due riposi, i riposi non aumentano la serie.
3. Il riquadro del programma non si spegne; una sola lista per telefono e PC.
4. Soglia delle gare 50 centipedoni; alla terza risposta senza analisi la gara si chiude.
5. Le gare finiscono quando finiscono le posizioni; le prime due mie mosse le gioca l'app.
6. Sfida del giorno a edizioni congelate: 3 puzzle e 2 posizioni da valutare.
7. «Lichess» nominato in Indovina l'Elo come unità di misura.
8. Primi passi separato dal corso, con testi propri.
9. Preferenze in una borsa aperta di testi, non in campi rigidi.

## 13. Domande per l'utente
1. **I testi del corso sono ancora tutti da approvare, quindi oggi il corso è vuoto. Ti va di leggere prima solo la pagina di Primi passi?** Proposta: sì, il resto del corso una parte alla volta.
2. **Pubblichiamo in due volte?** Proposta: sì, con la divisione della sezione 10. Provi prima il cuore dell'app; duelli, Elo e il resto arrivano dopo.
3. **Per la serie contano anche i puzzle?** Proposta: sì, altrimenti nei giorni con pochi ripassi sarebbe impossibile tenerla.
