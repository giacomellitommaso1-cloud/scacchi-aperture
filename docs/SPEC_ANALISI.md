# SPEC — Analisi delle partite (fase 2)

Richiesta dell'utente (2026-12-28): «colleghi l'account Chess.com o Lichess e il motore, con la spiegazione del maestro, ti dà un'analisi». Estende `SPEC.md` (3.8, 3.10) e completa lo schema 2 di `SPEC_UNICA.md` 4.2. Stile: schermata «Analisi» di `docs/proposte/`.
Segni: **[MISURATO]** il 2026-12-28; **[STIMA]**; **[IPOTESI]**.

## 0. In breve
1. Basta il **nome utente**: nessuna password, nessun accesso. Chi non vuole, incolla il PGN.
2. Si analizza una partita alla volta, sul telefono, in due passate. Per 40 mosse: prima vista in circa 40 s, analisi completa in 1,5-5 minuti (CPU rallentata 4 volte).
3. «Errore» e «Errore grave» si danno per certi solo a profondità 18. Sotto si scrive «provvisorio».
4. Il maestro spiega circa **due errori su tre**; per gli altri mostra la linea e dice «Spiegazione non disponibile».
5. **Da provare prima di costruire (A0):** Chess.com letto da un telefono vero. Da qui un Chrome normale è stato bloccato (1.2).

## 1. Importazione

### 1.1 Fonti

| | Chess.com | Lichess | PGN |
|---|---|---|---|
| Richiesta | `api.chess.com/pub/player/<nome>/games/archives`, poi un mese alla volta dal più recente | `lichess.org/api/games/user/<nome>?max=20&perfType=ultraBullet,bullet,blitz,rapid,classical,correspondence&clocks=true`, `Accept: application/x-ndjson` | testo incollato o file `.pgn` (max 1 MB, prime 50 partite) |
| «Altre partite» | mese precedente | `until=<createdAt dell'ultima − 1>` | — |
| Mosse | dal campo `pgn` | dal campo `moves` | lettore di chess.js |
| Nome inesistente | 404 con JSON | 404 | — |

- Nome: spazi tolti, `^[A-Za-z0-9_-]{2,30}$`, `encodeURIComponent`. Una richiesta alla volta; mai aggiornamenti automatici.
- Ogni `fetch`: `credentials: 'omit'`, `referrerPolicy: 'no-referrer'`, `cache: 'no-store'`, `AbortController` a 20 s.
- **Peso [MISURATO, 138 giocatori presi a caso]:** ultimo mese con 31 partite di mediana (96 KB), 251 al 90° percentile, massimo 617 (2,0 MB). Tempo: mediana 0,3 s, massimo 6,4 s. In 16 casi il mese era vuoto: si passa al precedente, al massimo 6 volte.
- L'elenco resta **in memoria**. Si salva una partita solo quando l'utente la analizza.

### 1.2 Prove di lettura [MISURATO]

| Prova | Chess.com | Lichess |
|---|---|---|
| `curl`, identificativo generico e dichiarato | 200, `access-control-allow-origin: *` | 200, `*` |
| `curl` con il suo identificativo | 403 (DECISIONS) | **404** |
| Chromium senza finestra, identificativo predefinito | illeggibile | **404** |
| Chromium senza finestra, identificativo dichiarato | 200, leggibile | 200, leggibile |
| **Chromium con finestra, identificativo naturale** | **403, verifica anti-bot di Cloudflare** (`cf-mitigated: challenge`), senza CORS: la pagina vede «Failed to fetch» | 200, leggibile |
| Stesso Chromium, indirizzo aperto come pagina | 200 | — |

**Il 404 di Lichess è spiegato.** L'esportazione è pubblica ([specifica](https://github.com/lichess-org/api/blob/96cb4b27d944fe006f2f9043a127c6af7901c4c9/doc/specs/tags/games/api-games-user-username.yaml)), ma il server risponde «non trovato» ai programmi automatici **senza token**: [`Game.scala`](https://github.com/lichess-org/lila/blob/04c1b027cd1e7bd9b38f0c098d0cc099fa07648a/app/controllers/Game.scala#L58) usa [`NoCrawlers`](https://github.com/lichess-org/lila/blob/04c1b027cd1e7bd9b38f0c098d0cc099fa07648a/app/http/CtrlFilters.scala#L123), e l'[elenco](https://github.com/lichess-org/lila/blob/04c1b027cd1e7bd9b38f0c098d0cc099fa07648a/modules/web/src/main/HttpFilter.scala#L80) contiene `curl` e `HeadlessChrome`. Un browser normale non è toccato.

**Il blocco di Chess.com non è spiegato.** Qui il traffico esce da un centro dati e passa da un proxy che rifà la cifratura: due cose che insospettiscono Cloudflare [IPOTESI]. Su un telefono con rete di casa potrebbe funzionare, ma **non è verificato**. Non si cercano modi per aggirare la verifica: se il blocco c'è, si usa il PGN. Decide A0.

### 1.3 Accesso con Lichess (OAuth): non si costruisce ora
L'accesso anonimo basta. Se un giorno si chiudesse, il ripiego è possibile da una pagina statica:
- Lichess accetta client pubblici non registrati, senza segreto, solo PKCE `S256` ([documentazione](https://github.com/lichess-org/api/blob/96cb4b27d944fe006f2f9043a127c6af7901c4c9/doc/specs/lichess-api.yaml#L81)). Nessun permesso (`scope`) per le partite pubbliche.
- `POST /api/token` risponde con CORS `*` e il ritorno `?code=…&state=…` viene servito dal service worker [MISURATO]. L'accesso completo non è stato provato: serve un account.
- `code_verifier` e `state` in `sessionStorage`; token solo in memoria, revocato (`DELETE /api/token`) a fine importazione. Il token dura circa un anno: mai salvarlo.

### 1.4 Casi particolari

| Caso | Comportamento |
|---|---|
| Varianti (`rules` diverso da `chess`; `variant` diverso da `standard`; PGN con `Variant` o `FEN`) | non in elenco: «[n] partite con regole diverse non sono mostrate». Nel campione 16 su 11.148 |
| Doppioni | `id` = sito + codice della partita; per il PGN, SHA-256 di mosse, data e risultato. Già salvata → si apre quella |
| Partita non finita (`*`) | da Chess.com e Lichess non arriva; da PGN si analizza, senza risultato |
| Meno di 10 semimosse | in elenco, ma «Troppo corta da analizzare» |
| PGN rovinato | non si salva nulla: «Non riesco a leggere la partita [n]». Commenti e varianti si ignorano |
| Colore | dal nome utente; per il PGN si chiede «Con quale colore giocavi?» |
| 404 | «Non trovo questo nome su [sito]. Controlla come è scritto.» |
| 429 | attesa di 60 s con conto alla rovescia, poi solo a richiesta |
| Senza rete | «Serve internet per cercare le partite. Quelle già salvate si aprono lo stesso.» |
| Errore di rete con `navigator.onLine` vero (anche il blocco di 1.2) | «[Sito] non risponde all'app. Puoi incollare la partita (PGN).» con il pulsante |

### 1.5 Content-Security-Policy e service worker
- GitHub Pages non permette intestazioni: la regola sta in un `<meta>`, **aggiunto solo nella build** da un plugin di Vite che calcola l'hash dello script del tema.
```
default-src 'self'; script-src 'self' 'wasm-unsafe-eval' 'sha256-…'; style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:; connect-src 'self' https://api.chess.com https://lichess.org;
worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'
```
- Provata su una copia di `dist` [MISURATO]: app, service worker e motore leggero partono con zero violazioni; un dominio diverso è bloccato. L'app era ferma al primo avvio: le altre schermate e il motore completo vanno provati in A2.
- Il `<meta>` non vale dentro i Worker: il motore non ne è limitato, e non fa richieste esterne.
- Il service worker non intercetta né salva le richieste esterne: 0 voci in cache dopo le letture [MISURATO]. Nessuna modifica a Workbox.

## 2. Analisi sul dispositivo

### 2.1 Strategia
0. **Apertura già pronta:** se la posizione è in `pos/` con profondità >= 18 si usa quella. Nel campione le prime 4-14 semimosse (mediana 8).
1. **Passata veloce:** tutte le altre posizioni, 500 ms, `minDepth` 8. Poi grafico, elenco e «Controllo i momenti importanti».
2. **Passata approfondita:** la posizione prima e quella dopo ogni mossa in cui le probabilità di vittoria calano di almeno 0,1 (scala di 3.1) o compare o sparisce un matto. Profondità 18, massimo 8 s. Prima le mosse dell'utente, dal calo più grande.
3. Le posizioni di matto o stallo non vanno al motore: le decide chess.js.

- **Regola del confronto:** un giudizio confronta sempre due analisi dello **stesso motore**. Sul confine tra dati pronti e motore leggero si rianalizza anche la posizione prima.
- `src/engine` non cambia: bastano le opzioni di `analizza`. Si chiede una posizione alla volta. Con «Analisi più forte» attiva si usa il completo, con gli stessi tempi.
- **Interrompere e riprendere:** «Ferma», uscita dalla schermata o app nascosta → `annulla()`. Si salva ogni 5 posizioni e a ogni pausa; riprendere significa fare ciò che manca. Se cambia il motore, si riparte dalla passata 1. Nessuna analisi in sottofondo.
- **Limite:** il motore riceve la posizione, non la storia, quindi non vede la patta per ripetizione. Se la partita finisce così, l'ultima mossa non si giudica.

### 2.2 Misure
**Metodo.** 10 partite vere di Chess.com tra giocatori da 900 a 1100, rapid e blitz (766 semimosse); 8 analizzate con il motore leggero (571 giudizi). Motore in Chromium, limitato dal sistema operativo a un quarto di CPU: il rallentamento di Chrome non arriva ai Worker (SPEC 3.10.5). Riferimento: Stockfish completo in Node, almeno 1 M nodi, profondità minima 18, mediana 22.
**Disturbo:** altri agenti al lavoro (carico 1,7-8 su 4 CPU). La velocità è rimasta stabile: 116.000 nodi al secondo, 99.000-131.000 tra 10° e 90° percentile. Tempi utilizzabili, ma un telefono vero può essere diverso [IPOTESI].

| Motore leggero, tempo per posizione | Profondità mediana | Posizioni >= 18 | Giudizi uguali al riferimento | «Errore» o «grave» confermati | Errori del riferimento trovati |
|---|---|---|---|---|---|
| 250 ms | 13 | 0% | 84% | 58 su 70 (83%) | 58 su 74 |
| 500 ms | 14 | 1% | 85% | 58 su 69 (84%) | 58 su 74 |
| 2 s | 16 | 21% | 87% | 65 su 71 (92%) | 65 su 74 |
| 3 s | 18 | 50% | 90% | 63 su 66 (95%) | 63 su 74 |
| **500 ms + profondità 18 sui punti critici** | 15 | 40% | 89% | **61 su 61 (100%)** | 61 su 74 (82%) |

«Confermato» = per il riferimento è almeno un «Errore».

**Tempo della strategia scelta**, riportato a 40 mosse (80 semimosse), sulle 8 partite: passata veloce 26-41 s; totale **84-312 s, mediana 129 s, media 149 s**. Posizioni critiche: 12-51 per partita. Profondità 18 raggiunta in 215 casi su 217, mediana 3,5 s, 93% entro 8 s. (Le misure hanno un tetto di 12 s; con 8 s il totale scende di poco.) Metà delle mosse critiche è dell'avversario (82 mie su 160): il pulsante «Solo le mie mosse» dimezza circa la seconda passata [STIMA].

**Motore completo nel browser**, 3 partite, 2 s per posizione: profondità 15, 61.000 nodi al secondo, avvio 5,4 s (leggero 1,2 s). Giudizi uguali 93% contro 84% del leggero; errori confermati 35 su 35 contro 31 su 34. È favorito dal confronto, perché il riferimento è lo stesso motore.

## 3. Giudizi e precisione

### 3.1 Formule (pubbliche, di Lichess)
- **Probabilità di vittoria**, da −1 a +1: `2 / (1 + exp(−0,00368208 · cp)) − 1`, con `cp` limitato a ±1000; matto = ±1000 ([scalachess](https://github.com/lichess-org/scalachess/blob/952c5271103a0fdc26f3e320c3278aa5fea375d2/core/src/main/scala/eval.scala#L108), MIT).
- **Calo** = prima − dopo, dal lato di chi muove. Soglie 0,1 / 0,2 / 0,3 e casi del matto: [`Advice.scala`](https://github.com/lichess-org/lila/blob/04c1b027cd1e7bd9b38f0c098d0cc099fa07648a/modules/tree/src/main/Advice.scala).
- **Precisione** di una mossa (con `d` = calo in punti percentuali, cioè 50 volte il calo): `103,1668 · exp(−0,04354 · d) − 3,1669 + 1`, tra 0 e 100. Della partita: media tra media pesata sulla variabilità e media armonica ([`AccuracyPercent.scala`](https://github.com/lichess-org/lila/blob/04c1b027cd1e7bd9b38f0c098d0cc099fa07648a/modules/analyse/src/main/AccuracyPercent.scala)).
- lila è AGPL-3.0: si riscrive il calcolo in `core/analisi`, non si copia il codice; voce in `LICENSES.md`. Nessuna formula, sigla o nome attribuito a Chess.com; il suo campo `accuracies` non si legge.

| Giudizio | Regola | Segno |
|---|---|---|
| Mossa del repertorio | è la mia mossa nel mio albero; sostituisce «Ottima» e «Buona» | libro |
| Ottima | calo < 0,04 (scelta nostra) | ★ |
| Buona | da 0,04 a 0,1 | — |
| Imprecisione | da 0,1 | ?! |
| Errore | da 0,2 | ? |
| Errore grave | da 0,3, o matto concesso o mancato secondo `Advice.scala` | ?? |
| Unica mossa | una sola mossa legale: nessun giudizio (15 su 766) | — |

### 3.2 Certo o provvisorio (Regola n.1)
- **Certo:** entrambe le posizioni a profondità >= 18 (o matto sulla scacchiera), stesso motore.
- **Provvisorio:** tutto il resto. Fino alla seconda passata un errore è «Da controllare»; se non arriva a 18 resta «Errore (provvisorio)», con segno vuoto e non pieno.
- **Perché 18 basta per gli errori:** a quella profondità il leggero ha confermato 60 errori su 60. Il campione è piccolo: fino a circa il 5% di sbagli resta possibile. Sotto 18, a 500 ms, ne sbagliava 11 su 69.
- **Perché non basta per le imprecisioni:** a profondità 18 confermate 36 su 49 (73%). Si chiamano sempre «Possibile imprecisione», non entrano negli esercizi e non hanno spiegazione propria.
- «Ottima» e «Buona» restano provvisorie, con una nota sola in fondo. Per il riferimento 387 «Ottime» su 389 non erano nemmeno imprecisioni.
- **Errori non visti:** 13 su 74 (18%). Mai scrivere «nessun errore»: si scrive «Non ho trovato errori».
- **Precisione:** scarto medio dal riferimento 3,0 punti, massimo 8,8 (16 valori). Si mostra «circa 72», senza decimali. Manca se manca anche una sola posizione.
- **Ripetibilità del riferimento:** con 4 M nodi, 20 giudizi uguali su 21. Campione minimo: la prova è stata interrotta.

## 4. Spiegazioni del maestro
Stesso codice dell'allenamento (`spiegaConfutazione`, `dalVivo: true`): solo fatti ricontrollati da `verify`, nessun testo nuovo libero.

| Caso | Fatti usati | Che cosa si può dire | Sui 101 errori del riferimento |
|---|---|---|---|
| Materiale perso | `materiale`, punizione lungo la linea | «il Bianco vince una torre» | 38 |
| Pezzo indifeso o non ripreso | `statico` + presa alla prima mossa | «Il cavallo in f5 è indifeso e viene preso» | 21 |
| …già attaccato e indifeso prima | lo stesso `statico`, prima e dopo | «Era già attaccato prima della tua mossa» | 9 (compresi nei 21) |
| Guadagno mancato | `materiale` dalla posizione prima | «Con [mossa] vincevi un alfiere» | 19 |
| Matto concesso | `matto` dopo la mossa | «Il Nero può dare matto in due mosse» | 6 |
| Matto mancato | `matto` prima della mossa, non dopo | «Qui avevi matto in tre mosse» | 5 |
| **Nessuno di questi** | — | «Per il motore era più forte [mossa]» e la linea | **35 (35%)** |

I casi si sovrappongono. Con il motore leggero a profondità 18: 21 senza motivo su 61 (34%).

- **Oggi il generatore scrive sempre qualcosa** (101 su 101), ma in un terzo dei casi dice solo la risposta migliore e la valutazione. È vero, ma non spiega l'errore. Serve quindi una funzione nuova, `motivoConcreto(fatti)`: se è vuota, si mostra «Per il motore era più forte [mossa].» e in «Di più» la linea con «Non ho un motivo sicuro da spiegarti.» (cambiato il 2026-12-31)
- **Da aggiungere:** guadagno e matto mancati (tipo `occasione`, solo dal vivo) e «era già attaccato». Ognuno con la sua verifica.
- **«Minaccia ignorata»** si dice solo nella forma «era già attaccato e indifeso». Le altre minacce richiedono un'analisi a tratto invertito, che qui non c'è.
- **«La mossa migliore»** diventa «per il motore era più forte»: a profondità 18 il leggero sceglie la stessa mossa del completo nel 75% dei casi.
- **Matti lunghi:** oggi può uscire «matto in dieci mosse». Oltre `TACTIC_GAIN.mateMoves` (5) si dice solo «vantaggio decisivo».
- **Apertura:** se la posizione è nei dati, spiegazione e confutazione già pubblicate vengono prima di quelle dal vivo (4 errori su 101).
- Solo errori **certi** hanno la spiegazione. Il maestro parla delle mosse dell'utente; per l'avversario solo «Qui il tuo avversario ha sbagliato: potevi [linea]», se il fatto c'è.

## 5. Collegamenti con lo studio

### 5.1 Prima mossa fuori dal repertorio (`trainer/uscita.ts`, pura)
Si scorre la partita cercando ogni posizione negli alberi scelti del mio colore, per chiave: una trasposizione rientra da sola. Vale l'ultima posizione presente nell'albero.
- **Mossa mia:** «Alla mossa [n] nel tuo repertorio giochi [mossa]». Primario **«Allena questa posizione»** → `#/allenamento?modo=ripassa&scheda=<cardId>`, che esiste già. Se la scheda non c'è ancora: «Impara questa linea».
- **Mossa dell'avversario:** «Il tuo avversario è uscito dalle linee preparate con [mossa]». Se la posizione è nei dati, link a Posizione; altrimenti «Analisi non disponibile».
- **Linea finita** per entrambi: «Hai seguito la tua linea fino alla fine.» Nessun repertorio per quel colore: il riquadro non compare.
- L'analisi non scrive mai in `cards` o `reviews`: una partita non è un ripasso.

### 5.2 I miei errori come esercizi
- A fine analisi: «Vuoi allenare questi [n] errori?». Al massimo 3 per partita, solo **miei**, «Errore grave» **certi**; prima quelli con motivo concreto, poi il calo più grande (cambiato il 2026-12-31). Mai automatico.
- Esercizio: la posizione prima dell'errore, «Trova una mossa migliore». La prima scelta del motore è giusta subito. Un'altra mossa si analizza dal vivo a profondità 18: calo < 0,1 → «Va bene anche questa»; altrimenti sbagliata; se non si arriva a 18 → «Non riesco a giudicarla», senza voto.
- Ripasso con lo `Scheduler` di `core/srs`, in un archivio separato (stessa posizione e colore = un solo esercizio). In Oggi una voce sola, «I tuoi errori», massimo 5 al giorno, fuori dal conteggio delle mosse nuove.

## 6. Dati, privacy, backup

### 6.1 Campi per lo schema 2 (conferma e correzioni a SPEC_UNICA 4.2)
```ts
interface ImportedGame extends UserBase {          // archivio `games`, chiave id, indice playedAt
  id: string;                                      // "chesscom:<codice>" · "lichess:<codice>" · "pgn:<sha256>"
  source: 'chesscom' | 'lichess' | 'pgn'; url?: string; playedAt?: string;
  myColor: Color;                                  // obbligatorio
  myElo?: number; oppElo?: number;                 // al posto di white, black, whiteElo, blackElo
  result: '1-0' | '0-1' | '1/2-1/2' | '*'; ending?: string;
  speed?: string; timeControl?: string; moves: string[]; clocksMs?: number[];
}                                                  // startFen tolto: solo posizione iniziale
interface GameAnalysis {                           // archivio `analyses`, chiave gameId, indice analyzedAt
  gameId: string; formatVersion: number; engine: string; analyzedAt: string; complete: boolean;
  positions: { ply: number; pass: 0 | 1 | 2; eval: Evaluation }[];   // pass 0 = dati dell'app
}
interface Mistake extends UserBase {               // archivio `mistakes` (nuovo), chiave id, indice due
  id: string;                                      // "<colore>:<chiave di posizione>"
  gameId: string; ply: number; playedUci: string;
  before: Evaluation; after: Evaluation;           // entrambe a profondità >= 18, stesso src
  due: string; stability: number; difficulty: number; elapsed_days: number; scheduled_days: number;
  reps: number; lapses: number; state: 0 | 1 | 2 | 3; last_review?: string; suspended: boolean;
}
```
- `answers.kind`: + `'errori'` (`ref` = id della partita, `item` = id dell'esercizio). `meta.accounts?: { chesscom?: string; lichess?: string }`: confermato.
- Giudizi, precisione e spiegazioni **non si salvano**: si ricalcolano dalle valutazioni.
- **Backup:** `games` e `mistakes` sì, `analyses` e `meta` no. Dopo un'importazione la partita c'è e si può rianalizzare; gli esercizi funzionano subito.

### 6.2 Dimensioni
Analisi: 8-15 KB per partita [MISURATO, JSON]. Partita: circa 1-2 KB con gli orologi [STIMA]. Si tengono le ultime **100 analisi** (circa 1,2 MB); le più vecchie si cancellano da sole, partite ed esercizi restano.

### 6.3 Privacy
- Il nome utente va solo al sito scelto e resta in `meta`. Nessun server nostro. Come per ogni pagina web, quel sito vede l'indirizzo di rete del telefono.
- I nomi dei giocatori si vedono nell'elenco scaricato ma **non si salvano**. Restano data, punteggi e indirizzo della partita, che aperto mostra i nomi: va detto nella nota.
- Nota sotto il campo: «Il nome serve solo a chiedere le tue partite pubbliche a [sito]. L'analisi avviene su questo dispositivo.»
- «Elimina partita» e «Elimina tutte le partite e i nomi»: cancellazione **vera**, non logica. Gli esercizi si tolgono con la partita, dopo una conferma che lo dice.

## 7. Compiti

| # | Compito | File | Dipende da | Finito quando |
|---|---|---|---|---|
| **A0** | Prova su un telefono vero: pagina minima che legge i due siti | pagina di prova, fuori dall'app; per pubblicarla serve il consenso dell'utente | — | esito scritto in DECISIONS. Se Chess.com è bloccato, il primo pulsante diventa «Incolla PGN» |
| A1 | Campi dello schema 2 | dentro U3 di SPEC_UNICA | — | validatori, migrazione e backup con `games`, `mistakes`, `analyses` |
| A2 | CSP nella build | `vite.config.ts`, test e2e | — | zero violazioni in tutte le schermate e con il motore completo |
| A3 | Lettura e pulizia delle partite | `src/partite/{chesscom,lichess,pgn,importa}.ts` | A1 | ogni riga di 1.4 con risposte finte salvate **senza nomi veri** |
| A4 | Calo, giudizi, precisione | `src/core/analisi/` | — | valori calcolati a mano, Bianco e Nero, tutti i casi del matto, soglie appena sotto e sopra |
| A5 | Due passate, pausa e ripresa | `src/partite/analisi.ts` | A1, A4 | motore finto: ordine, annullamento, ripresa senza rifare, cambio di motore |
| A6 | `motivoConcreto`, `occasione`, «già attaccato», limite dei matti | `core/explain`, lessico | — | verifica indipendente; nessun testo già pubblicato cambia; `validate` 100% |
| A7 | Uscita dal repertorio | `trainer/uscita.ts` | U8 | trasposizione, uscita mia, uscita avversaria, linea finita |
| A8 | Esercizi dagli errori | `src/partite/errori.ts`, `core/srs` | A1, A5, A6 | tetto di 3, doppioni, buona alternativa; `cards` e `reviews` invariati |
| A9 | Schermate Partite, Analisi, I tuoi errori | `src/screens`, rotte `partite` ed `errori-miei` | A3-A8, V2-005 | e2e a 360 px, ripresa dopo ricarica, offline con partite salvate |
| A10 | Crediti, licenze, `api.chess.com` in `CLAUDE.md` | documenti | — | voce per le formule; il dominio oggi manca |
| A11 | Collaudo e tempi su telefono vero | — | tutti | partita di 40 mosse misurata |

`src/partite` è un modulo nuovo: può importare `core/*`, `data`, `storage`, `engine`; si aggiorna `architettura.test.ts`. I test non chiamano mai i siti veri. **In parallelo:** A2, A4 e A6. **Non insieme:** A1 con altri compiti su `types.ts`; A6 con U6.
Parametri in `core/params.ts`: `GAME_ANALYSIS = { fastMs: 500, fastMinDepth: 8, deepMs: 8000, deepDepth: 18, criticalDrop: 0.1, bestDrop: 0.04, inaccuracy: 0.1, mistake: 0.2, blunder: 0.3, keepAnalyses: 100, maxMistakesPerGame: 3, minPlies: 10 }`.

## 8. Decisioni DA RIVEDERE
1. Solo nome utente; accesso OAuth di Lichess descritto ma non costruito.
2. Se Chess.com blocca l'app, PGN incollato: nessun aggiramento e nessun server intermedio.
3. Errori certi solo a profondità 18; imprecisioni sempre «possibili».
4. Prima vista a 500 ms e approfondimento fino a 8 s: più attesa, ma nessun errore dato per certo e poi smentito nel campione.
5. «Ottima» sotto 0,04 di calo: soglia nostra, le altre sono di Lichess.
6. Nomi dei giocatori non salvati, indirizzo della partita sì; analisi fuori dal backup e solo le ultime 100.
7. Al massimo 3 esercizi per partita, sempre proposti e mai automatici.

**Rischi:** Chess.com illeggibile dal browser (alto, A0); telefono più lento della simulazione (medio: la prima vista resta utile); un errore su cinque o sei non trovato (accettato e dichiarato); campione di 10 partite, soglie da ricontrollare in A11.
