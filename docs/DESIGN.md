# DESIGN — Scacchi Aperture (prima versione, revisione 2)

Documento dell'ux-designer. Descrive come appare e come si usa l'app. Non contiene contenuti scacchistici: ogni testo tra parentesi quadre, per esempio «[spiegazione base dai dati]», è un **segnaposto** che a runtime viene riempito solo da dati verificati (REGOLA N.1). I nomi di aperture e le mosse negli esempi sono solo etichette di forma (es. «♘f3») e non hanno valore scacchistico.

Nome: **«Scacchi Aperture»**. Colore principale: **verde bosco**. Scacchiera predefinita: verde chiaro e verde. L'utente ha lasciato al team piena autonomia sul design della prima versione: lo guarderà e deciderà cosa cambiare. Per questo ogni scelta qui sotto ha il suo motivo e si cambia in un solo punto (i «token» di 4.0).

Novità della revisione 2: notazione a simboli (3.11, 4.10), impostazioni più semplici (3.11), «Piano di oggi» (3.2), «Analisi più forte» (3.11), fasce Lichess nel primo avvio (3.1), design system rafforzato (sez. 4), galleria dei componenti (sez. 9), criteri di qualità visiva con gravità (sez. 8).

---

## 1. Principi guida

1. **La scacchiera è il centro.** Tutto il resto le sta intorno e non la copre mai.
2. **Un'azione principale per schermata**, sempre un solo pulsante pieno (primario).
3. **Sessioni brevi, mai obblighi.** Ogni sessione ha una fine chiara. Nessun feed infinito, nessuna «serie da non perdere», nessun senso di colpa: l'app propone, l'utente decide.
4. **Calma e serietà con calore.** Il 1000 si sente accolto (parole semplici, incoraggiamento, progressi visibili); il 2000 trova densità, numeri precisi, nessuna infantilizzazione. Si ottiene con un livello di dettaglio **scelto dall'utente** (Base/Approfondita), non con due grafiche.
5. **Onestà dei dati.** Dove manca un dato si legge «Analisi non disponibile», mai un riempitivo. Le fonti non compaiono mai nell'interfaccia, tranne in «Crediti e licenze».
6. **Offline per natura.** Nessuna schermata mostra spinner per la rete: i dati sono già nell'app. Gli stati di attesa riguardano solo file locali e il motore.
7. **Poche impostazioni in vista.** Le regole interne sono del team, non dell'utente. Le regolazioni da esperti stanno in «Avanzate», chiuse.
8. **Rifinito nei dettagli.** Allineamenti sulla griglia da 4 px, raggi e ombre coerenti, nessun elemento «quasi allineato».

---

## 2. Percorsi principali

### P1. Primo avvio
1. Benvenuto (una frase + «Inizia»).
2. Scelta del livello: 5 schede (3.1). Le fasce sono rating di un sito online (senza nominarlo); nessuna conversione con altri siti. Una sola scelta, modificabile poi.
3. Colore da studiare per primo: «Bianco», «Nero», «Entrambi».
4. **Analisi più forte** (motore completo, circa 79 MB): scelta principale proposta qui, con «Scarica il motore completo» e «Più tardi» sempre disponibile (3.1). Il passo non compare se lo stato è `non-disponibile` (dispositivo che non regge, browser vecchio, poco spazio): si passa direttamente al passo 5.
5. Invito a installare l'app e richiesta di archiviazione persistente (una frase ciascuno, «Più tardi» sempre disponibile; si salta dove non è possibile).
6. Arrivo a Oggi con l'invito «Scegli il tuo primo repertorio» (porta a P3). Se il download è in corso continua in background (indicatore in 3.1).

Il motore completo è il predefinito (DECISIONS, 2026-12-18 «Stockfish completo anche sul telefono»): quando è scaricato si usa sempre lui; la versione leggera resta come riserva finché il download non finisce, o se il dispositivo non regge. Si gestisce da Impostazioni (P9).

### P2. Esplorare un'apertura
Esplora → cerca per nome **oppure** tocca una prima mossa → elenco aperture → scheda apertura → Posizione: mosse più giocate alla fascia, valutazione, spiegazione. Da ogni posizione: «Aggiungi al repertorio».

### P3. Costruire il repertorio
Repertorio → colore (Bianco/Nero) → «Proposte per il tuo livello» (almeno un sistema e una scelta classica e tattica, con pro e contro) → proposta → «Obiettivo e piani» → «Scegli questo repertorio» → albero delle linee, con una sola mia mossa per posizione.

### P4. Allenamento quotidiano con il «Piano di oggi»
Oggi → **Piano di oggi** (ripassi scaduti + posizioni nuove, con stima dei minuti) → «Inizia» → posizioni una alla volta → in qualsiasi momento «Fermati qui» → riepilogo → «Fatto» oppure «Ancora 5 minuti». L'utente può anche scegliere solo i ripassi, solo le nuove linee, o ridurre il piano con un tocco. Il piano è un suggerimento, mai un obbligo. Se la coda è vuota: «Hai finito per oggi» e l'azione principale diventa «Impara nuove linee».

### P5. Errore e spiegazione
Mossa che non funziona → la mossa resta un istante → la confutazione appare con frecce e linea animata → pannello con la spiegazione → «Vedi la mossa giusta» → mossa giusta e il suo perché → «Avanti». Mai bloccante: «Avanti» è sempre toccabile.

### P6. Puzzle
Puzzle → filtri (apertura, difficoltà) → risolvi → giusto: conferma breve e «Prossimo»; no: soluzione animata e spiegazione → «Prossimo». Serie di 5, con «Ancora 5».

### P7. Backup
Impostazioni → Backup → «Esporta» (scarica un file) / «Importa» (scegli file, anteprima di cosa verrà sostituito, conferma). Promemoria settimanale discreto in Oggi, dismissibile.

### P8. Corso di fondamenti
Corso → modulo → lezione: concetto → esempio interattivo → esercizi → completata → successiva. Compaiono solo le lezioni approvate dall'utente.

### P9. Analisi più forte (predefinita, gestibile)
Proposta al primo avvio (P1, passo 4). Chi ha detto «Più tardi», o ha annullato, la ritrova in Impostazioni → Analisi più forte → «Scarica il motore completo» → avanzamento con «Annulla» → «Pronto». Si può annullare in ogni momento, riprendere se interrotto e rimuovere (con conferma). Finché non è pronto, o se non regge, l'app usa la versione leggera senza avvisi allarmanti. Nessuna schermata è bloccata dal download.

---

## 3. Schermate

### Navigazione principale
- **Telefono (< 600 px):** barra inferiore fissa, altezza 64 px (più l'area di sicurezza del sistema), 5 voci almeno 44x44 px con icona + etichetta sempre visibile: **Oggi, Esplora, Repertorio, Puzzle, Altro**. «Altro» apre: Corso, Statistiche, Impostazioni.
- **Tablet (600-1023 px):** barra laterale stretta 88 px, icone + etichetta sotto (88 e non 72: con 72 px «Impostazioni» non entra a 12 px; revisione di V1-034, decisione del director).
- **PC (>= 1024 px):** barra laterale larga 232 px con tutte le voci: Oggi, Esplora, Repertorio, Puzzle, Corso, Statistiche, Impostazioni, con le scorciatoie accanto (sez. 7).
- Voce attiva: icona con tratto più spesso + fondo verde tenue (token `primario-tenue`, nel tema scuro con bordo di 1 px verde) + etichetta in grassetto; non solo colore. (Le icone Lucide esistono solo a contorno: niente varianti piene; revisione di V1-034, decisione del director.)
- Durante allenamento o puzzle la barra si nasconde; resta «Esci» in alto a sinistra (con conferma solo se ci sono progressi non salvati).

### Layout generale della scacchiera
- **Telefono verticale:** la scacchiera occupa **tutta la larghezza** (360-412 px, caselle di 45-51 px), a filo. Ordine: intestazione (48 px) → barra di valutazione orizzontale (8 px, numero a destra) → nome avversario/colore → **scacchiera** → pannello spiegazioni (scheda a scorrimento) → controlli. Il pannello mostra 2-3 righe e si apre a pieno schermo con un tocco o trascinando; la scacchiera non scompare mai del tutto (resta un'anteprima da 96 px con le frecce di navigazione).
- **Telefono orizzontale** (altezza <= 500 px e larghezza > altezza, es. 740x360 o 844x390): regola valida per **tutte** le schermate con la scacchiera (Esplora, Allenamento, Puzzle, Corso). Testata compatta (40 px, o solo «Esci» a sinistra); **scacchiera a sinistra, quadrata, alta quanto lo spazio libero** (altezza della finestra meno testata e margini, es. circa 300 px a 360 di altezza), mai sotto i 240 px; **colonna a destra** (resto della larghezza, minimo 280 px) con messaggio, pannello e pulsante principale, che scorre da sola se il testo è lungo. Il pulsante principale («Prossimo», «Avanti») sta **sempre visibile** in fondo alla colonna, senza scorrere la pagina. La pagina non scorre; barra di valutazione verticale (12 px) a sinistra della scacchiera. Le caselle restano toccabili (circa 37 px: accettato per la scacchiera, i pulsanti restano da 44 px). Barra inferiore e barra laterale nascoste durante allenamento e puzzle; fuori da quelli, barra laterale stretta come sul tablet.
- **Tablet:** scacchiera a sinistra (max 60%), barra di valutazione verticale (16 px) alla sua sinistra, pannello a destra.
- **PC:** barra di valutazione verticale (20 px) + scacchiera (lato max 640 px) + colonna destra di 360-420 px con pannello, elenco mosse e controlli. Il lato della scacchiera è sempre multiplo di 8 px (caselle nitide).

### 3.1 Primo avvio (Benvenuto, Livello, Colore, Installa)
- **Scopo:** configurare l'app in meno di 30 secondi.
- **Benvenuto:** marchio (4.11), nome, una frase di presentazione, «Inizia» (primario).
- **Livello:** titolo «Come giochi oggi?», sottotitolo fisso (nell'interfaccia non compaiono nomi di fonti) **«Le fasce sono rating di un sito online. I rating degli altri siti sono diversi: scegli quella che ti sembra più vicina.»** (nessuna tabella di conversione). 5 schede: «Livello 1 · fino a 999», «Livello 2 · 1000-1399», «Livello 3 · 1400-1799», «Livello 4 · 1800-2199», «Livello 5 · 2200 e oltre». Ogni scheda ha una seconda riga su cosa cambia [testo coerente con i dati]. Il numero del livello è nel titolo di scheda, quindi nessuna etichetta («Principiante», «Maestro») che possa offendere o sembrare un giudizio. Sotto: «Potrai cambiarlo quando vuoi in Impostazioni». Primario «Continua» (inattivo finché non si sceglie; motivo dell'inattività leggibile: «Scegli un livello»).
- **Telefono:** schede a tutta larghezza impilate, alte almeno 72 px, selezione con bordo 2 px + spunta; «Continua» fisso in basso. **PC:** colonna centrata di 560 px su sfondo vuoto.
- **Analisi più forte** (quarto passo, dopo Colore e prima di Installa: il download parte subito e prosegue mentre si completano gli altri passi; DA RIVEDERE, scelta del director). Si mostra solo se lo stato è `assente`; con `non-disponibile` il passo non compare e non si dice nulla (nessun errore al primo avvio; il motivo, `MESSAGGI_NON_DISPONIBILE`, si legge in Impostazioni). Con `pronto` o `in-corso` (ripresa) non compare.
  - **Disposizione:** illustrazione semplice (4.11), titolo «Analisi più forte», testo «Per consigli più precisi, scarica il motore completo sul tuo dispositivo. Poi funziona anche senza internet.», riga di dettaglio «Circa 79 MB. Meglio con il Wi-Fi.» (la dimensione viene dai dati del motore, non scritta a mano), riga calma «Puoi continuare a usare l'app mentre si scarica.»
  - **Azioni:** primario «Scarica il motore completo»; sotto, testuale «Più tardi» (sempre presente, mai nascosto, stessa altezza di tocco 44 px). «Più tardi» non chiede conferma e non si ripresenta da solo: resta disponibile in Impostazioni.
  - **Al tocco di «Scarica»:** il download parte e si passa al passo Installa, senza dialogo di conferma (la dimensione e il Wi-Fi sono già scritti sulla schermata). Se si è su rete a consumo e il browser lo dichiara, la riga Wi-Fi diventa «Stai usando i dati del telefono: meglio aspettare il Wi-Fi.» e il primario resta attivo.
  - **Avanzamento in background:** piccolo indicatore in alto a destra delle schermate (cerchio di 24 px con percentuale, tocco 44 px; nelle schermate con intestazione fissa sta a destra del titolo, sul PC in fondo alla barra laterale). Al tocco apre un `FoglioInferiore` (telefono) o un `Dialogo` (PC) con barra, «[x] di [y] MB» e «Annulla». Niente popup ripetuti, nessun suono.
  - **Fine del download:** `Toast` breve «Analisi più forte pronta», poi l'indicatore sparisce. Se in quel momento c'è una posizione in analisi, la prossima analisi usa il motore completo; non si interrompe quella in corso.
  - **Errore:** `Toast` con la frase di `MESSAGGI_ERRORE` (da riusare, non riscrivere) e l'indicatore resta con «Riprendi» nel foglio; l'app usa la versione leggera. Se l'errore rende il motore non disponibile il passo e l'indicatore spariscono e vale la frase di `MESSAGGI_NON_DISPONIBILE` in Impostazioni.
  - **Tastiera/lettori di schermo:** il pulsante principale prende il focus all'apertura del passo; avanzamento annunciato al 25%, 50%, 75% e a fine (6).
- **Installa:** illustrazione semplice (4.11) + «Aggiungi l'app alla schermata Home per usarla offline». «Installa» (primario) e «Più tardi». **Archiviazione persistente:** «Chiedi al browser di non cancellare i tuoi progressi» + «Consenti» / «Più tardi». Se rifiutata, nota discreta in Impostazioni.

### 3.2 Oggi (Home)
- **Scopo:** dire cosa fare adesso, senza pressione.
- **Dall'alto:** saluto breve («Ciao!»); **scheda «Piano di oggi»** (vedi sotto); scheda secondaria «Progressi» (anello + numeri); promemoria backup (se dovuto, dismissibile); due schede piccole «Puzzle» e «Corso».
- **Scheda «Piano di oggi»:**
  - Titolo «Piano di oggi», riga di sintesi «[R] ripassi · [N] posizioni nuove · circa [M] min». Due righe tipo elenco con casella di scelta (segnata di default): «Ripassi in scadenza: [R]» e «Posizioni nuove: [N]», ognuna con la sua stima dei minuti. Togliendo la spunta la stima si aggiorna.
  - Pulsante primario **«Inizia il piano»** (se è selezionata una sola parte: «Inizia i ripassi» / «Inizia le nuove»). Secondario testuale «Cambia piano» (apre il foglio con gli stepper: nuove da 0 a 30, default 10; ripassi da 0 a 300, default 100 [intervalli da SPEC]).
  - Durante la sessione: «Fermati qui» sempre visibile. A fine piano: «Ancora 5 minuti» (aggiunge 5 minuti di posizioni, nuove o ripassi in scadenza) e «Fatto». Se ne restano, «Hai fatto [x] di [y]. Il resto ti aspetta quando vuoi.» Se non si è fatto nulla: nessun messaggio di mancanza; il piano di domani è semplicemente il piano di domani.
  - Se i ripassi scaduti superano il tetto: «Hai [R] ripassi. Oggi ne propongo [100]; gli altri restano in coda.» Mai numeri rossi né l'etichetta «in ritardo».
  - Tono: «proposta», «quando vuoi». Mai «obiettivo mancato», «serie persa», «arretrato».
- **Stato vuoto (nessun repertorio):** una sola scheda «Costruisci il tuo repertorio» con illustrazione (4.11) + «Scegli un repertorio».
- **Coda finita:** «Hai finito per oggi» con spunta e prossimo ripasso previsto [data dai dati]; primario «Impara nuove linee».
- **Telefono:** colonna singola. **PC:** due colonne (Piano 60%, Progressi e promemoria 40%).

### 3.3 Esplora
- **Scopo:** cercare e conoscere le aperture.
- **Elementi:** campo ricerca (44 px, lente, «cancella»), fila di **chip di prima mossa** (♙e4, ♙d4, ♙c4, ♘f3, «Altre»; con la notazione a lettere: e4, d4, c4, Nf3), elenco: nome italiano, nome inglese in grigio se diverso (`lang="en"`), ECO a destra come etichetta, mosse in notazione compatta nella notazione scelta. Pagine di 30 con «Mostra altre». Fascia nell'intestazione come etichetta toccabile.
- **Stato vuoto della ricerca:** icona lente + «Nessuna apertura trovata. Prova un altro nome o un codice ECO.»
- **Telefono:** colonna unica, chip scorrevoli. **PC:** elenco a sinistra (400 px), anteprima a destra (miniatura + «Apri»).

### 3.4 Scheda apertura
Nome (italiano + inglese), ECO, miniatura, «Obiettivo e piani» [dati dei Maestri], mosse chiave, «Esplora le mosse» (primario) e «Aggiungi al repertorio». Se manca: «Scheda non ancora disponibile per questa apertura».
- **Fatti sotto il testo** (componente unico `screens/fatti-piano.tsx`, anche nel dettaglio del Repertorio), titolo «Nelle partite dei maestri, dopo questa apertura»; solo dati del record, nessun consiglio: prima un **riassunto** di una o due frasi con le sole case di cavalli e alfieri mostrate sotto («Nelle linee più giocate, i cavalli del Bianco vanno più spesso in f3 o c3 e gli alfieri in c4. I cavalli del Nero…»; le case sono unite da «o» e non si dice quanti pezzi si muovono né che accada insieme, perché vengono da rami diversi; «i cavalli» e «gli alfieri» indicano il tipo di pezzo, anche con una sola casa; senza case nessuna frase); poi **Arrocco** per colore, solo a parole e senza percentuali (i rami che arrivano in fondo possono essere pochi), dopo la frase «Nelle linee più giocate, dopo altre 6 mosse per parte il re è già arroccato:» (corto e lungo non si distinguono; se manca, «Arrocco: dato non disponibile»); **Cavalli e alfieri** e **Spinte e catture di pedone**, separati per Bianco e Nero, al massimo 3 per colore, con peso almeno 0,10, in ordine di frequenza e senza percentuali (se un colore non ne ha: «nessuna casa / nessuna mossa di pedone abbastanza frequente»; se due case possono essere dello stesso pezzo lo si dice); **Pedoni alla fine della linea più giocata** (colonne aperte e semiaperte, isolati, doppiati, passati), con una riga che spiega il termine. I gruppi vuoti non si vedono. Case e spinte sono chip da 44 px: toccandone una si accende (cerchio o freccia «alternativa») sulla scacchiera, un secondo tocco la spegne.
- **Chi è «tu»:** sopra il testo del coach, quando il colore del «tu» non è quello che si studia (in Esplora non se ne studia nessuno) **e** il testo in vista (Base, Approfondita o prima frase) usa la seconda persona: «Qui «tu» è chi gioca il Bianco/Nero.» (`ui/seconda-persona.ts`).

### 3.5 Posizione (Esplora)
- **Scopo:** vedere cosa si gioca, e perché.
- **Elementi:** scacchiera, barra di valutazione, **elenco mosse più giocate** alla fascia: notazione, barra di frequenza, «[% alla fascia]», pallino di valutazione «[valutazione]». Toccare una mossa la gioca. Pannello spiegazioni (4.7) con Base/Approfondita. Controlli: indietro, avanti, gira, «Aggiungi al repertorio».
- **Campione piccolo:** etichetta «Poche partite» invece della percentuale.
- **Telefono:** scacchiera, barra mosse a scorrimento (chip 44 px), pannello. **PC:** colonna destra con mosse + pannello.

### 3.6 Repertorio
- **Scopo:** scegliere e vedere il proprio repertorio.
- **Elementi:** introduzione (dice anche se con quel colore non c'è nessun repertorio), segmentato **Bianco | Nero**, «Il mio repertorio» (percentuale imparata e anello; la sezione c'è solo se ne hai uno), «Proposte per il tuo livello», «Come leggere i numeri» sotto le proposte.
- **Scheda proposta (bassa, sotto 500 px sul telefono):** miniatura, nome, tipo, mosse; **«Sceglila se…»**; righe nome/valore **Da studiare** (posizioni), **La scelgono** (N volte su 100), **Solidità** (cambio dalla posizione iniziale: «quasi invariata» sotto 30 centesimi, poi «migliora/cala (un po’) per te», «un po’» sotto 100; mai «stai meglio/peggio»), **Copertura** (o «Le linee si fermano prima della 5ª mossa»), senza pallini; **pro e contro** di una riga, al massimo due per lato (senza pro, i contro si chiamano «Da sapere»); nota del ripiego in positivo sopra il pulsante, e le proposte di ripiego dopo le principali; «Scegli» e «Dettagli» sulla stessa riga (nel dettaglio «Scegli»; nome accessibile «Scegli questo repertorio: …»). Tutti i testi vengono dai numeri pubblicati (`screens/repertorio-testi.ts`).
- **Posizione, «Aggiungi al repertorio»:** solo se la posizione è nell'albero; al massimo un pulsante per colore, prima quello di chi ha la mossa.
- **Albero delle linee:** elenco indentato (mia mossa evidenziata; mosse avversarie con «[% alla fascia]»); stato per nodo (nuova, in studio, imparata) con icona + testo. «Cambia mossa» mostra solo mosse entro la tolleranza con «[valutazione]». Fine linea: «Linea terminata: [motivo dai dati]».
- **Telefono:** albero a schermo intero, scacchiera in anteprima ancorata in alto (160 px) che segue la riga. **PC:** albero a sinistra, scacchiera e pannello a destra.

### 3.7 Allenamento
- **Scopo:** ripassare mossa per mossa.
- **Elementi:** intestazione con «Esci» e «Fermati qui»; progresso («[n]/[N]», barra sottile); nome della linea; scacchiera dal lato del colore studiato; barra di valutazione nascosta durante la risposta (compare dopo); area messaggio (56 px): «Tocca a te», «Giusto!», «Non è questa». Controlli: «Suggerimento» (dopo l'uso la posizione conta come più difficile), «Salta», «Gira».
- **Risposta giusta:** casella di arrivo con segno verde; «Giusto!»; spiegazione base [dai dati]; l'avversario risponde dopo 600 ms; avanza da solo (con «Avanti» immediato).
- **Errore:** vedi P5 e 4.7. La mossa torna indietro, la confutazione appare con **frecce rosse tratteggiate** e linea animata (400 ms per mossa), pannello «Perché non funziona» [dalla linea del motore], primario «Vedi la mossa giusta»; poi freccia verde piena e «Perché sì»; primario «Avanti».
- **Dopo un errore:** si anima solo la risposta dell'avversario, con la freccia; il seguito si vede toccando la linea. Con una linea toccata, «Ripristina» sta nella riga del messaggio.
- **Avversario fuori repertorio:** al massimo una volta per sessione; banner calmo informativo (blu) «L'avversario è uscito dal repertorio»; nel pannello «Principi da seguire», chiuso [controlli calcolati] e «Suggerimento del motore» [mossa + «[valutazione]»]. Si prosegue per al massimo [N] mosse; nessuna penalità nel ripasso.
- **Fine sessione:** riepilogo (posizioni, giuste al primo tentativo, da rivedere, errori più frequenti max 3); primario «Fatto», secondario «Ancora 5 minuti» (se ci sono altre posizioni). Se si è fermato prima: «Hai fatto [x] di [y]. Bene così.»
- **Telefono:** scacchiera a tutta larghezza; messaggio, pannello a scheda, controlli da 44 px. **PC:** colonna destra con messaggio, pannello e controlli.
- **Scelta confermata in V1-059 (telefono verticale):** i pulsanti stanno subito sotto la scacchiera e prima del pannello; nel pannello il titolo è solo per i lettori di schermo e «Base | Approfondita» sta sotto il testo, così le prime righe della spiegazione si leggono senza scorrere. Il pannello scorre da solo.
- **Uscita dall'allenamento e dal repertorio (V1-059):** la scheda del repertorio scelto ha il primario «Inizia ad allenarti»; le altre proposte hanno pulsanti secondari.

### 3.8 Statistiche
Tre numeri grandi («Linee imparate», «Da ripassare», «Posizioni nuove»); grafico a barre delle ultime 4 settimane (con tabella per lettori di schermo); «Errori frequenti» (max 10: miniatura, la mia mossa, la mossa giusta, quante volte) con «Allena questa»; filtro Bianco/Nero. **Vuoto:** illustrazione + «Qui vedrai i tuoi progressi dopo il primo ripasso.» **PC:** numeri in riga, grafico ed errori affiancati. Nessun confronto con altri utenti, nessuna «serie» di giorni.

### 3.9 Puzzle
Selezione, in quest'ordine: «Difficoltà» (Facile, Medio, Difficile [mappatura in SPEC]), primario «Inizia», «Apertura» (ricerca + «Le mie aperture» in cima). Risoluzione: «Tocca al [colore]: trova la mossa migliore», progresso della serie; giusta → conferma verde; no → mossa annullata, «Non è questa», un secondo tentativo, poi «Vedi la soluzione» (primario). Durante il puzzle c'è sempre il pulsante testuale «Vedi la soluzione»: chi lo usa non ha risolto il puzzle. Soluzione animata + [spiegazione dai dati] + «Prossimo». Anche dopo un puzzle risolto giusto c'è «Perché» (testuale, accanto a «Prossimo», che resta primario e a fuoco): apre e chiude lo stesso pannello; chiuso di default, così la serie non rallenta. **Ordine sul telefono verticale (confermato, V1-052):** messaggio → scacchiera → pulsante principale («Vedi la soluzione» / «Prossimo») → pannello «Perché» con Base/Approfondita sotto; il pulsante viene prima del pannello, così non si scorre per proseguire. Su PC: scacchiera a sinistra (max 560 px), pannello a destra, pulsante sotto la scacchiera. **Telefono orizzontale:** vedi «Layout generale della scacchiera». Durante il puzzle niente barra di valutazione (rivelerebbe la soluzione). Nomi delle aperture: in inglese finché il glossario italiano non è approvato, poi forma italiana con l'originale accanto. Fine serie: riepilogo, «Ancora 5», «Cambia i filtri». Nessun puzzle: «Nessun puzzle con questi filtri. Prova una difficoltà diversa.»

### 3.10 Corso di fondamenti
Indice con 3 moduli (Basi, Tattica, Principi) come schede con barra di avanzamento; lezioni con spunta; successiva evidenziata («Continua»). Lezione a passi singoli: concetto [testo approvato], esempio interattivo («Riprova»), esercizi; barra di passi; un primario («Avanti»). Lezioni non approvate: assenti dall'indice.

### 3.11 Impostazioni
**In primo piano** (nell'ordine, una scheda per gruppo, righe da 56 px):

1. **Livello** (scelta singola tra le 5 fasce Lichess; stessa frase del primo avvio) e colore preferito.
2. **Notazione:** segmentato a due opzioni, **«Simboli (♘f3)»** (predefinita) e **«Lettere (Nf3)»**. Sotto, anteprima viva di un esempio [esempio di forma, non una mossa di studio]. Nessuna lettera italiana (C, A, T, D, R). Si applica subito a tutta l'app, incluse le spiegazioni.
3. **Tema:** Chiaro / Scuro / Automatico.
4. **Stile della scacchiera:** tre miniature selezionabili: «Prato» (predefinito), «Classico», «Alto contrasto».
5. **Spiegazione predefinita:** Base / Approfondita.
6. **Suoni:** interruttore (attivo di default) e volume. Il volume appare solo se i suoni sono attivi.
7. **Piano di studio:** posizioni nuove al giorno (default 10) e ripassi al giorno (default 100), con stepper. Spiegazione di una riga: «È una proposta: puoi sempre fare di più o di meno.»
8. **Backup:** «Esporta», «Importa», promemoria settimanale on/off, stato archiviazione persistente con «Richiedi».

**Analisi** (sezione propria, dopo Backup): riga «Analisi più forte» con descrizione «Consigli più precisi, anche senza internet. Circa 79 MB: meglio con il Wi-Fi.» (dimensione dai dati del motore). Nell'interfaccia non compare mai la parola «Stockfish» (solo in «Crediti e licenze»). Il motore completo è il predefinito: quando è pronto si usa sempre lui. Stati (corrispondono a `assente`, `in-corso`, `pronto`, `non-disponibile`):
- *Non scaricato (`assente`):* pulsante primario «Scarica il motore completo» (anche se al primo avvio si era scelto «Più tardi»). Al tocco parte subito, senza conferma; stato sotto: «Per ora uso l'analisi di base.»
- *Download in corso (`in-corso`):* barra di avanzamento con percentuale e MB («[x] di [y] MB»), pulsante «Annulla»; l'app resta usabile; lo stato si ricorda se si esce dalla schermata. Dopo «Annulla» si torna a «Non scaricato» (il download parziale si può riprendere dove era arrivato, se possibile). Se la rete cade o c'è un errore: frase da `MESSAGGI_ERRORE` (per la rete: «Non riesco a scaricare il motore. Controlla la connessione a internet e riprova.») + «Riprendi»; nel frattempo vale la versione leggera.
- *Pronto (`pronto`):* spunta + «Analisi più forte attiva». Pulsante testuale «Rimuovi dal dispositivo» che apre un `Dialogo` di conferma: titolo «Rimuovere il motore completo?», testo «Libererai circa 79 MB. Userò l'analisi di base. Potrai scaricarlo di nuovo quando vuoi.», azioni «Rimuovi» e «Annulla» (focus su «Annulla»); dopo la rimozione `Toast` «Motore rimosso» e stato *Non scaricato*. Nessun interruttore per disattivarlo (decisione dell'utente: quando c'è, si usa sempre; per non usarlo si rimuove).
- *Non disponibile (`non-disponibile`):* riga grigia con icona «i» e la frase di `MESSAGGI_NON_DISPONIBILE` per il motivo (memoria, spazio, browser, avvio fallito); nessun pulsante di download, tranne per «avvio fallito» e «spazio insufficiente», dove compare «Riprova» / «Rimuovi e riprova». L'app funziona con l'analisi di base. Con meno di 250 MB liberi si usa la frase di spazio insufficiente.
- **Ritorno alla versione leggera:** automatico e silenzioso (nessuna schermata di errore) in caso di download non finito, rimozione o motore che non parte; la riga di stato lo dice con «Per ora uso l'analisi di base.»

**Avanzate** (sezione chiusa di default, con freccia e testo «Per esperti»): soglia di tolleranza (stepper, default 0,3 pedoni, intervallo [da SPEC]), profondità massima delle linee (stepper), «Ripristina i valori predefiniti». In testa, una riga: «Cambiare questi valori ricalcola le linee del tuo repertorio.» Il «chiuso di default» si ricorda per la sessione.

**Informazioni:** Crediti e licenze, versione, «Scorciatoie da tastiera» (solo PC).

- **Crediti e licenze:** pagina di testo: progetto, licenza (GPL-3.0), per ogni fonte e libreria nome, licenza, link. È l'**unico** punto con le fonti.
- Ogni modifica si applica subito, con «Salvato». Cambiare livello mostra conferma che spiega l'effetto («Le nuove linee useranno la fascia [fascia]; i tuoi progressi restano»).
- Impostazioni di movimento: segue «movimento ridotto» del sistema; interruttore «Riduci animazioni» in Aspetto (stessa scheda di Tema).
- **Allineato a V1-038 (approvato):** il colore ha anche «Entrambi» (salvato in `localStorage`, fuori dal backup; dopo un ripristino da un altro dispositivo vale Bianco); la «Spiegazione predefinita» ha una sezione propria «Spiegazioni»; il promemoria del backup e la copia del tema stanno in `localStorage`; i toast non hanno elementi focalizzabili (nessuna pausa con il fuoco finché non avranno pulsanti).
- **Telefono:** elenco a una colonna, sezioni con titolo a 12 px maiuscolo. **PC:** colonna di 640 px con indice delle sezioni a sinistra.

### 3.12 Stati trasversali
- **Vuoto:** illustrazione semplice (4.11), una frase, un pulsante. Mai solo un'area bianca.
- **Caricamento:** scheletri (blocchi con pulsazione lenta) per liste e schede; la griglia vuota della scacchiera compare subito, i pezzi appena pronti; il motore ha «Analisi in corso...». Nessuno spinner a schermo intero.
- **Errore:** scheda con icona di avviso, frase chiara («Non riesco ad aprire questi dati. Riprova.»), «Riprova» e «Torna a Oggi». Mai codici tecnici.
- **Analisi non disponibile:** blocco neutro (bordo tratteggiato, icona «i»), «Analisi non disponibile per questa posizione.» La barra mostra «n/d» in grigio.
- **Offline:** non è mai un errore. Avviso solo se un aggiornamento è pronto («Nuova versione pronta: Aggiorna»).
- **Archiviazione piena o non disponibile:** avviso con invito a esportare un backup.

---

## 4. Design system

### 4.0 Token
Tutti i valori sono variabili CSS con nome fisso (`--colore-sfondo`, `--spazio-4`, `--raggio-scheda`, `--durata-media`, ...). Il frontend-dev non scrive valori «sciolti»: il tema chiaro/scuro e gli stili di scacchiera cambiano solo i token. Motivo: l'utente potrà chiedere di cambiare un colore e basterà un punto.

### 4.1 Colori
Rapporti con la formula WCAG 2.1. Testo normale >= 4,5:1; testo grande e componenti >= 3:1.

**Tema chiaro**
| Ruolo | Esadecimale | Contrasto principale |
|---|---|---|
| Sfondo | #F7F5F0 | testo #1B2430 = 14,37:1 |
| Superficie (schede) | #FFFFFF | testo #1B2430 = 15,65:1 |
| Testo principale | #1B2430 | vedi sopra |
| Testo secondario | #4A5566 | su sfondo 6,93:1; su scheda 7,55:1 |
| Primario (verde bosco) | #2F6B4F | testo bianco 6,29:1; su sfondo 5,78:1 |
| Primario tenue (fondi selezione) | #E3EEE7 | testo #1B2430 > 12:1 |
| Giusto | #1E7A46 | su scheda 5,35:1 |
| Errore | #B3261E | su scheda 6,54:1 |
| Avviso | #8A5A00 | su scheda 5,93:1 |
| Informazione | #1F5FA8 | su scheda 6,44:1 |
| Bordi dei controlli | #6F7888 | su scheda 4,45:1; su sfondo 4,09:1 (>= 3:1) |
| Bordi decorativi | #D8D4CA | solo decorativi |

**Tema scuro**
| Ruolo | Esadecimale | Contrasto principale |
|---|---|---|
| Sfondo | #14181F | testo #E8EAEE = 14,77:1 |
| Superficie | #1E242E | testo #E8EAEE = 12,94:1 |
| Testo secondario | #A9B1BF | su sfondo 8,24:1; su scheda 7,22:1 |
| Primario | #6FCB9F | testo #0E1A14 sul pulsante 9,11:1; su scheda 7,96:1 |
| Primario tenue | #24362D | testo #E8EAEE > 10:1 |
| Giusto | #6FD39A | su scheda 8,51:1 |
| Errore | #FF8A80 | su scheda 6,83:1 |
| Avviso | #F2BE5C | su scheda 9,13:1 |
| Informazione | #8DB8F0 | su scheda 7,61:1 |
| Bordi dei controlli | #7C8595 | su sfondo 4,78:1 |

**Regola:** lo stato non è mai solo colore: ha anche icona o forma e testo.

**Motivo dei colori:** verde bosco profondo (non il verde «lime» tipico dei giochi) per dare serietà; sfondo carta calda nel chiaro per ridurre l'abbagliamento; scuro blu-grigio, non nero puro, per evitare l'effetto «alone».

### 4.1b Stili della scacchiera (definitivi)
Tutti hanno pezzi con lo stesso set; cambiano solo caselle, cornice e evidenziazioni. Rapporto tra casella chiara e scura >= 3:1 per distinguere la griglia; coordinate >= 4,5:1.

| Stile | Casella chiara | Casella scura | Coordinate | Note |
|---|---|---|---|---|
| **Prato** (predefinito: verde chiaro e verde) | #EEEED2 | #5A7D49 (3,99:1 con la chiara) | #1B2430 sulle chiare (13,26:1); #FFFFFF sulle scure (4,70:1) | Uguale nei due temi; nel tema scuro cornice e sfondo restano scuri |
| **Classico** (marrone) | #EBD9B4 | #946540 (3,60:1 con la chiara) | #1B2430 sulle chiare (11,27:1); #FFFFFF sulle scure (5,01:1) | Per chi preferisce l'aspetto tradizionale |
| **Alto contrasto** | #F4F1E8 | #3E4A5C (circa 8:1 con la chiara) | #1B2430 sulle chiare; #FFFFFF sulle scure (8,98:1) | Per ipovedenti; pezzi con contorno rinforzato (+0,5 px) |

- **Ultima mossa:** velo giallo #F2C94C al 45% sulle due caselle (testo e pezzi restano leggibili: #1B2430 su #F2C94C = 9,86:1).
- **Casella selezionata:** **doppio anello** interno: 2 px #1B2430 fuori + 2 px #FFFFFF dentro, quindi visibile su qualunque casella (il solo blu sul verde scuro avrebbe un rapporto di 1,37:1 e non sarebbe sufficiente). Su Alto contrasto, anello di 4 px.
- **Mosse legali:** pallino (casella vuota) o anello (casella con pezzo) in #1B2430 al 35%; sulle caselle scure #FFFFFF al 45%. Il pallino ha il 28% del lato della casella.
- **Casella sotto il dito:** sulle caselle scure velo bianco al 18%; sulle chiare velo #1B2430 al 14% (il bianco su #EEEED2 non si vede). Feedback immediato, prima del rilascio.
- **Scacco:** alone radiale rosso #B3261E al 60% (pieno fino al 30% del raggio, nullo al 75%) sulle caselle chiare; sulle scure alone #FF5A4D (92% fino al 38%, 55% al 62%, nullo all'80%). Segno «!» bianco su #B3261E con bordo bianco di 1,5 px (4,7:1 sul verde scuro Prato): lo stato non è solo colore.
- **Frecce:** giusta/suggerita **verde #1E7A46 piena**; confutazione/errore **rosso #B3261E tratteggiata**; alternativa **blu #1F5FA8 puntinata**. Spessore 12% di una casella, punta con bordo bianco; l'asta ha un contorno bianco al 70% (0,03 casella per lato) perché resti visibile sulle caselle scure. Tre tratti diversi (piena, tratteggiata, puntinata) si distinguono senza colore.
- **Cornice:** nessuna cornice su telefono; su tablet/PC 8 px nel colore della superficie, con raggio 8 px (le caselle restano a spigolo vivo, i quattro angoli esterni sono arrotondati a 8 px).
- **Pezzi:** set con licenza compatibile GPL-3.0 (candidato: «cburnett», SVG con licenza GPL-2.0+; il frontend-dev verifica e registra in `docs/LICENSES.md` prima di includerlo). Motivo: è il set più riconoscibile, leggibile su tutte e tre le scacchiere e non obbliga a copiare la grafica di altre app; se la licenza non fosse compatibile, un altro set CC0.
- **Coordinate:** dentro le caselle d'angolo (lettere in basso, numeri a sinistra), 11 px minimo su 360 px, peso 600.
- **Barra di valutazione:** parte del bianco #F7F5F0, parte del nero #1B2430, bordo 1 px #6F7888; mai rosso/verde. Etichetta numerica sempre con contrasto >= 4,5:1 sul proprio fondo. Se non disponibile: barra #A9B1BF con «n/d».

### 4.2 Tipografia
- **Font: solo caratteri di sistema** (`system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`). Motivo: 0 KB di font da scaricare (il budget di SPEC sez. 5 è di 150 KB compressi al primo caricamento, e un solo font web leggero ne consumerebbe 15-40 KB), nessun lampeggio del testo, aspetto nativo su Android (Roboto) e PC, offline garantito. Svantaggio: l'aspetto cambia leggermente da dispositivo a dispositivo; si accetta per la prima versione. **Piano B** se l'utente vuole un carattere proprio: un solo font variabile con licenza OFL (es. Inter in sottoinsieme latino, circa 25-30 KB woff2), `font-display: swap`, solo se rientra nel budget misurato.
- **Numeri:** `font-variant-numeric: tabular-nums` per valutazioni, percentuali, minuti.
- **Gerarchia (telefono / PC):**
  | Livello | Dimensione/interlinea | Peso | Uso |
  |---|---|---|---|
  | Titolo grande | 28/32 / 32/36 | 700 | un solo titolo per schermata principale, numeri grandi di Statistiche |
  | Titolo | 22/28 / 24/30 | 700 | titolo di scheda importante |
  | Sottotitolo | 18/24 | 600 | titolo di scheda, nome apertura |
  | Corpo | **16/24** (PC 17/26) | 400 | testo normale, spiegazioni (mai sotto 16 su telefono) |
  | Secondario | 14/20 | 400 | nome inglese, note, tempi |
  | Etichetta | 12/16, maiuscolo, spaziatura +4% | 600 | ECO, titoli di sezione (mai testo lungo) |
- **Notazione:** nella notazione a simboli, il simbolo del pezzo è un'icona SVG vettoriale incorporata (4.10) alta quanto il testo, non un carattere Unicode. Motivo: i glifi Unicode degli scacchi cambiano forma e dimensione tra dispositivi, a volte compaiono come emoji colorate. Con le lettere, testo normale con tabular-nums.
- Lunghezza riga massima 70 caratteri nel pannello spiegazioni. Il testo rispetta l'ingrandimento di sistema fino al 200%.

### 4.3 Spaziature, forme, elevazione
- **Griglia da 4 px**; scala: 4, 8, 12, 16, 24, 32, 48, 64.
- **Ritmo verticale:** tra elementi della stessa scheda 8 o 12 px; tra schede 16 px (telefono) / 24 px (PC); tra sezioni 32 px; titolo di sezione 24 px sopra e 8 px sotto. Padding interno delle schede: 16 px (PC: 20 px).
- **Margini laterali:** 16 px telefono, 24 tablet, 32 PC (la scacchiera sul telefono è a filo). Contenuto max 1200 px su PC.
- **Densità:** telefono *comoda* (righe di elenco 56-64 px, un'azione per riga); PC *compatta* (righe di elenco 44-48 px, due colonne, testo secondario più visibile, tabelle di mosse con intestazione). Le aree di tocco non scendono mai sotto 44 px nemmeno su PC.
- **Raggi (tre soli valori):** 12 px schede, fogli e dialoghi; 10 px pulsanti e campi; 999 px chip e indicatori; scacchiera a spigolo vivo (angoli esterni 8 px, vedi 4.1b). Elementi dentro una scheda con raggio R hanno raggio R - padding/2 al minimo 6 px.
- **Elevazione (tre livelli):** 0 = piatto con bordo decorativo; 1 = scheda (chiaro: ombra `0 1px 3px` al 12% + bordo decorativo; scuro: nessuna ombra, bordo 1 px #2B3340 e superficie più chiara); 2 = fogli, menu e dialoghi (chiaro: `0 8px 24px` al 18%; scuro: bordo #3A4352). Oltre questi tre non esistono altre ombre.

### 4.4 Icone
- **Set: Lucide** (licenza ISC, compatibile con GPL-3.0; da registrare in `docs/LICENSES.md`), tratto 2 px, estremi arrotondati, in coerenza con i raggi dell'app. Motivo: set ampio e coerente, SVG leggeri, nessun font di icone.
- Si incorporano **solo le icone usate** (circa 30) in uno sprite SVG (circa 6-8 KB compressi). Dimensioni: 20 px nei pulsanti con testo, 24 px nelle barre, 48-64 px nelle illustrazioni dei vuoti. Colore = `currentColor`.
- Voci di navigazione: per la voce attiva icona con tratto più spesso (2,5 invece di 2), per le altre tratto normale. Icone mai da sole se il significato non è ovvio: sempre un'etichetta (o `aria-label` e tooltip su PC).
- Icone di stato: spunta (giusto), croce o «!» (errore/avviso), «i» (informazione/analisi non disponibile).
- Le icone dei pezzi (per la notazione) sono dello stesso set dei pezzi della scacchiera (4.1b).

### 4.5 Pulsanti e stati
- **Primario:** pieno, altezza **48 px**, raggio 10, testo 16/600; larghezza piena su telefono, minimo 160 px su PC. **Uno solo per schermata.**
- **Secondario:** bordo 1,5 px, trasparente, testo principale, 44 px.
- **Testuale:** solo testo (sottolineato al focus e con pressione), area >= 44x44 px.
- **Pericolo:** bordo e testo errore, mai pieno, con conferma.
- **Icona:** 44x44 px, etichetta accessibile e tooltip su PC.
- **Stati (tutti i componenti interattivi):**
  - *Riposo:* come sopra.
  - *Passaggio del mouse (solo PC):* fondo `primario-tenue` o velo scuro 4% sul chiaro; cursore a mano.
  - *Premuto:* velo scuro 8% (chiaro) / velo bianco 10% (scuro) e scala 0,98 in 80 ms.
  - *Focus da tastiera:* **anello 3 px #1F5FA8 (chiaro) / #8DB8F0 (scuro), a 2 px di distanza**, contrasto >= 3:1; mai rimosso. Visibile solo da tastiera (`:focus-visible`), così il tocco non lo mostra.
  - *Disabilitato:* testo secondario, `aria-disabled`, mai solo opacità; il motivo è sempre leggibile vicino.
  - *In corso:* l'etichetta cambia («Salvo...») e il pulsante non cambia larghezza.
- **Pannelli toccabili:** premere una scheda mostra lo stesso feedback del pulsante, per far capire che è tutta toccabile.

### 4.6 Schede
Superficie, raggio 12, padding 16, titolo + contenuto + al massimo un'azione. Scheda toccabile intera: >= 56 px di altezza, freccia a destra, stati di 4.5. Scheda «selezionata»: bordo 2 px primario, fondo `primario-tenue`, spunta. Allineamento: titolo e contenuto sulla stessa linea a sinistra; icone iniziali in un riquadro di 40 px.

### 4.7 Scacchiera (componente)
- Quadrata; lato = larghezza disponibile (telefono) o fino a 640 px (PC). Il colore studiato è in basso; «Gira».
- **Mosse** con tocco (partenza, poi arrivo) e **trascinamento**: il pezzo trascinato si ingrandisce del 10%, ha ombra leggera e sale sopra le altre; la casella sotto il dito si illumina (4.1b). Caselle >= 44 px (a 360 px sono 45 px).
- **Feedback tattile visivo:** al tocco di un pezzo appare subito (< 50 ms) l'anello e i pallini delle mosse legali; al rilascio sul bersaglio il pezzo «cade» in 120 ms con una lieve compressione (scala 1,0 → 0,96 → 1,0). Le catture fanno svanire il pezzo preso in 150 ms.
- **Promozione:** scelta tra 4 pulsanti da 56 px sopra la scacchiera.
- **Mossa illegale:** il pezzo torna al posto con scuotimento di 150 ms; nessun messaggio.
- **Lettore di schermo:** ogni casella ha un nome in italiano («e4, pedone bianco»); un'area `aria-live` annuncia la mossa e l'esito. Con la notazione a simboli, l'etichetta annunciata è sempre il nome del pezzo in italiano («Cavallo in f3»), mai il simbolo.

### 4.8 Pannello delle spiegazioni
- Intestazione: titolo («Perché questa mossa», «Perché non funziona», «Idea del piano») + **segmentato «Base | Approfondita»** (44 px, ricorda la scelta, predefinito da Impostazioni).
- Corpo: [spiegazione dai dati] in paragrafi brevi (max 3 righe ciascuno su telefono). Le mosse citate sono **chip toccabili** nella notazione scelta (es. «♘f3»); toccandole la scacchiera mostra la mossa o la linea; si torna con «Ripristina».
- Approfondita: blocco «Alternative» con righe «[mossa] · [valutazione]» e «Linee concrete» (mosse animate toccando).
- Mancano i dati: sostituzione con lo stato «Analisi non disponibile». Se esiste la valutazione ma non il testo: valutazione + «Spiegazione non disponibile».
- Telefono: scheda a scorrimento. PC: colonna fissa con scorrimento interno.

### 4.9 Barra di valutazione
- Telefono verticale: **orizzontale**, 8 px, numero a destra (14 px). Tablet/PC: **verticale**, 16-20 px sul lato sinistro della scacchiera; numero in cima o in fondo secondo il vantaggio.
- Il bianco è dalla parte del bianco (si inverte con la scacchiera girata).
- Transizione 300 ms (ease-out). In allenamento compare solo dopo la risposta.
- Testo per lettori di schermo («Vantaggio al bianco: [valutazione]»).

### 4.10 Notazione delle mosse
- **Simboli (predefinito):** icona del pezzo + casella di arrivo: «♘f3», «♗c4». Pedone senza simbolo: «e4». Presa «♘xe5». Arrocco «O-O», «O-O-O». Promozione «e8=♕». Scacco «+», matto «#». I simboli sono icone SVG dello stesso set dei pezzi, in colore testo; sul fondo scuro restano leggibili (contorno chiaro).
- **Lettere internazionali:** K, Q, R, B, N, stesso schema («Nf3», «Bxe5», «e8=Q»). Nessuna lettera italiana.
- **Chip delle mosse:** altezza 44 px (32 visibili), raggio 999, bordo 1,5 px, testo 16/600 tabular-nums; simbolo alto 18 px, spazio di 2 px dopo di lui. Chip della mia mossa con fondo `primario-tenue`; chip avversario neutro; chip selezionato pieno primario con testo contrastato.
- **Elenco mosse (PC e tablet):** tabella a tre colonne «numero · bianco · nero»; numero in testo secondario; mossa corrente con fondo `primario-tenue` e bordo sinistro 3 px primario; mosse scorrevoli senza cambiare altezza riga (32 px, area di tocco 44 px con padding). Su telefono: fila orizzontale di chip, con numero di mossa («1.») davanti a ogni coppia, non a ogni chip.
- **Testo delle spiegazioni:** le mosse nel testo (anche dentro frasi) seguono la stessa impostazione. A cambio di notazione tutto si aggiorna senza ricaricare.
- La notazione non è mai trattata come dato scacchistico dall'interfaccia: viene dalla libreria di scacchi (SAN) e convertita in presentazione.

### 4.11 Marchio e illustrazioni
- **Marchio:** semplice monogramma geometrico (una casella verde con un contorno di cavallo stilizzato, disegnato dal team, non copiato da altre app), colore primario; nell'intestazione solo il monogramma, nel Benvenuto anche il nome.
- **Illustrazioni dei vuoti:** 3-4 disegni a linea in stile unico (tratto 2 px come le icone, 1 colore primario + 1 tenue): scacchiera vuota (repertorio), lente (ricerca), grafico (statistiche), telefono con casa (installazione). 96 px di altezza, mai animate. Motivo: le schermate vuote sono la prima impressione, e un disegno le rende calde senza peso (ciascuna < 1 KB).

### 4.11b Icone dell'app (PWA) e avviso di aggiornamento (V1-036)
- **Icona dell'app:** stesso monogramma dell'intestazione (cavallo stilizzato, stessa path SVG), niente scacchiera 2x2. Fondo pieno `primario` chiaro #2F6B4F (nessun trasparente), cavallo in #F7F5F0 (contrasto 5,8:1). Uguale nei due temi (l'icona non cambia col tema).
- `any` 192/512: quadrato con angoli arrotondati (raggio 22% del lato), cavallo alto il 62% del lato, centrato otticamente, margine >= 19% per lato.
- `maskable` 192 e 512: fondo a piena area senza angoli arrotondati; cavallo dentro il cerchio sicuro, alto al massimo il 50% del lato (margine >= 25%).
- `apple-touch-icon` 180: come `any`, ma a piena area senza angoli arrotondati.
- Il manifest elenca 192 e 512 sia `any` sia `maskable` (quattro voci, `purpose` separati). Le icone si generano da script con la path del logo, senza immagini esterne.
- **Manifest:** `background_color` #F7F5F0 (la schermata di avvio chiara non lampeggia di scuro; quella scura, rara, è accettata); `theme_color` #2F6B4F.
- **Avviso «Nuova versione pronta»:** nel flusso della pagina, sotto la testata (nel primo avvio in cima): ha un posto suo e non copre comandi né testo. Titolo e pulsanti vanno a capo se non ci stanno. `role=status`, non sparisce da solo.
- **Tocco ripetuto, testo grande, scorrimento:** se un comando prende il posto di quello appena toccato, il secondo tocco (o doppio clic) entro 750 ms e 48 px non vale (`src/ui/tocco-ripetuto.ts`). Le parole dei pulsanti non si spezzano. Niente `overscroll-behavior` verticale sui riquadri. La scacchiera ferma non riceve il dito.

### 4.12 Altri componenti
- **Chip** (filtri, prime mosse): 44 px di area, 32 visibili. **Segmentato:** 44 px, scelta singola, la parte attiva scorre in 150 ms. Se una voce non entra intera nella sua parte (testo ingrandito, caratteri larghi), le voci vanno una sotto l'altra.
- **Etichetta ECO:** fondo `primario-tenue` o superficie secondaria, testo 12 px.
- **Indicatore a 5 punti:** punti pieni/vuoti + valore testuale.
- **Barra di frequenza:** riempimento primario su fondo #D8D4CA / #2B3340, valore accanto.
- **Interruttore (switch):** 52x32 px, area di tocco 44 px, con testo «Attivo/Spento» anche per lettori.
- **Stepper:** pulsanti «-» e «+» da 44 px e valore al centro.
- **Casella di scelta (checkbox):** 24 px visibili, area 44.
- **Barra di avanzamento (download e sessione):** 8 px, raggio 999, testo equivalente.
- **Sezione comprimibile (Avanzate):** riga di 56 px con freccia che ruota in 150 ms; `aria-expanded`.
- **Toast:** in basso sopra la barra, 3 s, `role=status`, mai per errori che richiedono azione.
- **Dialogo di conferma:** titolo, una frase, due pulsanti (azione a destra), focus sul secondario sicuro.
- **Testo grande o finestra bassa:** dialoghi e fogli non superano mai la finestra; scorre il contenuto (raggiungibile anche con Tab) e i pulsanti del dialogo restano in vista.
- **Foglio inferiore** (cambia piano, filtri su telefono): sale dal basso, maniglia visibile, chiude con Esc o trascinando.
- **Scheletro:** blocchi con raggio dei componenti reali e pulsazione lenta (1,5 s), ferma con movimento ridotto.
- **Anello di avanzamento:** con testo equivalente.

---

## 5. Microinterazioni e movimento

**Regole:** durate 80-400 ms, mai oltre 600 ms per un feedback; nessun movimento obbligatorio; tutto ridotto con `prefers-reduced-motion` e con l'opzione «Riduci animazioni» (rimangono solo cambi di colore e dissolvenze di 100 ms); suoni opzionali e brevi.

**Durate e curve (token):**
| Token | Durata | Uso |
|---|---|---|
| `durata-rapida` | 80-120 ms | pressione, anello di selezione, apparizione dei pallini |
| `durata-media` | 150-250 ms | cambio di schermata, apertura fogli, segmentato, scuotimento |
| `durata-lenta` | 300-400 ms | barra di valutazione, alone di mossa giusta, frecce |
| `durata-grafico` | 500-600 ms | anello nella Home (solo all'apertura), numeri che salgono |
| Curva «esci» | `cubic-bezier(0.2, 0, 0, 1)` | elementi che entrano o si spostano |
| Curva «entra» | `cubic-bezier(0.3, 0, 1, 1)` | elementi che escono |
| Curva «lineare» | `linear` | solo barre di avanzamento e scheletri |

- **Mossa giusta:** alone verde sulla casella di arrivo che svanisce (300 ms), spunta piccola; suono breve e morbido; «Giusto!» con dissolvenza. A fine linea, lieve pulsazione della barra di progresso.
- **Mossa che non funziona:** scuotimento orizzontale di 150 ms, alone rosso tenue, suono grave breve; poi la confutazione si anima con calma. Testo: «Non è questa» (mai «Sbagliato!» o «Errore»).
- **Confutazione:** frecce che si disegnano (250 ms), pezzi che si muovono mossa per mossa; «Pausa» e «Ripeti».
- **Mossa del computer:** scivolamento 200 ms, suono di appoggio diverso da quello dell'utente.
- **Progressi visibili:** barra di sessione che si riempie; anello in Oggi con avanzamento di 600 ms solo all'apertura; a fine sessione numeri da 0 al valore in 500 ms; spunta che si «disegna» a lezione completata.
- **Fine sessione:** riepilogo che sale dal basso (250 ms); nessuna festa rumorosa; un'icona e una frase tra poche varianti fisse.
- **Transizioni tra schermate:** dissolvenza 150 ms con spostamento di 8 px nella direzione di navigazione (avanti = da destra, indietro = da sinistra, tra voci della barra = solo dissolvenza); la barra di navigazione non si muove. La scacchiera non si ridisegna passando da una schermata all'altra se è la stessa posizione.
- **Piano di oggi:** quando si toglie una spunta la stima dei minuti cambia con una breve dissolvenza dei numeri (150 ms).
- **Download del motore:** la barra avanza in modo continuo e senza rimbalzi; a fine, spunta disegnata e «Pronto».
- **Vibrazione leggera** (se supportata e attiva) solo su errore e fine linea.
- **Suoni:** brevi, generati dal browser, sotto i 150 ms, volume predefinito moderato, interruttore in Impostazioni; nessuna informazione solo sonora.
- **Mai:** animazioni in ciclo (tranne gli scheletri), conteggi che premono, popup che interrompono, lampeggi, pubblicità, richieste ripetute di installare l'app.

---

## 6. Accessibilità

- **Aree di tocco >= 44x44 px** per ogni controllo, con almeno 8 px tra controlli vicini.
- **Contrasto** AA (4.1 e 4.1b); verificato per ogni nuovo colore. Informazioni mai affidate al solo colore.
- **Testo** >= 16 px per il corpo; ingrandibile al 200%; riflusso a 320 px senza perdita.
- **Lettori di schermo:** titoli, punti di riferimento (`nav`, `main`), etichette, annunci `aria-live` per mosse ed esiti; frecce descritte a parole («Freccia rossa tratteggiata: [mossa]»). Download del motore: avanzamento annunciato a gradini del 25%.
- **Movimento ridotto** e **suoni** configurabili.
- **Lingua** `it`; nomi inglesi con `lang="en"`.
- **Orientamento:** verticale e orizzontale.
- **Focus visibile**, ordine logico, nessuna trappola; i dialoghi riportano il focus al punto di partenza.

---

## 7. Uso da tastiera (PC)

Tutto è raggiungibile con Tab/Maiusc+Tab, Invio e Spazio. Le scorciatoie valgono solo fuori dai campi di testo e sono elencate in «Scorciatoie» (tasto **?**).

| Tasto | Azione |
|---|---|
| Frecce sinistra/destra | mossa indietro/avanti |
| F | gira la scacchiera |
| Invio | avanti / conferma l'azione principale |
| Esc | chiude pannello o dialogo; annulla la selezione |
| S | suggerimento (Allenamento) |
| B / A | spiegazione Base / Approfondita |
| N | alterna notazione simboli / lettere |
| G poi O/E/R/P/S | vai a Oggi, Esplora, Repertorio, Puzzle, Statistiche |
| ? | elenco scorciatoie |

**Scacchiera da tastiera:** Tab entra; le frecce spostano il cursore tra le caselle; Invio/Spazio seleziona e poi sceglie l'arrivo; Esc annulla; promozione con frecce + Invio. Le mosse si possono anche **digitare** (es. «e2e4») in un campo dedicato, aperto con «/», come alternativa completa. La galleria dei componenti (sez. 9) è anch'essa navigabile da tastiera.

---

## 8. Controlli di qualità visiva (per la revisione)

La revisione confronta gli screenshot del `qa-tester` (e quelli della galleria, sez. 9) con questo documento: telefono 360 e 412 px, tablet 768 px, PC 1280 px, tema chiaro e scuro, notazione a simboli e a lettere. Ogni difetto ha una gravità.

**Gravità:** **Bloccante** = non si rilascia; **Alta** = da correggere nel compito stesso; **Media** = da correggere prima della pull request; **Bassa** = annotata in `docs/DECISIONS.md` come «DA RIVEDERE».

| # | Criterio verificabile sullo screenshot | Gravità se non rispettato |
|---|---|---|
| 1 | Nessun testo tagliato, sovrapposto o fuori dallo schermo (anche con testo al 200% e a 320 px) | Bloccante |
| 2 | Nessuna scroll orizzontale involontaria della pagina | Bloccante |
| 3 | Un solo pulsante primario pieno per schermata | Alta |
| 4 | Scacchiera a tutta larghezza su telefono (360 e 412 px), quadrata, non coperta da altri elementi | Bloccante |
| 5 | Contrasto del testo >= 4,5:1 e dei componenti >= 3:1 (misurato sui pixel) | Alta |
| 6 | Aree di tocco >= 44x44 px (misurate nel DOM) e >= 8 px tra controlli vicini | Alta |
| 7 | Allineamento alla griglia da 4 px: margini, padding e interlinee multipli di 4; bordi sinistri allineati tra elementi della stessa colonna | Media |
| 8 | Ritmo verticale coerente (16 tra schede, 32 tra sezioni, 8/12 interno), scarto massimo 2 px | Media |
| 9 | Gerarchia chiara: un titolo per schermata, almeno due livelli di peso/dimensione distinti, azione principale riconoscibile in 2 secondi | Alta |
| 10 | Stesse forme ripetute con lo stesso aspetto (raggi 12/10/999, tre sole ombre, icone dello stesso set e spessore) | Media |
| 11 | Nessun segnaposto tra parentesi quadre visibile; nessun testo in inglese tranne i nomi di aperture | Bloccante |
| 12 | Nessuna fonte dei dati fuori da «Crediti e licenze» | Bloccante |
| 13 | Notazione coerente con l'impostazione in ogni punto (chip, elenco, spiegazioni, titoli); nessuna lettera italiana; simboli sempre come icone, mai emoji | Alta |
| 14 | Stati vuoti con illustrazione, frase e azione; mai area bianca | Media |
| 15 | Stati di focus visibili su ogni controllo raggiungibile da tastiera; nessun elemento con focus nascosto | Alta |
| 16 | Tema scuro: nessun elemento «sparito» o con colori del tema chiaro; bordi presenti al posto delle ombre | Alta |
| 17 | Barra di valutazione nel posto previsto per la larghezza (orizzontale/verticale), con etichetta leggibile | Media |
| 18 | Pannello spiegazioni: righe <= 70 caratteri, paragrafi brevi, interruttore Base/Approfondita visibile | Media |
| 19 | Impostazioni: nel primo livello compaiono solo le 8 voci previste; tolleranza e profondità solo dentro «Avanzate» chiuse | Alta |
| 20 | «Piano di oggi»: stima dei minuti visibile, nessuna parola di colpa («in ritardo», «arretrato», «serie persa») | Alta |
| 21 | Analisi più forte: tutti e quattro gli stati distinguibili e con testo; «Annulla» presente durante il download | Alta |
| 22 | Stato di pressione e focus presenti su pulsanti e schede (verificato nella galleria) | Media |
| 23 | Allineamento ottico di icone ed etichette (centrate sulla riga di testo, scarto <= 1 px) | Bassa |
| 24 | Assenza di errori in console; nessun salto di layout visibile (CLS <= 0,1) | Alta |

Una schermata è approvata dall'ux-designer quando non ha difetti Bloccanti o Alti, e le Medie sono elencate con il compito che le risolverà.

---

## 9. Galleria dei componenti (sviluppo)

- **Pagina:** `?dev=componenti` (stesso meccanismo di `?dev=motore`; approvato in revisione V1-035), disponibile **solo in sviluppo** (`npm run dev` o `VITE_DEV_PAGES=1`); la build di produzione non la contiene né la collega. Un test automatico controlla che la stringa «dev=componenti» e il nome della pagina non compaiano nei file di `dist/`.
- **Contenuto**, tutto in una pagina con indice a sinistra e interruttori in alto («Chiaro / Scuro», «Telefono 360 / 412 / Tablet / PC» come larghezza dell'area, «Notazione: simboli / lettere», «Movimento ridotto»):
  1. Colori e token (tutti, con rapporto di contrasto calcolato e segno AA).
  2. Tipografia (la scala con testo d'esempio).
  3. Pulsanti: primario, secondario, testuale, pericolo, icona; in ogni stato (riposo, mouse sopra, premuto, focus, disabilitato, in corso).
  4. Schede (normale, toccabile, selezionata), scheda proposta, scheda «Piano di oggi» (completa, parziale, vuota, troppi ripassi).
  5. Scacchiera nei tre stili: posizione iniziale, ultima mossa, selezione, mosse legali, scacco, frecce giusta/errore/alternativa, orientamento girato, coordinate. Mosse di prova a partire dalla posizione iniziale (nessun contenuto di studio).
  6. Barra di valutazione: orizzontale e verticale, valori diversi, «n/d».
  7. Pannello spiegazioni: Base, Approfondita, «Analisi non disponibile», «Spiegazione non disponibile» (con testo segnaposto etichettato come prova).
  8. Chip delle mosse ed elenco mosse nelle due notazioni.
  9. Controlli: segmentato, interruttore, stepper, casella di scelta, campo di ricerca, sezione comprimibile.
  10. Analisi più forte: i quattro stati (non scaricato, in corso al 0/40/100%, pronto, non disponibile) più il passo del primo avvio e il foglio dell'indicatore. Resta nel compito V1-059; per V1-037 e V1-038 non è bloccante (le schermate usano i componenti `Pulsante`, `Dialogo`, `FoglioInferiore`, `Toast`, già in `src/ui`), ma la voce va completata per la revisione visiva.
  11. Toast, dialogo, foglio inferiore, scheletri, stati vuoti con illustrazioni, errore.
  12. Barra di navigazione (telefono, tablet, PC) con voce attiva.
  13. Icone (tutto lo sprite con il nome).
  14. Movimento: pulsanti per far partire «mossa giusta», «mossa che non funziona», «mossa del computer», «avanzamento».
- La galleria usa **solo dati di prova** chiaramente marcati («Esempio») e mai contenuti scacchistici veri.
- Il `qa-tester` produce gli screenshot della galleria (telefono 360, tablet, PC, chiaro e scuro) e li affianca a quelli delle schermate; l'ux-designer li usa per le revisioni. Ogni nuovo componente va aggiunto alla galleria prima di essere usato in una schermata.
