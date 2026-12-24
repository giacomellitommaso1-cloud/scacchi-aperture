# Confronto tra Stockfish leggero e completo (V1-064)

## Cosa abbiamo fatto
Abbiamo preso 500 posizioni che nascono da **errori veri**: la mossa è stata giocata dai giocatori delle fasce 1000-1799 (livelli 2 e 3) e, secondo il motore, perde almeno 50 centesimi di pedone (mezzo pedone) rispetto alla mossa migliore. Per ogni posizione abbiamo chiesto la mossa migliore (cioè la "confutazione" dell'errore) a due motori:

- **leggero**: quello che gira nel telefono. Pensa al massimo 2 secondi o fino a profondità 18;
- **completo**: quello che usiamo per preparare i dati. Esamina fino a 1.000.000 di posizioni (nodi); nelle 500 prove ne ha usate 899.418 nella mediana, e la profondità mediana è 21.

Le 500 posizioni sono state scelte a sorte, ma con un seme fisso: rifacendo il calcolo si ottengono le stesse 500. Le posizioni adatte erano 13.659, quindi ne avevamo più del necessario.
Le 500 posizioni sono 500, ma nel file dei dati i conteggi per livello sommano 795 (395 nel livello 2 e 400 nel livello 3): una stessa posizione può comparire in più livelli, quindi quei due numeri non vanno sommati.

## Risultati
- **La mossa migliore coincide nel 90,2% dei casi** (451 su 500). In 49 casi i due motori propongono mosse diverse.
- **Differenza di valutazione:** in media la valutazione del motore leggero differisce da quella del completo di circa 23 centesimi di pedone (la metà dei casi è sotto 12). In **62 casi su 499 (12,4%)** la differenza supera mezzo pedone (50 centesimi).
- **Giudizio opposto:** in 12 casi su 500 (2,4%) un motore dice che sta meglio il Bianco e l'altro che sta meglio il Nero (si conta anche quando uno dei due è quasi in parità).
- **Tempo del motore leggero:** in media meno di 1 secondo (916 millisecondi) per posizione, al massimo 2 secondi. Ha sempre raggiunto la profondità minima richiesta (almeno 16, di solito 18): nessuna "analisi non disponibile".
- Un caso con matto è stato escluso dai conteggi sulle differenze in centesimi di pedone, perché un matto non si misura in pedoni.

## Cosa significa
Il motore leggero basta nella grande maggioranza dei casi: nove volte su dieci trova la stessa mossa del completo, e anche quando sbaglia mossa, spesso la differenza è piccola. Nel 10% dei casi circa può proporre una mossa meno precisa, e in 1 caso su 8 la sua valutazione si discosta di oltre mezzo pedone. Per questo il motore completo, scaricabile come "Analisi più forte", resta utile.

## Attenzione: limiti di questa misura
- Il motore leggero è stato provato **con Node su questo computer, non dentro un browser**, con lo stesso file e le stesse regole del browser. Su un telefono sarà più lento: raggiungerà meno profondità nei 2 secondi, quindi i suoi risultati reali potrebbero essere un po' peggiori di questi. Quel tempo medio (916 ms) è quindi un limite basso, non una misura sul telefono. Una prova su telefono vero non è stata fatta.
- Il "completo" qui non è la verità assoluta: è solo un motore più forte e più profondo.
- Si è guardato un solo modo di misurare la differenza (mossa uguale o no); due mosse diverse possono valere quasi lo stesso.

I numeri precisi, con date, versioni e parametri, sono in `reports/data/confronto-motori.json`.
