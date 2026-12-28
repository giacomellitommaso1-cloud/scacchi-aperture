# SPEC — Nuovo metodo per memorizzare (versione 2, priorità 1)

Scritta dal director il 2026-12-28 dopo la segnalazione dell'utente («il sistema per memorizzare le aperture non è funzionale»). Basi: `docs/RESEARCH_MEMORIA.md` e lettura del codice. **DA RIVEDERE** tutta: l'utente non ha ancora detto quale fastidio pesa di più. Sostituisce SPEC 3.13 dove è in contrasto.

## Difetti da togliere
1. La mossa nuova è mostrata, chiesta un secondo dopo e votata: non è richiamo.
2. Le nuove si scelgono per frequenza: si salta tra rami e aperture.
3. Le mie mosse non in scadenza le gioca l'app: non si gioca mai la linea intera.

## 1. Linea e tappa (`core/srs`, funzioni pure)
- **Linea** = percorso dalla radice a una foglia di un albero scelto. **Posizioni della linea** = i nodi in cui tocca a me. Identificativo stabile: albero + mosse UCI.
- **Tappa** = le prossime posizioni senza scheda di **una sola** linea, in ordine dalla radice, al massimo `dailyNew` rimaste oggi. Predefinito `dailyNew` **5** (era 10); chi l'ha cambiato a mano tiene il suo valore.
- **Quale linea:** prima quella già iniziata (almeno una posizione propria, non condivisa, già studiata, non finita), la più recente; altrimenti l'albero con la quota appresa più bassa (somma `reach` delle posizioni con scheda / totale), e al suo interno la linea con `reach` della foglia più alto. Spareggi deterministici. Se la linea finisce e restano nuove per oggi, si passa alla successiva con la stessa regola; ogni linea è una tappa separata.
- **Linea imparata** = tutte le sue posizioni hanno una scheda e l'ultima risposta di ognuna non è `Again`.

## 2. Imparare una tappa
1. **Si parte dalla mossa 1.** Le mie mosse che conosco già le gioco io (passaggio). A ogni posizione nuova: presentazione con spiegazione, poi la gioco subito (**prova**, senza voto, nessuna scheda).
2. **Richiamo 1:** stessa linea dalla mossa 1, senza aiuti. Il tratto già giocato bene in questa sessione (solo posizioni studiate prima, mai le nuove della tappa) lo scorre l'app; il richiamo finale (punto 4) resta intero. Nessun voto. Se sbaglio una posizione: spiegazione dell'errore, mossa giusta, la rigioco e si continua; il giro si ripete finché le nuove non riescono tutte una volta senza aiuto (massimo 3 giri, poi si va avanti).
3. **Intermezzo:** fino a 5 ripassi in scadenza tenuti da parte (se ce ne sono).
4. **Richiamo finale:** ancora dalla mossa 1. **Qui nasce il voto** delle nuove: giusta senza aiuto `Good` (se nel richiamo 1 era riuscita al primo giro) altrimenti `Hard`; sbagliata `Again`, spiegazione e una nuova prova a fine sessione. Solo ora si crea la scheda.
5. **Primo ripasso il giorno dopo:** dopo il primo voto `due` è al massimo l'inizio del giorno locale successivo; stabilità e resto restano quelli di ts-fsrs.
- Fermandosi prima del richiamo finale le nuove senza voto restano nuove: domani la tappa riparte. Le risposte ai ripassi sono già salvate.

## 3. Ripassare in contesto
- Ordine della sessione: ripassi (meno i 5 dell'intermezzo) → tappa → intermezzo → richiamo finale. Con «solo ripassi» o «solo nuove» si saltano le parti tolte.
- Ripasso di una posizione in scadenza: **dalla mossa 1 gioco io tutte le mie mosse** (passaggi) fino a quella dovuta; se sotto ci sono altre dovute la linea prosegue. Il tratto iniziale già giocato bene in questa sessione non si rifà: lo scorre l'app fino al punto in cui la linea si separa.
- **Passaggio giusto:** nessun voto, avanzamento immediato. **Passaggio sbagliato:** è una vera dimenticanza, voto `Again` (una volta per sessione e scheda) e torna nella sessione. Una buona alternativa entro la tolleranza o una risposta non giudicabile non è mai una dimenticanza di passaggio: si dice la mossa del repertorio e si continua senza voto.
- Impostazione «Ripassi»: `linea` (predefinita, «Tutta la linea») o `posizione` («Solo la posizione»: come nella versione 1).

## 4. Gioca l'apertura (modo `gioca`)
Dall'inizio, un albero scelto: l'avversario risponde secondo le frequenze tra i rami con almeno una posizione già studiata, io gioco tutte le mie mosse, fino alla prima posizione mai studiata o alla foglia; poi un'altra partita, per 5 linee o finché mi fermo. Giuste senza voto, sbagliate come i passaggi.

## 5. Da dove parti (l'idea dell'utente, nella parte che si può misurare)
Non si misura «il cervello» né si assegnano stili di apprendimento (RESEARCH_MEMORIA C). Facoltativo, si può saltare e rifare da Impostazioni, circa 3-5 minuti:
1. **Tempo:** «Quanto tempo hai di solito?» 5, 10 o 20 minuti → `dailyNew` 3, 5, 8.
2. **Aperture:** fino a 12 posizioni del repertorio scelto, dall'inizio, senza spiegazioni. Una linea si interrompe al primo errore. La mossa giusta senza aiuto crea la scheda con voto `Good` e primo ripasso il giorno dopo: quella posizione non viene più insegnata da zero. Gli errori non danno voto.
3. **Tattica:** 6 puzzle a difficoltà che sale o scende; il risultato propone solo la difficoltà iniziale dei puzzle.
Risultato «Il tuo programma»: quello che sai già, minuti e mosse nuove al giorno, difficoltà dei puzzle. Solo fatti misurati, tutto modificabile.

## 6. Il programma si adatta (calcolo puro, sempre una proposta)
Sulle ultime 2 settimane, solo primi ripassi (secondo voto di una scheda), con almeno **20**: sotto **70%** di giuste → propone 2 nuove in meno (minimo 2); sopra **90%** e nessun ripasso rimasto indietro → 2 in più (massimo 15). Tra le due soglie non propone nulla. Mostra i numeri: «Negli ultimi 14 giorni hai ricordato 11 mosse su 20 al primo ripasso.» Una proposta al massimo ogni 7 giorni; «Lascia così» vale come risposta. Soglie [IPOTESI], in `params.ts`.

## 7. Interfaccia (frontend-dev; tono di DESIGN)
- **Oggi:** la riga delle nuove nomina la linea: «Linea da imparare: [nome] · mosse [a]-[b]». 
- **Allenamento:** intestazione con nome della linea e fase: «Impara», «Ripeti senza aiuto», «Ripassi», «Prova finale». I passaggi sono rapidi, senza pannello né «Avanti». A linea completata: «Linea imparata: [nome]».
- **Repertorio:** elenco delle linee per apertura con «[x] di [y] mosse» e stato (da iniziare, in corso, imparata); da lì «Impara questa linea» e «Gioca l'apertura».
- Nome della linea: nome di apertura più specifico lungo il percorso (dai dati); se due linee hanno lo stesso nome si aggiunge la prima mossa che le distingue.

## 8. Compatibilità
Schede, ripassi e backup della versione 1 restano validi: le posizioni con scheda sono «già studiate». Nuovi campi del profilo facoltativi. Nessun contenuto scacchistico nuovo.

## 9. Simulazione richiesta
Un test con utente simulato (oblio casuale con seme fisso, 30 giorni, repertorio vero di livello 2): durata delle sessioni, coda mai in crescita senza fine, ogni linea iniziata si completa prima che se ne apra un'altra nello stesso albero, nessun giro infinito.

## 10. Tetto di tempo (aggiunta del director, 2026-12-28, DA RIVEDERE)
La simulazione sull'albero unico dà 23 minuti medi e 41 massimi dopo 90 giorni: troppo. L'utente sceglie **i minuti**, non il numero di mosse.
- `plan.minutes`: 5, 10 (predefinito), 20 o 30; il numero di nuove (3, 5, 8, 10) diventa un massimo.
- Il piano stima il tempo dei ripassi, **passaggi compresi**, e delle nuove (tutti i giri). Prima i ripassi fino al tetto, poi le nuove solo se avanza tempo per almeno 2; altrimenti oggi nessuna mossa nuova, detto con calma: «Oggi solo ripassi: le mosse nuove tornano quando c'è spazio.»
- Ripassi oltre il tetto: restano in coda, prima le schede scadute da più tempo rispetto al loro intervallo, a parità quelle delle linee più frequenti. Una nuova linea non parte finché la coda supera un giorno di tetto.
- Obiettivo della simulazione (30, 90, 180 giorni, tetto 10): media <= 11 minuti, massimo <= 16, coda dell'ultimo mese non crescente, almeno l'80% dei ripassi fatti entro 3 giorni dalla scadenza.
- Riduzione dei passaggi: se il tratto fino alla posizione dovuta supera 6 mie mosse già sicure (stabilità >= 21 giorni), l'app lo scorre e io gioco solo le ultime 3 prima della dovuta.
