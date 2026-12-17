# DESIGN — Scacchi Aperture (prima versione)

Documento dell'ux-designer. Descrive come appare e come si usa l'app. Non contiene contenuti scacchistici: ogni testo tra parentesi quadre, per esempio «[spiegazione base dai dati]», è un **segnaposto** che a runtime viene riempito solo da dati verificati (REGOLA N.1). I nomi di aperture sono usati solo come etichette d'esempio.

Nome visualizzato provvisorio: **«Scacchi Aperture»** (da confermare, vedi decisioni all'utente).

---

## 1. Principi guida

1. **La scacchiera è il centro.** Tutto il resto le sta intorno e non la copre mai.
2. **Un'azione principale per schermata**, sempre un solo pulsante pieno (primario).
3. **Sessioni brevi.** Ogni sessione di allenamento ha una fine chiara (coda finita, riepilogo). Nessun feed infinito, nessuna lista senza fine: elenchi lunghi sono paginati o ricercabili.
4. **Calma e serietà con calore.** Il principiante si sente accolto (linguaggio semplice, incoraggiamento, progressi visibili); il 2000 trova densità di informazione, numeri precisi, nessuna infantilizzazione. Si ottiene con un livello di dettaglio **scelto dall'utente** (base/approfondita), non con due grafiche diverse.
5. **Onestà dei dati.** Dove manca un dato si vede «Analisi non disponibile», mai un riempitivo. Le fonti non compaiono mai nell'interfaccia, tranne in «Crediti e licenze».
6. **Offline per natura.** Nessuna schermata mostra spinner per la rete: i dati sono già nell'app. Gli stati di caricamento riguardano solo l'apertura di file locali e il motore.

---

## 2. Percorsi principali

### P1. Primo avvio
1. Schermata di benvenuto (una frase + «Inizia»).
2. Scelta del livello: 5 fasce a scheda singola (vedi 3.1). Una sola scelta, modificabile poi da Impostazioni.
3. Scelta del colore da studiare per primo: «Bianco», «Nero», «Entrambi».
4. Invito a installare l'app (solo se il browser lo permette) e richiesta di archiviazione persistente, spiegate in una frase ciascuna, con «Più tardi» sempre disponibile. Su browser dove non è possibile, il passo si salta.
5. Arrivo alla Home con un invito: «Scegli il tuo primo repertorio» (porta a P3).

### P2. Esplorare un'apertura
Esplora → (cerca per nome **oppure** tocca prima mossa 1.e4 / 1.d4 / ...) → elenco aperture → scheda apertura → schermata Posizione: mosse più giocate alla fascia, valutazione, spiegazione. Da qualsiasi posizione: «Aggiungi al repertorio».

### P3. Costruire il repertorio
Repertorio → scegli colore (Bianco/Nero) → «Proposte per il tuo livello» (almeno un sistema e una scelta classica e tattica, con pro e contro) → apri proposta → leggi «Obiettivo e piani» → «Scegli questo repertorio» → albero delle linee, dove in ogni posizione c'è una sola mia mossa.

### P4. Allenamento quotidiano
Home «Oggi» → «Inizia ripasso» (azione principale) → posizioni in coda una alla volta → fine sessione con riepilogo → ritorno a Home con la coda aggiornata. Se la coda è vuota, l'azione principale diventa «Impara nuove linee».

### P5. Errore e spiegazione
Mossa sbagliata → la mossa resta sulla scacchiera per un istante → la confutazione appare con frecce e linea animata → pannello con spiegazione → «Vedi la mossa giusta» → mostra la mossa giusta e il suo perché → «Avanti». Mai bloccante: si può sempre toccare «Avanti».

### P6. Puzzle
Puzzle → filtri (apertura, difficoltà) → puzzle → risolvi → giusto: breve conferma e «Prossimo»; sbagliato: soluzione animata e spiegazione → «Prossimo». Termina dopo una serie breve (5 puzzle, modificabile in tocco con «Ancora 5»).

### P7. Backup
Impostazioni → Backup → «Esporta» (scarica un file) / «Importa» (scegli file, anteprima di cosa verrà sostituito, conferma). Promemoria settimanale: un avviso discreto in Home quando sono passati 7 giorni dall'ultimo backup.

### P8. Corso di fondamenti
Corso → modulo (Basi, Tattica, Principi) → lezione: concetto → esempi interattivi → esercizi → lezione completata → prossima.

---

## 3. Schermate

### Navigazione principale
- **Telefono (< 600 px):** barra inferiore fissa, 5 voci, altezza 64 px, ogni voce almeno 44x44 px con icona + etichetta sempre visibile: **Oggi, Esplora, Repertorio, Puzzle, Altro**. «Altro» apre: Corso, Statistiche, Impostazioni.
- **Tablet (600-1023 px):** barra laterale stretta (72 px, icone + etichetta sotto).
- **PC (>= 1024 px):** barra laterale larga (232 px) con tutte le voci: Oggi, Esplora, Repertorio, Allenamento, Puzzle, Corso, Statistiche, Impostazioni. Scorciatoie da tastiera mostrate accanto alle voci (vedi 7).
- Durante un allenamento o un puzzle la barra inferiore si nasconde per dare spazio alla scacchiera; resta un pulsante «Esci» in alto a sinistra (con conferma solo se la sessione ha progressi non salvati).

### Layout generale della scacchiera (vale per tutte le schermate con scacchiera)
- **Telefono verticale:** la scacchiera occupa **tutta la larghezza** (360-412 px, quindi caselle di 45-51 px), senza margini laterali. Ordine dall'alto: intestazione (48 px) → barra di valutazione orizzontale (8 px, sottile, con numero a destra) → nome avversario/colore → **scacchiera** → pannello spiegazioni (scorre sotto) → controlli in basso. Il pannello spiegazioni è una «scheda a scorrimento»: mostra 2-3 righe e si apre a pieno schermo con un tocco o un trascinamento verso l'alto; la scacchiera non scompare mai del tutto (resta sempre visibile la sua parte alta in modalità aperta, cioè ridotta a un'anteprima da 96 px con le frecce di navigazione).
- **Telefono orizzontale:** scacchiera a sinistra (altezza disponibile), pannello a destra.
- **Tablet:** scacchiera a sinistra (larghezza massima 60%), barra di valutazione verticale (16 px) sul suo lato sinistro, pannello a destra.
- **PC:** tre zone: barra di valutazione verticale (20 px) + scacchiera (lato massimo 640 px, centrata nello spazio) + colonna destra di 360-420 px con pannello spiegazioni, elenco mosse e controlli. Il lato della scacchiera è sempre un multiplo di 8 px, per caselle nitide.

### 3.1 Primo avvio (Benvenuto, Livello, Colore, Installa)
- **Scopo:** configurare l'app in meno di 30 secondi.
- **Elementi:** logo/nome, titolo «Come giochi oggi?», 5 schede di livello: «Principiante (fino a ~1000)», «Intermedio (~1000-1400)», «Avanzato (~1400-1800)», «Esperto (~1800-2200)», «Maestro (oltre ~2200)» [le soglie esatte dipendono dalle fasce dei dati, da fissare in SPEC]. Ogni scheda ha una riga che dice cosa cambia («linee brevi e principi», «più teoria», ...) [testi da definire coerenti con i dati]. Pulsante primario «Continua» (inattivo finché non si sceglie). Il testo «Potrai cambiarlo quando vuoi in Impostazioni» è sempre visibile.
- **Telefono:** schede a tutta larghezza, impilate, ognuna alta almeno 64 px; pulsante «Continua» fisso in basso. **PC:** schede in colonna centrata (larghezza 560 px) su sfondo vuoto; stessa logica.
- **Installa:** immagine semplice con la schermata Home + frase «Aggiungi l'app alla schermata Home per usarla offline». Pulsanti «Installa» (primario) e «Più tardi». **Archiviazione persistente:** frase «Chiedi al browser di non cancellare i tuoi progressi» + «Consenti» / «Più tardi». Se rifiutata, in Impostazioni compare una nota discreta.

### 3.2 Home / Oggi
- **Scopo:** dire cosa fare adesso.
- **Elementi, dall'alto:** saluto breve («Ciao!»), **scheda principale «Ripasso di oggi»** con numero di posizioni da ripassare e stima del tempo («[N] posizioni · circa [M] min») e pulsante primario «Inizia ripasso»; sotto, scheda secondaria «Impara nuove linee» (porta al repertorio, linea non ancora studiata); scheda «Progressi» con anello e numeri (linee imparate/da ripassare); promemoria backup (se dovuto, dismissibile); scorciatoia «Puzzle» e «Corso» come due schede piccole.
- **Stato vuoto (nessun repertorio):** una sola scheda grande «Costruisci il tuo repertorio» + «Scegli un repertorio».
- **Coda finita:** «Hai finito per oggi» con segno di spunta e prossimo ripasso previsto [data dai dati]; l'azione primaria passa a «Impara nuove linee».
- **Telefono:** colonna singola. **PC:** due colonne (azione principale a sinistra 60%, progressi e promemoria a destra 40%).

### 3.3 Esplora
- **Scopo:** cercare e conoscere le aperture.
- **Elementi:** campo ricerca (44 px, icona lente, pulsante «cancella»), sotto una fila di **chip di prima mossa** (1.e4, 1.d4, 1.c4, 1.Cf3, «Altre»), poi l'elenco delle aperture: riga con **nome italiano**, nome inglese in grigio se diverso, codice ECO a destra in etichetta, mosse in notazione compatta. Elenco a pagine di 30, con «Mostra altre» (nessuno scorrimento infinito). Selezione di colore/fascia nell'intestazione, come etichetta toccabile («Fascia: [fascia]»).
- **Stato vuoto della ricerca:** «Nessuna apertura trovata. Prova un altro nome o un codice ECO.»
- **Telefono:** colonna unica, chip scorrevoli in orizzontale. **PC:** elenco a sinistra (400 px) e anteprima della scheda a destra (miniatura scacchiera + pulsante «Apri»).

### 3.4 Scheda apertura
- **Scopo:** capire l'apertura prima di studiarla.
- **Elementi:** nome (italiano + inglese), ECO, miniatura della posizione, sezione «Obiettivo e piani» [testo dai dati dei Maestri], mosse chiave, pulsanti «Esplora le mosse» (primario) e «Aggiungi al repertorio».
- Se «Obiettivo e piani» non è disponibile: «Scheda non ancora disponibile per questa apertura».

### 3.5 Posizione (Esplora)
- **Scopo:** vedere cosa si gioca, e perché, da una posizione.
- **Elementi:** scacchiera interattiva; barra di valutazione; sotto/accanto, **elenco delle mosse più giocate** alla fascia scelta: per ogni mossa, notazione, barra di frequenza orizzontale con «[% alla fascia]», pallino di valutazione «[valutazione]». Toccando una mossa, la si gioca sulla scacchiera. Pannello spiegazioni (vedi 4.7) con interruttore Base/Approfondita. Controlli: indietro, avanti, gira scacchiera, «Aggiungi al repertorio» (se la posizione è nella mia linea, o per scegliere la mia mossa).
- **Mosse con campione piccolo:** etichetta «Poche partite» invece di una percentuale.
- **Telefono:** scacchiera, poi barra mosse a scorrimento orizzontale (chip da 44 px), poi pannello. **PC:** colonna destra con mosse + pannello.

### 3.6 Repertorio
- **Scopo:** scegliere e vedere il proprio repertorio.
- **Elementi:** segmentato **Bianco | Nero** in alto; sezione «Il mio repertorio» (aperture scelte, con percentuale di linee imparate e anello) o, se vuoto, sezione «Proposte per il tuo livello».
- **Scheda proposta:** nome, etichetta del tipo («Sistema» / «Classica e tattica»), tre indicatori con scala a 5 punti e valore testuale **[solidità]**, **[popolarità alla fascia]**, **[carico di teoria: N posizioni]**, due elenchi «Pro» e «Contro» [dati/testi approvati], pulsante primario «Scegli questo repertorio» e secondario «Vedi dettagli».
- **Dettaglio proposta:** scheda «Obiettivo e piani», albero delle linee in anteprima, pulsante di scelta.
- **Albero delle linee:** vista a elenco indentato (mia mossa evidenziata, mosse avversarie con frequenza «[% alla fascia]»); ogni nodo mostra stato (nuova, in studio, imparata). Una **sola mia mossa** per posizione: per cambiarla si tocca «Cambia mossa», si vedono solo le mosse entro la soglia di tolleranza con «[valutazione]», e si conferma. Posizioni che superano la profondità massima o la copertura minima mostrano «Linea terminata: [motivo dai dati]».
- **Telefono:** l'albero è a schermo intero con la scacchiera in anteprima ancorata in alto (altezza 160 px) che segue la riga selezionata. **PC:** albero a sinistra, scacchiera + pannello a destra.

### 3.7 Allenamento
- **Scopo:** ripassare mossa per mossa.
- **Elementi:** intestazione con «Esci», progresso della sessione (barra sottile «[n]/[N]»), nome della linea; scacchiera orientata dal lato del colore studiato; barra di valutazione nascosta durante la risposta (compare dopo, per non suggerire); area messaggio (sotto la scacchiera, 56 px) con stato: «Tocca a te», «Giusto!», «Non è questa». Controlli: «Suggerimento» (secondario; dopo l'uso la posizione conta come più difficile), «Salta», «Gira».
- **Risposta giusta:** casella di arrivo con segno verde, breve «Giusto!»; il pannello mostra la spiegazione base [spiegazione base dai dati]; l'avversario risponde dopo 600 ms; avanza da solo (con «Avanti» immediato se si preferisce).
- **Errore:** vedi percorso P5 e componente 4.7. La mossa errata torna indietro, poi appare la confutazione con **frecce rosse tratteggiate** e linea animata (pezzi che si muovono a 400 ms per mossa), pannello «Perché non funziona» [spiegazione dalla linea del motore], pulsante primario «Vedi la mossa giusta»; poi freccia verde piena sulla mossa giusta e pannello «Perché sì» [spiegazione]; pulsante primario «Avanti».
- **Avversario fuori repertorio:** compare un banner calmo, non d'errore (colore informativo, blu) «L'avversario è uscito dal repertorio»; nel pannello due blocchi: «Principi da seguire» [controlli calcolati: es. pezzi sviluppati, controllo del centro] e «Suggerimento del motore» [mossa del motore + «[valutazione]»]. Si può giocare la mossa e proseguire per al massimo [N] mosse, poi la linea si chiude con riepilogo. Nessuna penalità nella ripetizione dilazionata per questa uscita.
- **Fine sessione:** schermata riepilogo: numero di posizioni, giuste al primo tentativo, da rivedere, errori più frequenti della sessione (max 3, con tocco per rivederli); pulsante primario «Fatto» (torna a Oggi) e secondario «Ancora 5 minuti» (se ci sono altre posizioni).
- **Telefono:** scacchiera a tutta larghezza; messaggio, pannello a scheda, controlli (44 px) in fila. **PC:** scacchiera centrale, colonna destra con messaggio, pannello e controlli.

### 3.8 Statistiche
- **Scopo:** vedere i progressi senza pressione.
- **Elementi:** tre numeri grandi («Linee imparate», «Da ripassare», «Posizioni nuove»); grafico a barre semplice delle ultime 4 settimane (con tabella equivalente per lettori di schermo); elenco «Errori frequenti» (max 10: miniatura, la mia mossa sbagliata, la mossa giusta, quante volte) con «Allena questa»; filtro Bianco/Nero.
- **Stato vuoto:** «Qui vedrai i tuoi progressi dopo il primo ripasso.»
- **PC:** tre numeri in riga, grafico e errori affiancati.

### 3.9 Puzzle
- **Scopo:** allenare la tattica nelle aperture dello studio.
- **Elementi (selezione):** filtro «Apertura» (cerca + «Le mie aperture» in cima), filtro «Difficoltà» (segmentato: Facile, Medio, Difficile [mappatura da rating dei puzzle in SPEC]), pulsante primario «Inizia».
- **Risoluzione:** scacchiera, testo «Tocca al [colore]: trova la mossa migliore», progresso della serie; mossa giusta → conferma verde e prosegue; sbagliata → mossa annullata, messaggio «Non è questa», si può riprovare una volta, poi «Vedi la soluzione».
- **Soluzione:** mosse animate, pannello «[spiegazione soluzione dai dati]», pulsante «Prossimo».
- **Nessun puzzle disponibile per i filtri:** «Nessun puzzle con questi filtri. Prova una difficoltà diversa.»

### 3.10 Corso di fondamenti
- **Scopo:** imparare le basi con lezioni brevi.
- **Elementi (indice):** 3 moduli come schede verticali (Basi, Tattica, Principi) con stato e barra di avanzamento; elenco lezioni con spunta per le completate; lezione successiva evidenziata («Continua»).
- **Lezione:** passi a schermate singole: 1) concetto breve [testo approvato dall'utente], 2) esempio interattivo sulla scacchiera (tocca per far muovere, «Riprova»), 3) esercizi (da puzzle tematici adatti al livello). Barra di passi in alto. Un pulsante primario per passo («Avanti»).
- **Lezione non ancora disponibile (testo non approvato):** la lezione non compare nell'indice.

### 3.11 Impostazioni
- **Elementi, in sezioni:** **Profilo** (livello: elenco a scelta singola; colore preferito); **Repertorio** (soglia di tolleranza con stepper, default **0,3 pedoni**, intervallo [da SPEC]; profondità massima delle linee con stepper); **Aspetto** (tema: Chiaro / Scuro / Automatico; stile scacchiera; spiegazioni predefinite: Base/Approfondita); **Suoni** (interruttore, volume); **Dati** (Esporta backup, Importa backup, promemoria settimanale on/off, stato dell'archiviazione persistente con pulsante «Richiedi»); **Informazioni** (Crediti e licenze, versione).
- **Crediti e licenze:** pagina di testo in elenco: nome del progetto, licenza (GPL-3.0), poi per ciascuna fonte e libreria: nome, licenza, link. È l'**unico** punto dell'app dove compaiono le fonti.
- Ogni modifica si applica subito; messaggio breve «Salvato». Cambiare livello mostra una conferma che spiega l'effetto («Le nuove linee useranno la fascia [fascia]; i tuoi progressi restano»).

### 3.12 Stati trasversali
- **Vuoto:** icona semplice, una frase, un pulsante («Costruisci il tuo repertorio»).
- **Caricamento:** scheletro (blocchi grigi) per liste e schede; per la scacchiera, la griglia vuota compare subito e i pezzi appaiono appena pronti; il motore ha una piccola etichetta «Analisi in corso...» con animazione ridotta se l'utente la preferisce. Nessuno spinner a schermo intero.
- **Errore:** scheda con icona di avviso, frase chiara («Non riesco ad aprire questi dati. Riprova.»), pulsante «Riprova» e «Torna a Oggi». Mai mostrare codici tecnici all'utente (restano nel registro).
- **Analisi non disponibile:** blocco neutro (bordo tratteggiato, icona «i»), testo «Analisi non disponibile per questa posizione.» Nessuna alternativa inventata. Anche per valutazione: la barra mostra «n/d» in grigio.
- **Offline:** l'app non mostra mai «sei offline» come errore; funziona. Un avviso solo se un aggiornamento dell'app è pronto («Nuova versione pronta: Aggiorna»).
- **Archiviazione piena o non disponibile:** avviso con invito a esportare un backup.

---

## 4. Design system

### 4.1 Colori
Rapporti calcolati con la formula WCAG 2.1. Testo normale >= 4,5:1; testo grande e componenti di interfaccia >= 3:1.

**Tema chiaro**
| Ruolo | Esadecimale | Contrasto principale |
|---|---|---|
| Sfondo | #F7F5F0 | testo #1B2430 = 14,37:1 |
| Superficie (schede) | #FFFFFF | testo #1B2430 = 15,65:1 |
| Testo principale | #1B2430 | vedi sopra |
| Testo secondario | #4A5566 | su sfondo 6,93:1; su scheda 7,55:1 |
| Primario (pulsante pieno) | #2F6B4F | testo bianco #FFFFFF = 6,29:1; su sfondo 5,78:1 |
| Giusto | #1E7A46 | su scheda 5,35:1 |
| Errore | #B3261E | su scheda 6,54:1; testo bianco su errore 6,54:1 |
| Avviso | #8A5A00 | su scheda 5,93:1 |
| Informazione | #1F5FA8 | su scheda 6,44:1; testo bianco 6,44:1 |
| Bordi dei controlli | #6F7888 | su scheda 4,45:1; su sfondo 4,09:1 (>= 3:1) |
| Bordi decorativi | #D8D4CA | solo decorativi, non portano significato |

**Tema scuro**
| Ruolo | Esadecimale | Contrasto principale |
|---|---|---|
| Sfondo | #14181F | testo #E8EAEE = 14,77:1 |
| Superficie (schede) | #1E242E | testo #E8EAEE = 12,94:1 |
| Testo principale | #E8EAEE | vedi sopra |
| Testo secondario | #A9B1BF | su sfondo 8,24:1; su scheda 7,22:1 |
| Primario | #6FCB9F | testo #0E1A14 sul pulsante = 9,11:1; su sfondo 9,08:1 |
| Giusto | #6FD39A | su scheda 8,51:1 |
| Errore | #FF8A80 | su scheda 6,83:1 |
| Avviso | #F2BE5C | su scheda 9,13:1 |
| Informazione | #8DB8F0 | su scheda 7,61:1 |
| Bordi dei controlli | #7C8595 | su sfondo 4,78:1 |

**Regola:** lo stato non è mai solo colore: ogni colore ha anche icona o forma (spunta, croce, «i») e testo.

**Scacchiera (stile predefinito «Prato»)**
- Caselle chiare #EEEED2, scure #6B8F5A (contrasto tra le due 3,12:1). Uguale nei due temi, per riconoscibilità; nel tema scuro la cornice e lo sfondo circostante sono scuri.
- Ultima mossa: velo giallo #F2C94C al 45% sulle due caselle. Casella selezionata: bordo interno 3 px #1F5FA8. Mosse legali: pallino al centro (casella vuota) o anello (casella con pezzo) in #1B2430 al 35%.
- Frecce: giusta/suggerita **verde #1E7A46, piena** (4,53:1 sulla casella chiara); confutazione/errore **rosso #B3261E, tratteggiata** (5,54:1 sulla casella chiara); alternativa/informazione **blu #1F5FA8**. Spessore 12% di una casella, punta chiara. Il tratteggio rende i due tipi distinguibili anche senza colore.
- Pezzi: un set con licenza compatibile con GPL-3.0, registrato in `docs/LICENSES.md`; contorno marcato per leggibilità sulle caselle di entrambi i colori. Coordinate (a-h, 1-8) dentro le caselle d'angolo, 11 px minimo, contrasto >= 4,5:1 con la propria casella (chiara su scura e viceversa: #EEEED2 su #6B8F5A = 3,12:1 non basta per testo piccolo, quindi si usano #1B2430 sulle chiare e #FFFFFF sulle scure, da verificare in collaudo).
- Altri stili (alternativa a «Prato»): «Classico» (marrone), «Inchiostro» (grigi ad alto contrasto). Il terzo ha contrasto >= 4,5:1 tra le caselle, per ipovedenti.

**Barra di valutazione:** parte del bianco #F7F5F0, parte del nero #1B2430, bordo 1 px #6F7888. Mai rosso/verde. Il numero «[valutazione]» sta in un'etichetta con contrasto >= 4,5:1 (testo scuro su parte chiara, chiaro su parte scura). Se non disponibile: barra grigia #A9B1BF con «n/d».

### 4.2 Tipografia
- Caratteri di sistema (nessun font scaricato, per l'offline e la velocità): «Inter», se già presente, altrimenti `system-ui`, `Roboto` (Android), `Segoe UI`. La notazione delle mosse usa una variante con cifre a larghezza fissa (`font-variant-numeric: tabular-nums`).
- Scala (telefono / PC): Titolo grande 28/32 px; Titolo 22/26; Sottotitolo 18/20; Corpo **16/18 px** (mai sotto 16 su telefono); Secondario 14 px; Etichetta/ECO 12 px (solo in maiuscolo con peso 600, non per testo lungo).
- Interlinea 1,5 per il corpo, 1,25 per i titoli. Lunghezza riga massima 70 caratteri nel pannello spiegazioni.
- Il testo rispetta l'ingrandimento del sistema fino al 200% senza perdere funzioni.

### 4.3 Spaziature, forme, elevazione
- Griglia da **4 px**: 4, 8, 12, 16, 24, 32, 48. Margini laterali 16 px su telefono, 24 su tablet, 32 su PC (la scacchiera sul telefono è a filo).
- Raggi: 12 px per schede, 10 px per pulsanti, 999 px per chip, 0 per la scacchiera (4 px solo all'angolo esterno).
- Elevazione: nel chiaro ombra leggera (0 1 3 px al 12%); nello scuro niente ombra, ma bordo 1 px #2B3340 e superficie più chiara.
- Contenuto centrato su PC con larghezza massima 1200 px.

### 4.4 Pulsanti
- **Primario:** pieno, colore primario, testo contrastato, altezza **48 px**, larghezza piena su telefono, 160 px minimo su PC. **Uno solo per schermata.**
- **Secondario:** bordo 1,5 px colore bordo-controlli, sfondo trasparente, testo principale, altezza 44 px.
- **Testuale:** solo testo sottolineato al focus, area di tocco 44x44 px minimo.
- **Pericolo** (es. «Cancella progressi»): bordo e testo errore, mai pieno, con conferma.
- **Icona:** 44x44 px, etichetta accessibile sempre presente, tooltip su PC.
- Stati: normale, premuto (velo scuro 8%), focus (**anello 3 px #1F5FA8 nel chiaro, #8DB8F0 nello scuro, a 2 px di distanza**, contrasto >= 3:1), disabilitato (testo secondario + `aria-disabled`, mai solo opacità).

### 4.5 Schede
Superficie, raggio 12, padding 16, titolo + contenuto + al massimo un'azione. Scheda toccabile intera ha area >= 56 px di altezza e freccia a destra. Scheda «selezionata» ha bordo 2 px primario e spunta.

### 4.6 Scacchiera
- Quadrata, lato = larghezza disponibile (telefono) o fino a 640 px (PC). Orientamento: il colore studiato in basso; pulsante «Gira».
- **Mosse con tocco** (casella di partenza, poi di arrivo) e **trascinamento**; il pezzo trascinato si ingrandisce del 10% e sale sopra le altre. Area di tocco di ogni casella >= 44 px (a 360 px di larghezza le caselle sono 45 px: ok). Promozione: scelta del pezzo con 4 pulsanti da 56 px.
- Mossa illegale: il pezzo torna al suo posto con un piccolo scuotimento (150 ms); nessun messaggio.
- Tastiera: vedi sezione 7.
- Lettore di schermo: ogni casella ha nome («e4, pedone bianco»); un'area `aria-live` annuncia la mossa («Tu: e2-e4. Avversario: ...») e l'esito.

### 4.7 Pannello delle spiegazioni
- Intestazione: titolo del blocco («Perché questa mossa», «Perché non funziona», «Idea del piano») + **interruttore a due posizioni «Base | Approfondita»** (segmentato, 44 px, ricorda l'ultima scelta).
- Corpo: testo [spiegazione base/approfondita dai dati] diviso in paragrafi brevi (max 3 righe ciascuno su telefono). Le mosse citate sono **chip toccabili** (es. «[mossa]»): toccandole, la scacchiera mostra la mossa o la linea; si torna con «Ripristina».
- Approfondita: aggiunge un blocco «Alternative» con righe «[mossa] · [valutazione]» e «Linee concrete» (mosse animate toccando).
- Stato «Analisi non disponibile» (vedi 3.12) in sostituzione del corpo. Se esiste solo la valutazione ma non la spiegazione: si mostra la valutazione e «Spiegazione non disponibile».
- Telefono: scheda a scorrimento (vedi 3). PC: colonna fissa con scorrimento interno.

### 4.8 Barra di valutazione
- Telefono verticale: **orizzontale**, 8 px di altezza sopra la scacchiera, con etichetta numerica a destra (14 px). Tablet/PC: **verticale**, 16-20 px di larghezza al lato sinistro della scacchiera, l'etichetta in cima o in fondo secondo chi è in vantaggio.
- Il bianco è sempre dalla parte del bianco (si inverte quando la scacchiera è girata).
- Transizione di 300 ms. Durante l'allenamento si mostra solo dopo la risposta.
- Il valore è testuale e leggibile da lettore di schermo («Vantaggio al bianco: [valutazione]»).

### 4.9 Altri componenti
- **Chip** (prima mossa, filtri): altezza 44 px (area di tocco), 32 px visibili con padding verticale.
- **Segmentato** (Bianco|Nero, Base|Approfondita): 44 px, scelta singola.
- **Etichetta ECO**: sfondo superficie secondaria, testo 12 px.
- **Indicatore a 5 punti** (solidità, popolarità, teoria): punti pieni/vuoti + valore testuale; mai solo grafico.
- **Barra di frequenza**: riempimento primario su fondo #D8D4CA (chiaro) / #2B3340 (scuro), valore numerico accanto.
- **Toast** («Salvato»): in basso sopra la barra, 3 s, `role=status`, mai per errori che richiedono azione.
- **Dialogo di conferma:** titolo, una frase, due pulsanti (azione a destra), focus sul secondario sicuro.
- **Anello di avanzamento**, **barra di avanzamento**: con testo equivalente.

---

## 5. Microinterazioni

Regole: durata 120-400 ms, curva morbida (ease-out), mai oltre 600 ms in totale per feedback; nessun movimento obbligatorio; tutto ridotto/spento con `prefers-reduced-motion` e opzione in Impostazioni; suoni opzionali e brevi.

- **Mossa giusta:** casella di arrivo con alone verde che svanisce (300 ms), spunta piccola; suono breve e morbido; il messaggio «Giusto!» compare con dissolvenza. A fine linea una linea imparata mostra una piccola pulsazione sulla barra di progresso.
- **Mossa sbagliata:** scuotimento orizzontale del pezzo di 150 ms, alone rosso tenue, suono grave breve; poi la confutazione si anima con calma. Tono del testo: «Non è questa» (mai «Sbagliato!» o «Errore»).
- **Confutazione:** frecce tratteggiate che si disegnano (250 ms), pezzi che si muovono mossa per mossa; pulsanti «Pausa» e «Ripeti».
- **Mossa del computer:** scivolamento del pezzo in 200 ms, suono di appoggio distinto da quello dell'utente.
- **Progressi visibili:** barra di sessione che si riempie; anello nella Home che avanza con animazione di 600 ms solo all'apertura; a fine sessione numeri che salgono da 0 al valore finale in 500 ms; spunta che si «disegna» per le lezioni completate.
- **Fine sessione:** scheda di riepilogo che sale dal basso (250 ms), nessuna festa rumorosa; al massimo un'icona semplice e una frase d'incoraggiamento tra poche varianti fisse.
- **Pulsanti:** feedback di pressione (scala 0,98, 80 ms). **Cambio di schermata:** dissolvenza 150 ms. **Scheda a scorrimento:** segue il dito, scatta ai punti di arresto.
- **Vibrazione leggera** (se supportata e attiva) solo sull'errore e sulla fine linea.
- **Mai:** animazioni in ciclo, conteggi che premono (niente «serie persa»), popup che interrompono, lampeggi, schermate di pubblicità o richieste ripetute di installare l'app.

---

## 6. Accessibilità

- **Aree di tocco >= 44x44 px** per ogni controllo, con distanza di almeno 8 px tra controlli vicini. Caselle della scacchiera a 360 px: 45 px.
- **Contrasto** AA (sezione 4.1); verificato per ogni nuovo colore. Informazioni mai affidate al solo colore.
- **Testo** minimo 16 px per il corpo; ingrandibile al 200%; nessuna perdita di contenuto a 320 px di larghezza (riflusso).
- **Lettori di schermo:** struttura con titoli, punti di riferimento (`nav`, `main`), etichette per ogni controllo, annunci `aria-live` per mosse ed esiti. Descrizione testuale delle frecce di confutazione («Freccia rossa tratteggiata: [mossa]») nel pannello.
- **Movimento ridotto** e **suoni** configurabili. Nessuna informazione solo sonora.
- **Lingua** dichiarata `it`; nomi inglesi accanto marcati `lang="en"`.
- **Orientamento:** funziona in verticale e in orizzontale.
- **Focus visibile** sempre; ordine logico; nessuna trappola del focus; i dialoghi riportano il focus al punto di partenza.

---

## 7. Uso da tastiera (PC)

Tutto è raggiungibile con Tab/Maiusc+Tab, Invio e Spazio; i pulsanti hanno etichette chiare. Le scorciatoie si attivano solo quando non si scrive in un campo, e sono elencate in una finestra «Scorciatoie» (tasto **?**).

| Tasto | Azione |
|---|---|
| Frecce sinistra/destra | mossa indietro/avanti (Esplora, repertorio) |
| F | gira la scacchiera |
| Invio | avanti / conferma azione principale |
| Esc | chiude pannello o dialogo; esce dalla selezione di un pezzo |
| S | mostra suggerimento (Allenamento) |
| B / A | spiegazione base / approfondita |
| G poi O/E/R/P/S | vai a Oggi, Esplora, Repertorio, Puzzle, Statistiche |
| ? | elenco scorciatoie |

**Scacchiera da tastiera:** Tab entra nella scacchiera; frecce spostano il cursore tra le caselle (anello di focus); Invio/Spazio seleziona il pezzo e poi la casella di arrivo; Esc annulla; la promozione si sceglie con frecce + Invio. Il cursore è visibile anche sul tema scuro. Le mosse si possono anche **digitare** (es. «e2e4» in un campo di mossa dedicato, accessibile con la tasto «/»), come alternativa completa.

---

## 8. Controlli di conformità (per la revisione)

Il confronto tra le schermate costruite e questo documento controlla: un solo pulsante primario per schermata; scacchiera a tutta larghezza su telefono 360 e 412 px; barra di valutazione e pannello nella posizione prevista; nessuna fonte visibile fuori da «Crediti e licenze»; segnaposto mai visibili all'utente (sempre sostituiti da dati o da «Analisi non disponibile»); contrasti e aree di tocco; uso completo da tastiera; temi chiaro e scuro; assenza di errori in console.
