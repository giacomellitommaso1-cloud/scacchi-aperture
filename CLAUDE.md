# Scacchi Aperture — regole del progetto

App web (PWA) in italiano per imparare le aperture degli scacchi, con spiegazioni di ogni mossa e puzzle. Funziona su telefono (Android per primo) e su PC. La descrizione completa è in `docs/VISION.md`: è scritta dall'utente e **il team non la modifica**.

L'utente è il proprietario del prodotto. Rating circa 1000, principiante in programmazione: quando gli scrivi, usa un linguaggio semplice.

## REGOLA N.1 — Mai contenuti improvvisati
Nessun agente inventa contenuti scacchistici. Ogni mossa, linea, valutazione, statistica, nome di apertura, puzzle e spiegazione deve derivare da dati verificabili:
- aperture e nomi: archivio `lichess-org/chess-openings` (CC0);
- mosse giocate e frequenze per fascia di rating: Opening Explorer di Lichess;
- valutazioni e linee migliori: Stockfish (archivio di valutazioni di Lichess, cloud eval di Lichess o Stockfish eseguito dal team), sempre con la profondità registrata;
- puzzle: archivio puzzle di Lichess (pubblico dominio).

Ogni contenuto viene salvato con i suoi **metadati di fonte** (quale archivio o API, quando, profondità del motore). Una spiegazione può affermare solo ciò che risulta dai dati collegati: ogni mossa citata nel testo deve essere legale nella posizione, e ogni giudizio ("vince un pedone", "minaccia matto") deve essere confermato dalla linea del motore.
- Se i dati mancano, l'app mostra "analisi non disponibile". Non si riempie il vuoto.
- Le fonti **non** compaiono nell'interfaccia: restano nei dati e nei riepiloghi per l'utente (`docs/REPORT.md`). Nell'app c'è solo una pagina "Crediti e licenze" nelle impostazioni.
- Vale anche per la ricerca: ogni informazione del researcher ha il suo link; ciò che non è verificato è segnato come ipotesi.

## Domande all'utente
- **All'avvio:** dopo aver letto `docs/VISION.md`, il director fa **tutte** le domande necessarie in un unico messaggio, ciascuna con una proposta di default.
- **Durante lo sviluppo:** si chiede solo per decisioni importanti, cioè che cambiano il prodotto, che non si possono annullare o che bloccano il lavoro. Per tutto il resto il team sceglie l'opzione più semplice e reversibile e la annota in `docs/DECISIONS.md` con il segno **DA RIVEDERE**.

## Lo stato vive nei file, non nella conversazione
La sessione può durare giorni ed essere compattata o interrotta. Dopo ogni pausa si riparte rileggendo questi file:
- `docs/SPEC.md`: specifica tecnica (la scrive l'architect).
- `docs/BACKLOG.md`: compiti con criteri di accettazione e stato `[ ]` / `[~]` / `[x]`.
- `docs/DECISIONS.md`: decisioni prese dal team, con motivo.
- `docs/RESEARCH.md`: ricerca con fonti.
- `docs/REPORT.md`: riepiloghi per l'utente, con le fonti dei dati usati.

## Definizione di "finito" per ogni compito
1. Il codice è scritto e i criteri di accettazione del compito sono soddisfatti.
2. I test automatici esistono e passano (`npm run test`, e `npm run test:e2e` se il compito tocca l'interfaccia).
3. Se il compito tocca contenuti scacchistici, `npm run validate` passa al 100%.
4. Il `code-reviewer` approva. Se il compito tocca l'interfaccia, anche il `qa-tester` approva su telefono, tablet e PC.
5. Il compito viene segnato `[x]` nel BACKLOG e committato.

Script npm obbligatori (li definisce l'architect con questi nomi esatti): `build`, `test`, `test:e2e`, `validate`, `lighthouse`.

## Come lavora il team
- Il director coordina e non scrive codice. Al massimo **3 subagenti attivi insieme** (il piano dell'utente è Pro, con limiti di utilizzo).
- A ogni subagente si passa solo il contesto che gli serve: compito, file, criteri di accettazione.
- Chi scrive un pezzo non lo approva da solo: revisione e collaudo sono di agenti diversi.
- Prima i compiti che sbloccano gli altri (dati, scacchiera, motore di allenamento), poi le schermate.

## Git
- Un commit per ogni compito completato, con un messaggio chiaro in italiano. Push frequente sul ramo di lavoro.
- Mai force push, mai riscrivere la storia, mai unire la pull request: la unisce l'utente.

## Dati, rete e licenze
- Domini esterni consentiti: `lichess.org`, `explorer.lichess.ovh`, `database.lichess.org`, più GitHub e npm.
- API di Lichess: una richiesta alla volta. Su risposta 429 attendi almeno un minuto. Salva in cache ciò che hai già scaricato.
- I dati vengono preparati **durante lo sviluppo** e inclusi nell'app: l'app finita non dipende da API esterne per funzionare e lavora offline.
- Usa solo librerie con licenza compatibile e registrale in `docs/LICENSES.md`. Licenza del progetto: GPL-3.0, compatibile con Stockfish.
- Nessun segreto, password o chiave nel repository. Nessun dato personale.

## Interfaccia
- Tutto in italiano. Nomi delle aperture nella forma più conosciuta (es. "Caro-Kann", "Siciliana Najdorf"), con il nome originale inglese accanto quando è diverso.
- Pensata prima per il telefono (Android, schermo di circa 360-412 px), poi per tablet e PC.
