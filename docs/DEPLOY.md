# Pubblicazione su GitHub Pages (per te)

Questa guida spiega come l'app arriva online, come capire se è andata bene, come tornare indietro e come installarla sul telefono Android. Non serve sapere programmare.

## 1. Da fare una volta sola: attivare Pages

1. Apri il repository su GitHub nel browser.
2. Clicca **Settings** (impostazioni del repository), poi **Pages** nel menu a sinistra.
3. Alla voce **Build and deployment**, in **Source**, scegli **GitHub Actions**.
4. Non serve altro: non scegliere un ramo (*Deploy from a branch*).

Nota: il 23 dicembre 2026 il repository risulta **pubblico**, quindi non serve cambiare nulla. Se un giorno lo rendi privato, la pubblicazione potrebbe non funzionare con il piano gratuito: in quel caso guarda che cosa dice la pagina **Pages** delle impostazioni.

## 2. Come si pubblica

Il file del flusso è `.github/workflows/pubblica.yml`. Funziona così:

- Ogni volta che il team lavora su un ramo di lavoro (o apre una pull request), GitHub fa i **controlli**: tipi, test, build, validazione dei contenuti e test sul browser. **Non pubblica nulla.**
- Quando **tu unisci la pull request in `main`**, i controlli girano di nuovo e, se sono tutti verdi, l'app viene costruita da zero e pubblicata. Solo il ramo `main` pubblica.
- Il team non unisce mai la pull request: la unisci tu.

## 3. Come vedere se è andata bene

1. Apri il repository su GitHub e clicca la scheda **Actions**.
2. Trovi l'elenco delle esecuzioni, con il nome **Controlli e pubblicazione**. Un segno **verde** vuol dire che è andata bene; una **croce rossa** vuol dire che qualcosa non va: clicca l'esecuzione per vedere quale passo è fallito.
3. Dopo un'esecuzione verde su `main`, il job **Pubblica su GitHub Pages** è verde e la pagina **Settings → Pages** mostra l'indirizzo del sito, nella forma `https://<tuo-nome-utente>.github.io/scacchi-aperture/` (il nome utente è quello che compare nell'indirizzo del tuo profilo GitHub).
4. Apri l'indirizzo: deve comparire la schermata di benvenuto dell'app.

Se il job di pubblicazione fallisce con un messaggio su Pages non attivo, torna al punto 1.

## 4. Come tornare indietro

Non cancellare mai la storia del repository e non fare «force push»: si perde il lavoro degli altri. Ci sono due modi sicuri:

- **Annullare una modifica.** Su GitHub apri il commit da annullare (scheda **Commits**) e usa **Revert**: crea una modifica nuova che annulla la precedente. Unisci quella modifica come una normale pull request. Dopo l'unione, il sito si ripubblica con la versione precedente.
- **Ripubblicare una versione vecchia.** Nella scheda **Actions** apri un'esecuzione verde di `main` fatta prima e scegli **Re-run all jobs**. GitHub la rifà sullo stesso commit, quindi pubblica quella versione.

Per fermare il sito, in **Settings → Pages** si può cambiare la sorgente; chiedi al team prima di farlo.

## 5. Installare l'app su Android

1. Apri l'indirizzo del sito con **Chrome** sul telefono.
2. Aspetta che la schermata di benvenuto sia pronta.
3. Apri il menu di Chrome (i tre puntini in alto a destra) e scegli **Installa app** oppure **Aggiungi a schermata Home**. Se compare un invito dell'app stessa, puoi usare quello.
4. Confermare. L'icona «Aperture» compare nella schermata Home e l'app si apre a schermo intero.

Dopo la prima visita l'app funziona anche senza rete. Quando esce una versione nuova, compare il messaggio **«Nuova versione pronta»**: tocca **Aggiorna** per usarla. Se scegli **Più tardi**, la versione vecchia resta in uso fino alla prossima volta.

## 6. Che cosa controllano i passi automatici

| Passo | Cosa vuol dire se fallisce |
|---|---|
| Controllo dei tipi | Il codice ha errori di programmazione |
| Test automatici | Una funzione non fa più quello che deve |
| Build di produzione | L'app non si costruisce o supera i limiti di peso |
| Validazione dei contenuti | Un'apertura, una mossa o una spiegazione non è verificata |
| Test sul browser | L'app non funziona su telefono, tablet o PC |
| Pubblicazione | Pages non è attivo o la build non è valida (vedi punto 1) |

## 7. Versioni fissate

Le azioni di GitHub (`actions/checkout`, `actions/setup-node`, `actions/upload-artifact`, `actions/upload-pages-artifact`, `actions/deploy-pages`) sono fissate a una versione precisa nel file del flusso. Quando il team le aggiorna, lo fa in una pull request separata, come ogni altra modifica.
