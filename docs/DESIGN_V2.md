# DESIGN v2 — Scacchi Aperture (seconda fase)

Estende `docs/DESIGN.md`: restano validi principi, token, accessibilità e gravità. Qui c'è solo l'interfaccia; modello dati e calcoli sono in `docs/SPEC_V2.md`. Il testo tra [quadre] è un segnaposto riempito solo da dati verificati. I numeri negli esempi sono di forma.

## 0. Regole comuni e ingressi

- **Tono:** l'app propone e dice quando fermarsi. Vietati «persa», «mancato», «in ritardo», «record», «non mollare». Nessuna notifica, nessuna sessione che riparte da sola, nessun contatore rosso.
- **Barra in basso e laterale:** nessuna voce nuova.
- **Oggi** guadagna solo una riga (1.1). Sotto, le schede piccole diventano: «Linea del giorno» (a tutta larghezza), poi «Palestra» e «Corso» affiancate. La scheda «Puzzle» si toglie (Puzzle è già nella barra). Vale anche nello stato senza repertorio.
- **Palestra** (`#/palestra`): pagina con tre schede `SchedaLink`. Si apre da Oggi e da «Altro». Titolo «Palestra», riga «Modi diversi per allenarti, quando ti va.»
  - «Linea del giorno» — «Una linea da guardare e poi provare.»
  - «Sfida a tempo» — «Mosse e puzzle, con il tempo che scegli tu.»
  - «Indovina la mossa» — «Gioca come nelle partite dei Maestri.»
- **Voce evidenziata:** Palestra, Linea, Sfida, Maestri → «Oggi»; Errori → come Statistiche.
- **Rotte nuove:** `palestra`, `linea`, `sfida`, `maestri`, `errori`. «Indietro» del sistema torna alla pagina precedente.
- **Schermate con scacchiera:** stesso layout di Puzzle e Allenamento (verticale: messaggio, scacchiera, pulsanti, pannello; orizzontale e PC: scacchiera a sinistra, colonna a destra). Barre nascoste, «Esci» in alto a sinistra (`schermoIntero`).
- **Comuni:** `StatoCaricamento`; `StatoErrore` «Non riesco ad aprire questi dati. Riprova.»; se un file non è ancora sul dispositivo e manca la rete: «Questo contenuto non è ancora sul dispositivo. Collegati a internet una volta, poi funziona anche senza.» con «Riprova» e «Torna a Oggi». Se il salvataggio fallisce: toast «Non riesco a salvare questo risultato.»

## 1. Serie di giorni e obiettivo del giorno

### 1.1 Percorso e schermata
- **Unità:** la «risposta», cioè una posizione a cui si è risposto (allenamento, puzzle, linea, sfida, partita dei Maestri, esercizio del corso).
- **Giorno di studio:** un giorno locale con almeno una risposta (o una lezione completata). La **serie** conta i giorni di studio consecutivi, anche senza obiettivo raggiunto. Finché oggi è vuoto, si mostra la serie fino a ieri.
- **Riga in Oggi**, subito sotto «Ciao!»: un solo pulsante-riga da almeno 56 px. A sinistra «Oggi: 3 di 5 risposte» con barra da 8 px; a destra «Serie: 4 giorni» («1 giorno»). A 360 px sta su una riga; con testo grande va su due. PC: in testa alla colonna destra.
  - Serie a 0 o 1 senza giorni precedenti: la parte destra non compare. Serie interrotta: non compare e non si dice nulla.
  - Raggiunto: icona spunta, «Obiettivo raggiunto. Per oggi basta.»
  - Senza obiettivo: «Oggi: 3 risposte» (senza barra); con zero: «Scegli un obiettivo, se ti va».
- **Tocco:** `FoglioInferiore` (PC: `Dialogo`) «Obiettivo del giorno»:
  - `SchedaScelta`: «5 risposte — Poco, ma ogni giorno», «10 risposte», «20 risposte», «Nessun obiettivo». Predefinito: 5.
  - «La tua settimana»: sette tondi con l'iniziale del giorno; studiato = pieno con spunta, altrimenti vuoto (mai rosso o croci). Testo per lettori: «Negli ultimi 7 giorni hai studiato [n] giorni.»
  - Nota: «Un giorno conta nella serie se rispondi almeno una volta. Saltare un giorno capita.» Primario «Fatto».
- Si cambia anche in Impostazioni, nel gruppo «Piano di studio» («Obiettivo del giorno»); le voci di primo livello restano 8.

### 1.2 A obiettivo raggiunto
- In Oggi il primario del «Piano di oggi» diventa secondario «Continua, se ti va». Nessun altro primario.
- Nei riepiloghi (allenamento, puzzle, sfida, Maestri), la prima volta nel giorno: «Obiettivo di oggi raggiunto. Per oggi basta.» «Fatto» è primario; «Ancora 5» / «Ancora una» diventa testuale.
- Durante una sessione non compare niente: nessuna interruzione, nessun toast.

### 1.3 Stati e accessibilità
Primo giorno: «Oggi: 0 di 5 risposte». Offline: identico. Dati non leggibili: la riga non compare (Oggi resta usabile). A mezzanotte si aggiorna alla riapertura o al ritorno in primo piano. Riga = `button` con nome «Obiettivo del giorno: 3 di 5. Serie di 4 giorni. Modifica»; barra con testo equivalente; il riempimento (300 ms) si ferma con movimento ridotto.
**Riuso:** `FoglioInferiore`, `SchedaScelta`, `Icona`, barra di avanzamento. **Nuovi (in galleria):** riga obiettivo, settimana.

## 2. Linea del giorno (`#/linea`)

**Percorso:** Oggi (o Palestra) → guardi mossa per mossa → «Prova a giocarla» → fine. La scheda in Oggi ha descrizione «[apertura]» e, dopo averla finita, «Fatta, per oggi» con spunta.

**Guarda (360 px):** «Esci»; titolo «Linea del giorno»; «[apertura (nome originale)] · Giochi con il Bianco/Nero»; «Mossa [n] di [N]»; scacchiera; riga di pulsanti «Indietro», «Gira», primario «Avanti»; `PannelloSpiegazioni` «Idea della mossa» della mossa appena vista; sotto, testuale «Prova subito». Senza spiegazione: «Spiegazione non disponibile.»; senza analisi: «Analisi non disponibile.»
- All'ultima mossa il primario diventa «Prova a giocarla» e compare «Linea finita. Ora prova a giocarla tu.»
- PC: elenco mosse (`ElencoMosse`) sopra il pannello, cliccabile.

**Prova:** «Tocca a te». Giusta: «Giusto!». Sbagliata: «Non è questa. Prova ancora.»; al secondo errore freccia verde e «Questa è la mossa della linea.», primario «Avanti». Testuale sempre presente: «Riguarda la linea».
**Fine:** «Fatta, per oggi.» + «Al primo colpo: [x] mosse su [y].» Primario «Fatto», testuale «Riprova». Nessun invito a un'altra linea: «Domani ce n'è una nuova.»
La prova **non cambia i ripassi** (nota sotto il titolo della prova: «È un esercizio: i tuoi ripassi non cambiano.»).

**Stati:** senza repertorio si usa uno proposto per il livello, con «Dai repertori proposti per il tuo livello» e testuale «Scegli il tuo repertorio». Nessuna linea disponibile: `StatoVuoto` «Oggi non c'è una linea disponibile.» + «Torna a Oggi». Linea di una sola mossa mia: vale lo stesso flusso. Interruzione: si riprende dalla mossa raggiunta nello stesso giorno. Passata mezzanotte a sessione aperta: si finisce la linea iniziata.
**Accessibilità:** frecce per mossa indietro/avanti, F gira, Invio per il primario, «/» per digitare; ogni mossa annunciata in `aria-live`; nessun avanzamento a tempo. Testo 200%: la pagina scorre, i pulsanti restano prima del pannello.
**Riuso:** `Scacchiera`, `PannelloSpiegazioni`, `ElencoMosse`, `Pulsante`, `PulsanteIcona`, `StatoVuoto`.

## 3. Sfida a tempo (`#/sfida`)

**Percorso:** Palestra (o testuale «Prova a tempo» in Puzzle) → scegli → «Inizia» → risposte → riepilogo.

### 3.1 Scelta
- Titolo «Sfida a tempo», riga «Rispondi con calma e precisione. I tuoi ripassi non cambiano.»
- `Segmentato` «Che cosa»: «Repertorio» | «Puzzle» | «Misto» (predefinito: Repertorio, altrimenti Puzzle).
- `Segmentato` «Tempo»: «1 min» | «3 min» | «5 min» | «Senza limite» (predefinito 3 min; si ricorda).
- Primario «Inizia».
- Senza repertorio o con meno di 5 posizioni: «Repertorio» e «Misto» inattivi, motivo: «Servono almeno 5 posizioni nel tuo repertorio.» + «Scegli un repertorio».

### 3.2 Gioco
- Testata: «Esci», tempo «2:41» (cifre tabulari, barra sotto), pulsante «Pausa». Senza limite: «Senza limite» e pulsante «Finisci».
- Messaggio: «Tocca a te: la mossa del repertorio» / «Tocca al [colore]: trova la mossa migliore». Un solo tentativo, niente suggerimenti, niente barra di valutazione.
- Giusta: «Giusto!», si passa dopo 600 ms. Sbagliata: «Non è questa.» con freccia verde sulla risposta, avanti dopo 1500 ms (il tempo si ferma mentre è mostrata). Nei puzzle con più mosse vale il primo errore.
- Ultimi 30 secondi: nessun rosso, lampeggio o suono.
- **Tempo finito:** la posizione a video si può completare: «Tempo finito. Puoi chiudere questa con calma.» Poi il riepilogo.
- **Pausa** (pulsante, o app in secondo piano): pannello sopra la scacchiera «In pausa», primario «Riprendi», testuale «Finisci qui». Non riparte da sola.

### 3.3 Fine
«Sfida finita» · «Hai risposto a [n] posizioni: [g] giuste.» Se ci sono errori: «Da rivedere» (max 3: `Miniatura`, «Hai giocato [mossa], la risposta era [mossa].»). Primario «Fatto», secondario «Ancora una». Nessuna risposta: «Questa volta nessuna risposta. Va bene così.»

**Stati:** contenuti finiti prima del tempo: «Hai visto tutte le posizioni disponibili.» e riepilogo. Uscita o ricarica: la sfida si chiude, le risposte date contano; nessuna conferma.
**Accessibilità:** «Senza limite» sempre disponibile. P pausa/riprendi, T legge il tempo, «/» digita la mossa. Il tempo non è una regione live: si annuncia solo all'inizio, a 30 secondi e alla fine. Con lettore di schermo o testo grande gli annunci dell'esito non si accavallano: un solo messaggio `role=status` con esito e nuovo turno. Movimento ridotto: barra a scatti di 1 s. Telefono orizzontale: tempo e Pausa in testa alla colonna destra.
**Riuso:** `Segmentato`, `Scacchiera`, `Miniatura`, `StatoVuoto`, barra di avanzamento. **Nuovo (in galleria):** cronometro con pausa.

## 4. Mappa degli errori (`#/errori`)

**Percorso:** Statistiche → scheda «Errori frequenti», che mostra i primi 3 e il pulsante «Vedi la mappa dei miei errori» → scegli che cosa allenare → allenamento o puzzle → «Indietro» alla mappa.

**Contenuto (360 px, colonna):**
1. Titolo «I miei errori»; `Segmentato` «Tutti | Bianco | Nero»; `Segmentato` «Ultimi 30 giorni | Sempre».
2. **«Per apertura»:** righe ordinate per quota di errori: «[apertura]», «[x] errori su [y] risposte», barra. Solo aperture con almeno 10 risposte; le altre: «[n] aperture hanno ancora poche risposte.» Toccando una riga si filtrano le posizioni sotto (chip «[apertura] ×» per togliere).
3. **«Posizioni che sbagli di più»:** solo con almeno 2 errori; max 10. `Miniatura`, «Hai giocato [mossa] ([k] volte). Nel repertorio c'è [mossa].», «[x] errori su [y] risposte», secondario «Allena questa». In testa primario **«Allena queste posizioni»** (le prime 5).
4. **«Nei puzzle, per tema»:** temi con almeno 5 puzzle: «[tema]», «Non risolti al primo colpo: [x] su [y]», secondario «Allena questo tema». Tema senza nome italiano approvato: non compare.
5. Testuale «Come si calcola» (`Comprimibile`): «Contano le risposte di allenamento e puzzle. Le sfide non contano. Mostro un'apertura da 10 risposte e un tema da 5 puzzle.»

Solo conteggi, mai percentuali o giudizi («sei debole»). Le barre hanno un solo colore neutro.
**Tablet/PC:** «Per apertura» e «Temi» a sinistra, posizioni a destra.

**Stati:**
- Nessun dato: `StatoVuoto` (grafico) «Qui vedrai dove sbagli più spesso, dopo un po' di allenamento.» + «Torna a Oggi».
- Meno di 20 risposte in tutto: «Ancora poche risposte per trarre conclusioni: [n] di 20.» con barra; nessuna classifica.
- Dati sufficienti ma nessun errore ripetuto: «Nessuna posizione sbagliata più di una volta.»
- Posizione non più nel repertorio: esclusa. Nome della mossa non ricavabile: riga esclusa.
- Dopo l'allenamento mirato, fine normale; tornando, i numeri sono aggiornati.

**Accessibilità:** sezioni con `h2`; le barre sono decorative (il testo dice tutto); i pulsanti hanno nomi distinti («Allena questa: Bianco, hai giocato [mossa]»); il cambio filtro annuncia «[n] posizioni». Testo 200%: miniatura sopra il testo.
**Riuso:** `Segmentato`, `Miniatura`, `Mossa`, `Chip`, `Comprimibile`, `StatoVuoto`, `hashAllenamento`.

## 5. Indovina la mossa (`#/maestri`)

**Percorso:** Palestra → scegli (o «Inizia») → giochi le mosse di chi ha vinto → riepilogo → rivedi.

### 5.1 Scelta
- Titolo «Indovina la mossa», riga «Scegli le mosse di chi ha vinto la partita.»
- Se c'è una partita a metà: scheda «Riprendi», primario. Altrimenti primario «Inizia una partita» (una mai giocata, prima tra le mie aperture).
- «Scegli tu»: filtro apertura (come in Puzzle: ricerca, «Le mie aperture» in cima); elenco a gruppi di 20 con «Mostra altre». Scheda: «[Bianco] – [Nero]», «[torneo], [anno]», «[apertura] · Giochi con il [colore]», «Già giocata: [g] su [t]» se vale. PC: elenco a sinistra, posizione iniziale in anteprima a destra.

### 5.2 Gioco
- «Esci»; «[Bianco] – [Nero]»; «Mossa [n] di [N]»; scacchiera dal lato del vincitore.
- Le prime mosse scorrono da sole: «Ecco l'apertura.» con testuale «Salta». Poi «Tocca a te: che cosa ha giocato [nome]?»
- Testuale «Mostra la mossa» (non conta tra le buone).
- Dopo la risposta, due righe: esito, poi la mossa della partita; primario «Avanti» (nessun avanzamento automatico):

| Caso | Testo |
|---|---|
| Uguale | «Giusto! È la mossa della partita.» |
| Diversa, quasi equivalente | «Va bene anche la tua. Nella partita: [mossa].» |
| Diversa, peggiore | «Nella partita si è giocato [mossa]. Per il motore è più forte della tua.» |
| Diversa, senza valutazione | «Nella partita si è giocato [mossa]. Non ho l'analisi della tua: non la conto.» |

- Il motore non è nominato oltre «motore»; nessun'altra spiegazione. Con «Approfondita»: riga «La tua: [valutazione] · Partita: [valutazione]» solo se ci sono entrambe.
- Freccia verde piena sulla mossa della partita, blu puntinata sulla mia. Poi si gioca la mossa vera e la risposta dell'avversario.
- Se la mossa della partita è peggiore di un'altra secondo il motore, non si dice «giusto in assoluto»: resta «È la mossa della partita.»

### 5.3 Fine e stati
«Partita finita» · «[nome] ha vinto.» · «Mosse buone: [g] su [t]. Uguali alla partita: [u].» + se serve «[k] mosse senza analisi non contate.» Se mosse diverse peggiori: «Rivedi» scorre quelle posizioni. Primario «Fatto», secondario «Un'altra partita».
**Stati:** interruzione: si salva a ogni mossa, «Riprendi» nella scelta (una sola partita a metà; iniziarne un'altra chiede «Lasciare la partita a metà?»). Nessuna partita con il filtro: «Nessuna partita per questa apertura.» + «Vedi tutte». Tutte giocate: «Le hai giocate tutte. Puoi rifarne una.» Dati del giocatore o torneo mancanti: la riga si omette. Partita rimossa dai dati: «Questa partita non c'è più.» Offline: identico.
**Accessibilità:** nessun limite di tempo; «/» digita; freccia destra/Invio per «Avanti», F gira; esito e mossa in un unico annuncio, frecce descritte a parole; esito sempre con icona e testo. Nomi lunghi vanno a capo.
**Riuso:** `Scacchiera`, `SchedaLink`, `CampoRicerca`, `Miniatura`, `MossaSan`, `Dialogo`, `StatoVuoto`.
**Crediti e licenze:** voce delle partite con licenza CC BY-SA 4.0 e attribuzione; nel gioco non compare alcuna fonte.

## 6. Verifica
Valgono i criteri di DESIGN sez. 8. In più (gravità Alta): Oggi a 360x800 mostra ancora il primario del piano senza scorrere; nessun testo di colpa; la sfida si ferma andando in secondo piano; nessuna conclusione sotto soglia. Test da aggiornare: scheda «Puzzle» in Oggi ed elenco errori in Statistiche.

## Decisioni DA RIVEDERE
1. «Palestra» come unico ingresso alle nuove attività; in Oggi la scheda «Puzzle» lascia il posto a «Linea del giorno» e «Palestra».
2. La serie conta i giorni con almeno una risposta, non quelli con obiettivo raggiunto. Nessun primato, nessun «congela serie».
3. Obiettivo in risposte (5, 10, 20, nessuno), predefinito 5.
4. A obiettivo raggiunto il piano resta disponibile ma non è più l'azione principale.
5. Né la prova della linea del giorno né la sfida cambiano i ripassi.
6. Sfida: 1, 3, 5 minuti o senza limite; l'ultima posizione si può finire; nessun primato personale.
7. Mappa: soglie 20 risposte totali, 10 per apertura, 2 errori per posizione, 5 puzzle per tema.
8. Mappa: «Hard» (risposta incerta) non è contato come errore, contano solo le risposte sbagliate.
9. Maestri: punteggio a conteggio (buona o no), senza punti pesati; senza analisi la mossa non si conta.
