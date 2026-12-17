# Descrizione dell'app — Scacchi Aperture

> Scritta dall'utente (proprietario del prodotto). Il team non modifica questo file: se qualcosa non è chiaro, lo chiede.

## 1. Obiettivo
Voglio un'app per **imparare davvero le aperture degli scacchi**: non solo le mosse a memoria, ma il **perché** di ogni mossa. Deve funzionare bene sul telefono (uso Android) e sul PC, ed essere utile a tutti i livelli, dal principiante (io sono circa 1000) al giocatore forte.

Il cuore del progetto sono le **spiegazioni**: ogni mossa delle linee che studio deve essere spiegata in modo efficace, esauriente e coinvolgente, con il tono dei migliori divulgatori di scacchi (chiaro, diretto, con ritmo, a volte ironico). Ci ispiriamo al loro stile, ma senza copiarne i contenuti e senza usarne nomi o personaggi.

## 2. Principi non negoziabili
1. **Niente inventato.** Ogni mossa, valutazione, statistica e spiegazione viene da dati reali (Lichess, Stockfish). Se un dato manca, l'app lo dice. Le fonti restano nei dati e nei riepiloghi per me, non compaiono nell'app.
2. **Si studia solo ciò che serve davvero.** Le mosse dell'avversario da preparare sono quelle che si giocano spesso alla mia fascia di rating, **errori compresi**, ma solo se prepararle è utile. Una mossa entra nel repertorio se è **frequente** e se la risposta mi insegna qualcosa: un vantaggio chiaro secondo Stockfish, una tattica che ricorre spesso, una trappola da evitare. Le mosse rare e sconclusionate non si imparano a memoria. Le linee si fermano quando la probabilità di arrivare a quella posizione nelle mie partite diventa troppo bassa (**copertura**), non a una profondità fissa. Quando l'avversario esce dal repertorio, l'app me lo dice e mi guida con i principi dell'apertura e con il suggerimento del motore. Le mie risposte, e soprattutto quelle che puniscono un errore, sono sempre **la mossa migliore secondo Stockfish**.
3. **Le mie mosse sono coerenti.** Nel mio repertorio c'è una sola mossa per posizione, scelta tra quelle che Stockfish considera buone (vicine alla migliore; soglia indicativa 0,3 pedoni, da rendere configurabile). Così il repertorio resta coerente e si ricorda meglio.
4. **Per tutti i livelli.** All'inizio l'app mi chiede il livello, che posso cambiare quando voglio. Il livello decide quali mosse dell'avversario preparare (frequenze filtrate per fascia di rating), quanto sono lunghe le linee e quanto sono profonde le spiegazioni. Ai livelli più bassi l'app punta sui **fondamenti**: obiettivi e principi dell'apertura, linee brevi, le trappole più frequenti da evitare e da sfruttare, puzzle sui pezzi lasciati indifesi. Ai livelli alti punta sulla teoria.

## 3. Cosa deve fare la prima versione
### 3.1 Esplora
- Tutte le aperture con nome e codice ECO, una ricerca per nome e una navigazione per prima mossa (1.e4, 1.d4, ...).
- Per ogni posizione: le mosse giocate più spesso alla fascia di rating scelta, la valutazione e una spiegazione.

### 3.2 Il mio repertorio
- Costruisco un repertorio con il bianco e uno con il nero, scegliendo le aperture.
- L'app propone **repertori di partenza per fascia di livello**, scelti con criteri misurabili sui dati e mai inventati: solidità secondo Stockfish, popolarità a quella fascia e **carico di teoria**, cioè quante posizioni servono per coprire la maggior parte delle mie partite.
- Per ogni colore almeno due proposte: un **sistema** con poca teoria (per esempio il sistema di Londra) e un'apertura più **classica e tattica**, con pro e contro spiegati. Scelgo io.
- Ogni apertura ha una scheda **"obiettivo e piani"**, ricavata dalle mosse e dalle strutture più frequenti nelle partite dei Maestri in quell'apertura.
- Le linee vanno avanti finché la copertura è significativa (vedi sezione 2, punto 2) o fino a una profondità massima configurabile.

### 3.3 Allenamento
- Allenamento mossa per mossa: l'app gioca le mosse dell'avversario e io devo trovare la mia.
- **Ripetizione dilazionata:** ripasso ogni mossa poco prima di dimenticarla, con una coda giornaliera di ripasso.
- Quando sbaglio, l'app mi mostra **sulla scacchiera** perché la mia mossa è peggiore: la confutazione calcolata da Stockfish, integrato nell'app, e una spiegazione basata su quella linea. Poi mi mostra la mossa giusta e il suo perché.
- Statistiche dei progressi: linee imparate, linee da ripassare, errori frequenti.

### 3.4 Spiegazioni
- Due livelli che scelgo io: **base** (l'idea, la minaccia, il piano) e **approfondita** (alternative, valutazioni, linee concrete).
- **Spiegazioni scritte con cura** per le linee principali delle aperture più popolari e dei repertori proposti. Per tutto il resto, **spiegazioni automatiche** generate dall'analisi del motore.
- Ogni spiegazione cita solo mosse legali e giudizi confermati dal motore.
- I **principi dell'apertura** (sviluppo, centro, sicurezza del re e simili) sono un elenco fisso, scritto una volta e approvato da me. L'app li applica alle posizioni solo con controlli calcolabili, per esempio quanti pezzi ho sviluppato o chi controlla il centro.

### 3.5 Puzzle
- Puzzle tattici dall'archivio di Lichess, filtrabili per **apertura** (soprattutto quelle del mio repertorio) e per **difficoltà**.
- Sbagliando un puzzle vedo la soluzione con una spiegazione.

### 3.6 Progressi e dati
- I progressi restano sul dispositivo (niente account nella prima versione).
- Esportazione e importazione del backup con un tocco, e un promemoria settimanale per farlo.
- L'app chiede al browser l'archiviazione persistente e mi invita a installarla sulla schermata Home.
- Il formato dei dati è pensato per una futura sincronizzazione tra dispositivi.

### 3.7 Corso di fondamenti
Un corso interattivo che spiega come funzionano gli scacchi, a moduli progressivi:
1. **Basi:** movimento dei pezzi, valore dei pezzi, scacco, matto e stallo, matti elementari.
2. **Tattica:** pezzi indifesi, forchetta, inchiodatura, infilata, attacco di scoperta, matti tipici.
3. **Principi:** principi dell'apertura, piani semplici, finali elementari.

Ogni lezione ha una breve spiegazione del concetto, esempi interattivi sulla scacchiera ed esercizi presi dai puzzle di Lichess classificati per quel tema e adatti al mio livello. Il corso è originale: ci si può ispirare all'impostazione dei migliori libri e corsi per principianti, ma senza copiarne contenuti o struttura. I testi dei concetti li approvo io prima della pubblicazione. Ogni esempio sulla scacchiera passa dal validatore.

### 3.8 Generale
- È **un sito** che si apre da qualsiasi browser, sul PC senza installare nulla, e che sul telefono si può anche installare come app (PWA). È lo stesso prodotto, con un solo indirizzo.
- Funziona **offline** dopo il primo caricamento.
- Scacchiera comoda sul telefono: mosse con tocco (casella di partenza e casella di arrivo) e con trascinamento, suoni opzionali, scacchiera girata quando gioco con il nero.
- Tema chiaro e scuro.
- Pagina "Crediti e licenze" nelle impostazioni.

## 4. Seconda fase (dopo che ho provato la prima versione)
Serie di giorni consecutivi e obiettivi giornalieri · "linea del giorno" · sfida a tempo · mappa dei miei errori più frequenti · "indovina la mossa" dalle partite dei Maestri.

## 5. Fuori dalla prima versione
Account e sincronizzazione automatica, gioco online contro altre persone, intelligenza artificiale dentro l'app che richieda chiavi o costi.

## 6. Quando è finita
La prima versione è finita quando tutte le funzioni del punto 3 funzionano su telefono, tablet e PC, senza errori nella console, anche offline. Il validatore deve confermare il 100% dei contenuti scacchistici, Lighthouse deve dare almeno 90 a prestazioni e accessibilità su mobile, e il collaudo finale del qa-tester non deve avere problemi aperti. Poi apro la pull request, provo l'app e iniziamo la rifinitura.
