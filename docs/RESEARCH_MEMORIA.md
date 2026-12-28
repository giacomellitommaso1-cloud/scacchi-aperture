# Ricerca: come far memorizzare le aperture

Researcher, 2026-12-28. Domanda dell'utente: il sistema di memorizzazione "non è funzionale" (non ha detto cosa); propone anche un test iniziale sul "cervello" di chi usa l'app.

**Legenda.** **[FATTO]** letto nel codice o nella documentazione. **[ESTRATTO]** studio di cui ho letto solo il riassunto restituito dal motore di ricerca, non il testo: da ricontrollare prima di citare numeri. **[INDIZIO]** blog, forum, recensioni, pagine di venditori. **[STIMA]** ricavato da me, con il metodo. **[IPOTESI]** non verificato. **[OPINIONE]** giudizio mio.

**Limiti.** Non raggiungibili: `chessbook.com`, `wiki.chessbook.com`, `listudy.org`, `www.nickplayschess.com` (fuori dai domini consentiti); blog e forum di Lichess rispondevano 403; la ricerca non accede a Reddit. Le lamentele degli utenti raccolte sono quindi **poche e indirette**. Non ho trovato nessuno studio controllato sulla ripetizione dilazionata per le aperture di scacchi.

---

## A. Come fanno le altre app

| App | Unità di ripasso | Primo apprendimento, errori, contesto | Grado |
|---|---|---|---|
| Chessable (MoveTrainer) | La mossa ha un suo timer; si studia dentro una variante | Mostra la mossa e la fa rigiocare; sbagliata, torna al primo gradino. Scala riportata: 4 ore, 1 giorno, 3 giorni, 1 settimana... Si può rifare la linea dalla mossa 1 o dal punto di diramazione | [INDIZIO] ([assistenza](https://support.chess.com/en/articles/10319267-when-will-the-variations-be-ready-for-my-review), [blog utente](https://lichess.org/@/mainsequence/blog/how-to-use-chessable-when-studying-openings/o1tKSyfA), [recensione](https://chessentials.com/chessable-honest-review/)) |
| Chessbook | Singola mossa, algoritmo FSRS; la stessa posizione conta una volta sola | Errore = torna prima. Segnala i buchi del repertorio con la loro copertura | [INDIZIO] ([wiki](https://wiki.chessbook.com/spaced-repetition), [App Store](https://apps.apple.com/us/app/chessbook-master-openings/id6466343415)) |
| Chessreps | Linea intera | Si rigiocano tutte le proprie mosse; un errore in fondo riprogramma tutta la linea | [INDIZIO], lo dice un [concorrente](https://chessbook.com/blog/chessbook-vs-chessreps) |
| Listudy | Mossa con punteggio 0-5, allenata giocando linee | Parte dall'inizio del capitolo (o salta le mosse già imparate fino alla diramazione); avversario scelto a caso con pesi; errore = mossa annullata e punteggio a 0; frecce di aiuto finché il punteggio è basso, poi spariscono | [FATTO] ([codice](https://github.com/ArneVogel/listudy/blob/master/assets/js/study.js)) |
| Chessdriller (studi Lichess; repository archiviato) | Singola mossa | Costruisce una linea che concatena più mosse dovute e prosegue fino in fondo anche con mosse non dovute | [FATTO] ([codice](https://github.com/gtim/chessdriller/blob/main/src/lib/scheduler.ts)) |
| Chess Position Trainer | Posizione | Si può far mostrare la linea prima della prova; utenti: non più aggiornato | [INDIZIO] ([forum](https://www.chess.com/forum/view/general/what-will-replace-chess-position-trainer)) |
| Chess Tempo | Linea/posizione | Se la mossa è di un'altra linea valida del repertorio, lo dice invece di contarla errore | [INDIZIO] (risultato di ricerca, non letto) |
| Chess.com (Practice, ex Drills) | Partita contro il motore dalla posizione | Per un concorrente manca una ripetizione dilazionata completa | [INDIZIO] ([assistenza](https://support.chess.com/en/articles/8724749-what-is-practice-on-chess-com), [confronto](https://www.chessreps.com/compare)) |
| Noctie | Schede dagli errori delle proprie partite | Si gioca contro un bot che imita le mosse umane del proprio livello | [INDIZIO] ([sito](https://noctie.ai/)); un [recensore](https://www.chesspivot.com/en/reviews/noctie-ai) non trova ripetizione sulle aperture |
| Lichess (studi) | Nessun allenatore ufficiale a ripetizione dilazionata | Gli utenti usano strumenti esterni | [IPOTESI] sull'assenza ([Chessdriller](https://github.com/gtim/chessdriller) esiste per questo) |

### Lamentele e lodi (tutte [INDIZIO])
- **Coda che si accumula** e porta a smettere, soprattutto con più repertori insieme o dopo alcuni giorni ([blog](https://lichess.org/@/mainsequence/blog/how-to-use-chessable-when-studying-openings/o1tKSyfA), [recensione](https://mychessplan.com/chessable-review-adult-improvers/)).
- **Punizione percepita:** un errore riporta una mossa da settimane a poche ore ([blog](https://www.nickplayschess.com/p/i-changed-how-i-use-chessable)).
- **Introduzione debole:** una recensione lamenta che la mossa nuova viene chiesta a metà posizione invece di mostrare prima la sequenza ([App Store](https://apps.apple.com/us/app/chessable-study-chess-smarter/id1523279049?see-all=reviews&platform=ipad)).
- **Ripetere la linea a memoria** rende prevedibili le mosse dell'avversario e non allena le risposte flessibili ([forum Lichess](https://lichess.org/forum/general-chess-discussion/how-to-memorize-opening-lines)).
- **Ripetere da capo mosse già note** annoia (critica di Chessbook al metodo "linea intera", [blog](https://chessbook.com/blog/chessbook-vs-chessreps)).
- **Si impara cosa giocare, non perché** ([recensione](https://chessdrive.io/blog/chessable-review-and-alternatives)).
- **Lodi:** copertura e buchi ben visibili, programmazione automatica, esercizi piacevoli (Chessbook, [App Store](https://apps.apple.com/gb/app/6466343415?see-all=reviews&platform=iphone)).

Lettura: **non c'è accordo** tra "mossa singola" e "linea intera". La prima è efficiente ma spezza il filo; la seconda dà il filo ma fa ripetere il già noto. Più app combinano le due (Listudy, Chessdriller).

## B. Che cosa dice la ricerca

Quasi tutto viene da parole, testi e materie scolastiche, **non da sequenze di mosse**: il passaggio agli scacchi è [IPOTESI].

| Tema | Risultato | Fonte |
|---|---|---|
| Richiamo (provare a ricordare) | Batte la rilettura nei test a distanza di giorni; meta-analisi di Rowland circa d = 0,5 | [ESTRATTO] [Roediger e Karpicke 2006](https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf), [Rowland 2014](https://pubmed.ncbi.nlm.nih.gov/25150680/) |
| Ripasso distribuito | Insieme al richiamo, la tecnica con la valutazione più alta; l'intervallo utile cresce con il tempo per cui si vuole ricordare (circa 10-20%) | [ESTRATTO] [Dunlosky 2013](https://www.aft.org/ae/fall2013/dunlosky), [Cepeda 2006](https://pubmed.ncbi.nlm.nih.gov/16719566/) |
| Riapprendimento successivo (richiamare fino a riuscire, poi di nuovo in altre sedute) | Buoni risultati; in un confronto del 2018 il vantaggio a una settimana era piccolo (d = 0,28) | [ESTRATTO] [rassegna](https://www.apa.org/pubs/journals/features/stl-0000024.pdf), [Rawson e Dunlosky](https://link.springer.com/article/10.3758/s13421-016-0606-y) |
| Interleaving (mescolare) | g = 0,42 in media; più utile per distinguere cose simili; effetto variabile, non studiato sulle sequenze da ripetere | [ESTRATTO] [Brunmair e Richter 2019](https://pubmed.ncbi.nlm.nih.gov/31556629/) |
| Spiegare a sé stessi | Utile quando sollecitato (64 studi); il valore medio complessivo non l'ho verificato (sottogruppi 0,40-0,70) | [ESTRATTO] [Bisra 2018](https://doi.org/10.1007/s10648-018-9434-x), [tabella TUM](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/09/KR_25_ENG_Table.pdf) |
| Sbagliare e poi vedere la risposta | Un tentativo fallito seguito da correzione può aiutare; il ritardo nel dare la risposta può annullare il vantaggio | [ESTRATTO] [studio](https://pmc.ncbi.nlm.nih.gov/articles/PMC8440464) |
| Chunk e template negli scacchi | I forti riconoscono gruppi e schemi di pezzi. Lo studio originale del 1973 aveva tre soli giocatori; la teoria dei template lo estende | [ESTRATTO] [rassegna](https://bura.brunel.ac.uk/bitstream/2438/815/1/FullText.pdf), [Gobet e Simon 1996](https://link.springer.com/content/pdf/10.3758%2FBF03200937.pdf) |
| Conoscenza delle sequenze di apertura | I più forti conoscono più mosse (76.562 partite; stima di circa 100.000 mosse per un maestro). È una correlazione: non dice come insegnarle a un 1000 | [ESTRATTO] [Chassy e Gobet 2011](https://pmc.ncbi.nlm.nih.gov/articles/PMC3217924) |
| Linea intera o pezzi | Nessuna differenza significativa in media (abilità motorie, pochi studi); per i compiti in serie si suggerisce di aggiungere un pezzo alla volta | [ESTRATTO] [Fontana 2009](https://www.pubmed.gov/20038005/) |
| Ritorno al contesto | Effetto piccolo ma reale (d = 0,28), ma riguarda l'ambiente fisico, non le mosse precedenti | [ESTRATTO] [Smith e Vela](https://doi.org/10.3758%2FBF03196157) |

Non ho trovato nulla di affidabile su "richiamare la sequenza o la posizione isolata" per le mosse di scacchi. **[IPOTESI]**: chi si allena solo su posizioni isolate impara "dalla posizione alla mossa" (utile in partita) ma fatica a ricostruire come ci si arriva; in partita servono entrambe.

## C. Il test iniziale sul "cervello"

**Che cosa non è dimostrato.**
- **Stili di apprendimento** (visivo, uditivo...): per Pashler e colleghi 2008 (riassunto nella meta-analisi qui sotto, l'originale non l'ho letto) mancano prove adeguate che adattare l'insegnamento allo stile serva. Una [meta-analisi 2024](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2024.1428732/full) trova un vantaggio piccolo (g = 0,31), ma solo nel 26% delle misure con l'incrocio che servirebbe, e gli autori sconsigliano di adottarlo; una [rassegna 2025](https://link.springer.com/article/10.1007/s10648-025-10002-w) trova un effetto quasi nullo (d = 0,04). [ESTRATTO]
- **Memoria di lavoro:** allenarla non migliora altre capacità ([Melby-Lervåg 2016](https://discovery.ucl.ac.uk/id/eprint/10120081/), [ESTRATTO]); il trasferimento lontano da scacchi o musica è debole o assente ([Sala e Gobet 2017](https://researchonline.lse.ac.uk/id/eprint/102204/), [ESTRATTO]). Non ho trovato prove che un punteggio di memoria di lavoro permetta di scegliere un programma di studio delle aperture. **[IPOTESI]** che non lo permetta.
- **Velocità di oblio "della persona":** è stabile nel tempo per lo stesso materiale ma **cambia da un materiale all'altro** ([Sense 2016](https://pubmed.ncbi.nlm.nih.gov/26748838/), 67 studenti, [ESTRATTO]). Un test con parole o figure non direbbe quanto presto si dimenticano le mosse.

**Che cosa è dimostrato.** Conta ciò che si sa già: chi parte con poche conoscenze impara meglio con più guida (d = 0,505; l'effetto opposto sugli esperti è più debole) ([Tetzlaff 2025](https://www.pedocs.de/frontdoor.php?la=en&source_opus=34113&nr=1&anker=start&zeitschriftentitel=Learning+and+instruction&zeitschriftenjahr=2025&zeitschriftenband=98), 60 studi, [ESTRATTO]).

**Che cosa si può misurare in modo onesto.**
- Tempo disponibile e giorni alla settimana (dichiarati), colore, aperture già giocate.
- Conoscenze di partenza: far giocare alcune posizioni del repertorio scelto; quelle già note saltano la presentazione. Costo basso, solo dati già presenti.
- Forza tattica con alcuni puzzle a rating: è una stima grossolana con pochi puzzle ([IPOTESI]; non ho verificato quanti ne servano) e **non** misura come si impara.
- Oblio reale sulle mosse: viene dai ripassi stessi. FSRS funziona dall'inizio con i parametri predefiniti; l'ottimizzatore di Anki non ha più un minimo dalla versione 24.06 ([FAQ](https://docs.ankiweb.net/faqs/frequently-asked-questions-about-fsrs); prima 400 o 1000 ripassi), ma sotto alcune centinaia l'adattamento è meno affidabile ([manuale](https://raw.githubusercontent.com/ankitects/anki-manual/main/src/deck-options.md)). Guadagno misurato su flashcard: log loss 0,362 con parametri predefiniti e 0,340 ottimizzati (FSRS-7, [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark), [FATTO]): previsione un po' migliore, non memoria migliore. Un ottimizzatore nel browser con FSRS-6: **non verificato**.

**[OPINIONE]** Il test così come immaginato non è applicabile in modo onesto (non perché sono scacchi: le basi mancano anche altrove). La versione utile è: 2-3 minuti di domande e posizioni per sapere da dove partire, poi l'app **si adatta a come va** (quante mosse nuove, quanto spesso), dicendolo chiaramente. Da non presentare come "analisi del cervello".

## D. La nostra app oggi e che cosa cambiare

### Come funziona (letto nel codice, [FATTO])
- Posizione nuova: viene **mostrata e subito chiesta** ([sessione.ts](../src/trainer/sessione.ts), `presenta` e `avanti`), e quella risposta è già un voto.
- Non ci sono passi brevi nello stesso giorno (`enable_short_term: false`, [scheduler.ts](../src/core/srs/scheduler.ts)).
- Una scheda = una posizione; le mosse precedenti, **anche le proprie**, le gioca l'app (`Passo.mosse`).
- Le nuove si scelgono per frequenza (`reach`), 10 al giorno ([plan.ts](../src/core/srs/plan.ts)), non per linea. La sessione continua la linea quando può.
- Modi presenti: `impara`, `ripassa`, `piano`. La "gioca la linea" citata in SPEC 2 non è tra questi modi (non ho controllato le schermate).

### Difetti probabili, in ordine di importanza
Tutti **[IPOTESI]** su ciò che infastidisce l'utente: va chiesto a lui.
1. **Il primo apprendimento non prova quasi nulla.** Si ripete ciò che si è visto un secondo prima, e se è giusto il ripasso successivo è tra **3 giorni** [STIMA: parametri FSRS-6 predefiniti e [regole di ts-fsrs 5.4.2](https://github.com/open-spaced-repetition/ts-fsrs/blob/v5.4.2/packages/fsrs/src/impl/long_term_scheduler.ts), non eseguito; suggerimento o secondo tentativo 2 giorni, errore 1]. Nessun richiamo vero nel primo giorno.
2. **Non si impara "un'apertura", ma posizioni sparse.** L'utente non gioca la sequenza dall'inizio; scegliendo per frequenza si salta tra rami.
3. **Manca un traguardo leggibile** (una linea completata, con nome e piano).
4. **Il perché si legge, non si usa:** nessuna domanda obbliga a pensarci.
5. **Carico:** 10 posizioni nuove al giorno possono essere molte per un principiante e creare coda dopo pause ([STIMA] non misurata).
6. **Poco allenamento alle risposte diverse dell'avversario** (una sola deviazione fuori repertorio al giorno).

### Proposte

| # | Proposta | Guadagno atteso | Costo | Evidenza |
|---|---|---|---|---|
| 1 | Primo apprendimento in due tempi: mostra, prova subito (senza voto), richiedi dopo altre posizioni e a fine sessione; il voto FSRS nasce dalla prova ritardata | Meno "già dimenticato" al primo ripasso | Basso (coda di sessione) | Buona in generale (richiamo, riapprendimento), non provata sugli scacchi |
| 2 | Imparare **per linea**: una variante breve alla volta, l'utente gioca tutte le sue mosse dalla 1, aggiungendone una o due per volta. FSRS resta per posizione | Filo logico e senso di "so questa linea" | Medio | Debole (parte/intero: nessuna differenza provata); richiesta d'uso |
| 3 | Ripasso "in contesto": le mosse già sicure si rigiocano velocemente fino a quella dovuta (senza voto), con opzione "solo la posizione" | Ricostruire come ci si arriva | Medio; sessioni più lunghe | Debole [IPOTESI] |
| 4 | Ordine delle nuove: finire una linea prima di aprirne un'altra; meno nuove per difetto (una linea, circa 5 posizioni), da regolare su errori recenti e coda | Meno confusione e meno abbandono | Basso-medio | Lamentele sulla coda [INDIZIO]; il numero 5 è [STIMA] |
| 5 | Una domanda sul perché alla presentazione ("che cosa fa questa mossa?") con risposte generate **solo dai fatti verificati**; anche le risposte sbagliate devono essere dimostrabilmente false | Ricordo agganciato a un'idea | Medio-alto (Regola n.1, validatore) | Moderata (spiegare a sé stessi) |
| 6 | Dopo la linea imparata: "gioca l'apertura", dall'inizio, l'avversario sceglie tra le risposte secondo le frequenze, linee mescolate | Prova vicina alla partita, distinzione tra linee simili | Medio | Moderata per il mescolare, non provata sulle sequenze |
| 7 | Accesso guidato: conoscenze di partenza e tempo disponibile (sezione C); posizioni già note saltano la presentazione | Meno noia all'inizio, programma credibile | Basso-medio | Moderata (conoscenze pregresse) |
| 8 | Dopo alcune centinaia di ripassi, parametri FSRS personali | Intervalli previsti un po' meglio | Medio; fattibilità [IPOTESI] | Misurata solo su flashcard |

**Ordine suggerito [OPINIONE]:** prima 1 e 4 (piccoli), poi 2 e 6, poi 5. La 8 più avanti.

**Prima di cambiare, chiedere all'utente** quale di queste frasi descrive meglio il problema: (a) "dimentico subito", (b) "non capisco dove sono nella partita", (c) "è noioso o ripetitivo", (d) "non capisco perché quella mossa", (e) "troppe cose insieme". Si possono anche misurare sui suoi ripassi: quota di errori al primo ripasso dopo la presentazione (difetto 1).
