# DESIGN v3 — Hub, maestri, due lingue

Riferimento per H20-H47. Le immagini approvate sono in `docs/proposte/giro-3/` (telefono e `pc/`). Dove questo file è in contrasto con `DESIGN.md` o `DESIGN_V2.md`, vale questo. Restano validi: scacchiera da tastiera, area di tocco di 44 px, livelli di gravità (`DESIGN.md` 6-8). Posizioni, mosse, valutazioni e spiegazioni vengono sempre dai dati; i numeri delle immagini sono esempi.

Principi: una cosa principale per schermata (un solo pulsante pieno); poche parole, i numeri parlano; il resto dietro un tocco; la scacchiera non si sposta mai quando cambia il testo; nessun rimprovero.

Materiali pronti: `src/testi/{it,en}.ts`, `src/ui/maestri/` (`Maestro.tsx`), `src/ui/icone/hub.ts`.

## 1. Token

### 1.1 Colori
`<html data-colori="registro|circolo|legno|contrasto" data-tema="chiaro|scuro">`. Senza `data-tema` si segue il sistema. `registro` è il predefinito (anche senza attributo). Nel CSS solo variabili: nessun colore scritto nei componenti. Si tengono i nomi `--colore-*` di `stili.css`.

| Token `--colore-*` | registro chiaro | registro scuro | circolo chiaro | circolo scuro | legno chiaro | legno scuro | contrasto chiaro | contrasto scuro |
|---|---|---|---|---|---|---|---|---|
| sfondo | #f3f6fa | #0e1929 | #f6f3e8 | #101a14 | #f7f1e7 | #1a130d | #ffffff | #000000 |
| superficie | #ffffff | #152540 | #fffdf6 | #18261d | #fffaf2 | #261c13 | #ffffff | #000000 |
| testo | #0e2240 | #e9eff8 | #15281f | #ecf1e6 | #2e1e10 | #f3e9da | #000000 | #ffffff |
| testo-secondario | #43556f | #a8b9d2 | #46584d | #acbfb0 | #654f3a | #c9b59a | #1f1f1f | #e6e6e6 |
| bordo | #bcc9da | #34496a | #cbc7ae | #33493b | #d6c4a8 | #4a3a29 | #555555 | #aaaaaa |
| bordo-forte | #0e2240 | #c3d2e8 | #15281f | #cbd9c9 | #2e1e10 | #dccbb0 | #000000 | #ffffff |
| bordo-controlli | #6b7d99 | #7088ad | #6c7862 | #6f8a77 | #8a7154 | #8f7658 | #000000 | #ffffff |
| primario | #153a70 | #a9c8f7 | #1e5239 | #a6d8b4 | #6b3f16 | #e8bd84 | #00306b | #ffd84d |
| su-primario | #ffffff | #0e1929 | #ffffff | #101a14 | #ffffff | #1a130d | #ffffff | #000000 |
| primario-tenue | #e3eaf4 | #1d3150 | #e6ead9 | #223527 | #efe3cd | #35281a | #dbe6ff | #33300f |
| errore | #a92a1f | #ff9e92 | #a3271c | #ff9e92 | #a3271c | #ff9e92 | #8c0000 | #ffb0a6 |
| giusto | #17663f | #85d6ad | #17663f | #85d6ad | #1f6130 | #93d69c | #00521f | #8cf0b4 |
| avviso | #855600 | #f2be5c | #7f5200 | #f2be5c | #7a4f00 | #f2be5c | #5c3b00 | #ffd08a |

Ruoli:
- `bordo`: righe sottili e contorno decorativo delle schede. Non porta informazione da solo.
- `bordo-forte`: pulsanti, menù, titoli (doppia riga), scacchiera, caselle del programma.
- `bordo-controlli`: caselle vuote della settimana, interruttori spenti, campi.
- `--colore-focus` = `primario`; `--colore-info` = `primario`; `--colore-bordo-attiva` = `primario`.
- `--colore-velo` (dietro il foglio): `testo` al 40% nel chiaro, nero al 55% nello scuro. Passaggio del mouse: `testo` al 4%; premuto all'8%.
- Sfondo del ritratto `--colore-ritratto` (chiaro / scuro): Registro `#dbe6f3` / `#2b4468`; Circolo `#dde6d5` / `#304a3a`; Legno `#eadcc2` / `#4d3a27`; Contrasto `#e6e6e6` / `#333333`.

Contrasto calcolato (formula WCAG 2.1, arrotondato per difetto):

| Coppia (minimo) | registro chiaro | registro scuro | circolo chiaro | circolo scuro | legno chiaro | legno scuro | contrasto chiaro | contrasto scuro |
|---|---|---|---|---|---|---|---|---|
| testo su sfondo, superficie, tenue (4,5) | 13,1 | 11,3 | 12,6 | 11,3 | 12,6 | 11,8 | 16,7 | 13,3 |
| secondario su sfondo, superficie, tenue (4,5) | 6,2 | 6,5 | 6,2 | 6,7 | 6,0 | 7,1 | 13,1 | 10,7 |
| su-primario su primario (4,5) | 11,2 | 10,3 | 9,0 | 11,1 | 8,9 | 10,5 | 12,8 | 15,1 |
| primario su sfondo, superficie (4,5) | 10,3 | 8,9 | 8,1 | 9,8 | 7,9 | 9,5 | 12,8 | 15,1 |
| errore su sfondo, superficie (4,5) | 6,3 | 7,7 | 6,5 | 7,9 | 6,5 | 8,3 | 9,9 | 12,0 |
| giusto su sfondo, superficie (4,5) | 6,4 | 8,9 | 6,2 | 9,1 | 6,6 | 9,8 | 9,4 | 15,2 |
| avviso su sfondo, superficie (4,5) | 5,8 | 8,9 | 6,0 | 9,2 | 6,3 | 9,7 | 10,0 | 14,6 |
| bordo-forte su sfondo, superficie (3) | 14,6 | 9,9 | 13,9 | 10,7 | 14,2 | 10,5 | 21,0 | 21,0 |
| bordo-controlli su sfondo, superficie (3) | 3,8 | 4,2 | 4,2 | 4,1 | 4,0 | 3,8 | 21,0 | 21,0 |

H20 ripete il calcolo in un test sui valori del CSS.

### 1.2 Scacchiere
La scacchiera segue la raccolta di colori: `boardStyle` non si usa più (SPEC_HUB 1.2). Variabili: `--casella-chiara`, `--casella-scura`, `--tratteggio`, `--coord-su-chiara`, `--coord-su-scura`.

| Raccolta e tema | Chiara | Scura | Tratteggio | Coordinate su chiara | su scura | Chiara/scura | Pezzo nero su scura | Freccia rossa su chiara / scura |
|---|---|---|---|---|---|---|---|---|
| registro chiaro | #ffffff | #cdd7e4 | #8b9db6 | #0e2240 (15,8) | #0e2240 (10,9) | 1,4 | 14,4 | 5,8 / 4,0 |
| registro scuro | #dce4ee | #a9b8cd | #62769a | #0e2240 (12,3) | #0e2240 (7,8) | 1,5 | 10,4 | 4,5 / 2,9 |
| circolo chiaro | #f6eed6 | #8fae8b | — | #15281f (13,3) | #15281f (6,3) | 2,1 | 8,5 | 5,0 / 2,4 |
| circolo scuro | #e6ddc2 | #84a281 | — | #101a14 (13,1) | #101a14 (6,3) | 2,0 | 7,4 | 4,3 / 2,0 |
| legno chiaro | #f0d9b5 | #b58863 | — | #2e1e10 (11,6) | #1a130d (5,8) | 2,2 | 6,6 | 4,2 / 1,8 |
| legno scuro | #dfc8a2 | #ab805d | — | #1a130d (11,3) | #1a130d (5,2) | 2,1 | 5,9 | 3,6 / 1,6 |
| contrasto | #f4f1e8 | #3e4a5c | — | #000000 (18,5) | #ffffff (8,9) | 7,9 | 2,3 | 5,1 / 1,5 |

- **Tratteggio (solo Registro):** sopra le caselle scure, righe diagonali in salita a 45°, spessore 1/45 di casella, passo 1/5 di casella, opacità 0,75. Un SVG nello sfondo di `cg-board`, sotto ultima mossa, segni e frecce. A 360 px si controlla che non si confonda con i segni.
- Ultima mossa `--ultima-mossa`: Registro `rgb(47 111 212 / 30%)`; Circolo `rgb(242 201 76 / 50%)`; Legno `rgb(155 199 0 / 41%)`; Contrasto `rgb(255 213 0 / 55%)`. Scacco: cerchio `rgb(192 57 43 / 50%)`.
- **Freccia del maestro:** rossa `#c0291d`, piena, spessa, **sempre bordata di bianco** (il bordo porta il contrasto sulle caselle scure). Restano forme e tratteggi di `segni.ts` per giusta, errore, alternativa.
- **Freccia dell'utente:** piena, opacità 0,65, asta `0.14` di casella (oggi `ASTA = 0.11` in `segni-utente.ts`), a L per il cavallo, senza bordo.
- Cornice (solo posizioni da guardare: Puzzle): bordo 4 px `bordo-forte`, poi 3 px di stacco e riga 1,5 px.
- Coordinate dentro le caselle, 9 px su 360 px di lato, grassetto.

### 1.3 Spazi, bordi, ombre
- Spazi: `--spazio-1…8` = 4, 8, 12, 16, 24, 32, 48, 64 px. `--margine-pagina`: 20 px (telefono), 32 (tablet), 48 (PC).
- Angoli: **2 px** ovunque (`--raggio-scheda`, `--raggio-pulsante`: 2 px). Tondi solo il cursore dell'Elo.
- Bordi: 1 px `bordo` (schede, righe); 1,5 px `bordo-forte` (controlli); 3 px `primario` (scelto, oggi, riga corrente); 4 px doppio `bordo-forte` (sotto il titolo di pagina, sopra il foglio); 5 px doppio (riquadro «Sfida del giorno» in Palestra).
- Ombre: nessuna su schede e pulsanti. Solo il foglio: `0 -8px 30px rgb(0 0 0 / 20%)` (scuro: nessuna). `--ombra-1: none`.
- Focus da tastiera: `outline: 3px solid var(--colore-focus); outline-offset: 2px`, solo `:focus-visible`.

### 1.4 Testo

| Token | Misura | Carattere | Uso |
|---|---|---|---|
| `--t-mini` | 0,75 rem | testo 600 | menù in basso (`min(0.75rem, 3.55vw)`) |
| `--t-piccolo` | 0,875 rem | testo | etichette dei riquadri, note |
| `--t-base` | 1 rem / 1,4 | testo | tutto il resto; mai sotto per frasi |
| `--t-spiega` | 1,05 rem / 1,55 | testo | spiegazione nel foglio, righe <= 70 caratteri |
| `--t-frase` | 1,2 rem / 1,35 | testo | frase del maestro, righe del programma (600) |
| `--t-barra` | 1,25 rem | titoli | titolo di una schermata interna |
| `--t-titolo` | 1,75 rem | titoli | titolo di pagina (2 rem in «Muove il Nero») |
| `--t-numero` | 2,1 rem | numeri 700 | riquadro |
| `--t-serie` | 2,6 rem | numeri 700 | giorni, valutazione su PC |
| `--t-grande` | 3,4 rem | numeri 700 | valutazione, punti di fila, Elo (4,5 nella risposta) |

Cifre tabulari nei numeri (`font-variant-numeric: tabular-nums`). Tutto in `rem`: al 200% la pagina scorre, nulla si taglia.

### 1.5 Movimento

| Cosa | Durata | Come | Movimento ridotto |
|---|---|---|---|
| Pressione di un pulsante | 100 ms | `scale(.98)` | niente |
| Spunta del programma e della settimana | 180 ms | si disegna | compare |
| Timbro (Giusta, Fatto) | 220 ms | da `scale(1.3)` e opacità 0, finisce a -4° | compare, resta inclinato |
| Foglio | 220 ms entra, 150 esce | sale dal basso, velo in dissolvenza | dissolvenza 100 ms |
| Barre di avanzamento e valutazione | 300 ms | larghezza o altezza | scatto |
| Cambio di pagina | 150 ms | dissolvenza | niente |
| Mossa dell'avversario | 200 ms | Chessground | istantanea |
| Risposta sbagliata | 150 ms | il pezzo torna indietro | istantaneo |

Movimento ridotto = `prefers-reduced-motion` **oppure** l'interruttore «Riduci animazioni». Curve: `--curva-esce`, `--curva-entra`. Niente coriandoli, niente scosse, niente animazioni che si ripetono. I suoni restano quelli di `board/suoni.ts`. I contatori non girano.

## 2. Caratteri
| Ruolo (`font-family`) | Carattere | Pacchetto npm (dev) | Licenza | Sottoinsieme | woff2 |
|---|---|---|---|---|---|
| Titoli (`Titoli`) | Tinos 700 | `@fontsource/tinos` | OFL-1.1 | ASCII, accentate italiane, virgolette, trattini, `…·×°−′` | 11,2 KB |
| Numeri e timbro (`Numeri` 700) | JetBrains Mono 700 | `@fontsource/jetbrains-mono` | OFL-1.1 | lo stesso | 16,9 KB |
| Numeri piccoli (`Numeri` 400) | JetBrains Mono 400 | lo stesso | OFL-1.1 | cifre, segni, `a-h` | 5,2 KB |
| **Totale** | | | | | **33,3 KB** (limite 40) |
| Testo | di sistema | — | — | — | 0 |

[MISURATO il 2026-12-29 con `subset-font` 2.10 (BSD-3-Clause, dev).] Nelle immagini il testo è Inter: non si include (da solo supererebbe il limite), si usa il carattere del telefono.

```css
--font: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
--font-titoli: Titoli, 'Times New Roman', Tinos, 'Liberation Serif', 'Noto Serif', serif;
--font-numeri: Numeri, ui-monospace, 'Roboto Mono', 'Cascadia Mono', Consolas, monospace;
```

Da fare (H20): `scripts/caratteri.mjs` genera i tre file in `src/app/caratteri/` (si committano), `@font-face` con `font-display: swap`; righe in `LICENSES.md` e Crediti con il testo OFL; `build-size.mjs` conta i `.woff2` nel primo caricamento.

```js
import subsetFont from 'subset-font';
import { readFileSync, writeFileSync } from 'node:fs';
const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('');
const testo = ascii + 'ÀÈÉÌÒÙàèéìíòóùú’‘“”«»–—…·×°−′';
const cifre = '0123456789 .,:;/+-−–×%°′()?!…·#abcdefgh';
for (const [fuori, pacchetto, file, t] of [['titoli-700', 'tinos', 'tinos-latin-700', testo],
  ['numeri-700', 'jetbrains-mono', 'jetbrains-mono-latin-700', testo],
  ['numeri-400', 'jetbrains-mono', 'jetbrains-mono-latin-400', cifre]]) {
  const da = readFileSync(`node_modules/@fontsource/${pacchetto}/files/${file}-normal.woff2`);
  writeFileSync(`src/app/caratteri/${fuori}.woff2`, await subsetFont(da, t, { targetFormat: 'woff2' }));
}
```
Spunte e croci sono icone, non caratteri (`✓` non c'è nel sottoinsieme).

## 3. Componenti
Stati comuni di ogni controllo: riposo, passaggio (solo mouse), premuto, focus, disabilitato (testo `secondario`, `aria-disabled`, motivo scritto vicino), in corso (stessa larghezza). Nomi accessibili: chiavi di `src/testi`.

### 3.1 Titolo di pagina (`TitoloPagina`) e barra (`Barra`)
- Pagina (Oggi, Aperture, Palestra, Partite): `h1` in `--t-titolo` a sinistra, un solo pulsante icona 48x48 a destra, doppia riga sotto; margine 20 px.
- Barra (schermate interne): alta 68 px; a sinistra «indietro» o «esci» (48x48), al centro titolo o avanzamento, a destra icona o timbro. Il titolo va a capo, non si tronca.

### 3.2 Pulsanti
| Variante | Aspetto | Uso |
|---|---|---|
| primario | pieno `primario`, 52 px (58 in Oggi, «largo») | uno per schermata |
| secondario | `superficie`, bordo 1,5 `bordo-forte`, 52 px | |
| testuale | sottolineato, senza bordo, 48 px | azione minore |
| icona | 48x48, senza bordo (nella fila in basso: con bordo) | sempre `aria-label` |

La «fila» in fondo alle schermate di gioco: distanza 12, margine 20, sopra l'area sicura; il primario si allarga, minimo 128 px; va a capo se non ci sta.

### 3.3 Riga del programma (`RigaProgramma`)
`li` di 62 px: casella 26x26, nome (`--t-frase` 600), minuti a destra (`Numeri` 400, «4′»). Stati: **da fare** (casella vuota), **corrente** (la prima da fare: bordo 3 `primario`), **fatta** (spunta `giusto`, i minuti restano). Il tempo si legge «4 min» (`aria-label`, `comune.min`); la casella ha «da fare» / «fatto». La riga non è un pulsante: c'è «Inizia», che diventa «Continua» se una riga è fatta. Una riga a zero non compare.

### 3.4 Riquadro (`Riquadro`)
Scheda toccabile: `superficie`, bordo 1 `bordo`, padding 12, minimo 124 px, etichetta in alto (`--t-piccolo` 600 secondario), dato in basso. Griglia a 2 colonne, distanza 12; «largo» occupa 2.

| Forma | Contenuto |
|---|---|
| numero | `--t-numero` |
| mini grafico | numero + linea 2,5 px `primario`, alta 36 px, senza assi |
| barre | massimo 3 righe: nome, barra 14 px `primario` in proporzione al più alto, valore |
| miniatura | scacchiera 76 px, senza coordinate, bordo 1 |
| azione | icona `gioca` 34 px |
| calendario | 5 righe x 7 caselle da 22 px (stessi stati della settimana) |

Il nome accessibile è l'etichetta più il dato; grafico e miniatura hanno il loro (`riquadro.andamentoNome`, `riquadro.rivedereNome`). Stati: **carico** (etichetta e blocco `primario-tenue` fermo), **senza dati** (etichetta e una riga di 4 parole al massimo, o «—»; mai zeri inventati), **guasto** (`riquadro.guasto`, gli altri restano).

### 3.5 Settimana (`Settimana`)
A sinistra numero dei giorni (`--t-serie`) e «giorni»; a destra 7 caselle 22x28, distanza 5. **Sopra ogni casella l'iniziale** (`settimana.iniziali`, spezzata sugli spazi) in 0,7 rem `secondario`. Stati: vale (spunta `giusto`), riposo (`R` `secondario`), vuoto, in corso (oggi: bordo 3 `primario`), futuro (bordo `bordo`). Oggi già valido: spunta e bordo 3.
Tutta la riga è un pulsante (48 px) che apre le regole; nome `settimana.nome`, dentro un elenco solo per chi legge lo schermo («lunedì: fatto»). Serie 0: al posto del numero «Comincia oggi».

### 3.6 Scelta a schede e interruttori
- **Segmentato:** bordo 1,5, voci di 48 px uguali, scelta = piena `primario`. `radiogroup`, frecce per muoversi. Se non ci sta in 360 px va in colonna.
- **Scheda di scelta** (colori, maestro): 3 colonne, anteprima e nome; scelta = bordo 3 `primario`. `radio`.
- **Interruttore a riquadro** (Personalizza): 2 colonne, 72 px, casella con spunta e nome; acceso bordo 2 `primario`, spento tratteggiato `bordo-controlli`. `role="switch"`. Il programma è fisso acceso (`aria-disabled`, «Sempre acceso»).
- **Voce di elenco:** 60 px, freccia o valore a destra.

### 3.7 Timbro
`Numeri` 700 1 rem, bordo 2 del colore del testo, inclinato -4°, icona + parola. `giusto` («Giusta», «Va bene»), `errore` («Sbagliata», «Finita»), `avviso` («Vicino!», «Quasi»). Grande: 1,75 rem, bordo 6 doppio, al centro. L'esito si annuncia una volta sola in `role="status"` insieme al nuovo turno.

### 3.8 Maestro (`Maestro`, `FraseMaestro`)
- `<Maestro chi espressione lato testa nome />`: lati 64 (con frase), 96 (scelte), 132 (da solo). Cornice 1,5 `bordo-forte` su `--colore-ritratto`. `nome` = `maestro.alt.<espressione>`; se accanto c'è già la sua frase, senza `nome` (decorativo).
- Espressioni: `spiega` (normale), `approva` (giusto, fine, record), `avverte` (errore), `riflette` (attesa, analisi, senza dati).
- Frase con maestro: blocco di **altezza fissa 128 px**, ritratto a sinistra, frase (`--t-frase`) e sotto «Di più» (pulsante testuale 44 px con icona `su`). Errore: cornice e testo `errore`, grassetto. Se la frase supera 3 righe si vede tutta nel foglio; il blocco non cresce.
- Manca il campo `frase` nei dati: «Spiegazione non disponibile.», senza «Di più» se non c'è nemmeno il testo base. Non si taglia il testo base per farne una frase.
- I saluti (`maestro.<id>.<momento>`) non parlano di mosse. Le spiegazioni sono uguali con tutti i maestri.

### 3.9 Foglio dal basso e «Approfondisci»
`dialog`: velo, pannello in basso, doppia riga sopra, padding 12/20/20. Testa: ritratto 64 e «chiudi». **Primo livello:** testo base, altezza quanto serve (massimo 60% dello schermo), pulsante «Approfondisci» a tutta larghezza. **Secondo:** si allunga fino a 64 px dal bordo, testo approfondito che scorre (`tabindex="0"`), senza pulsante. Se l'approfondita è vuota il pulsante non c'è. Chiude: Esc, «chiudi», velo, Indietro del sistema; il fuoco torna a «Di più». Su PC (>= 1024) non è un foglio: il testo si apre nella colonna di destra, al posto dell'elenco mosse.

### 3.10 Striscia delle mosse
Una riga, numeri `Numeri` 400 0,8 rem, mosse toccabili 62x44, corrente = piena `primario`, `aria-current="step"`. Scorre per tenere al centro la corrente. In allenamento è solo da leggere (due mosse complete). Giudizi `?!` `?` `??` in `errore`/`avviso`, letti con il nome (`analisi.imprecisione` ecc.). Su PC diventa un elenco a 3 colonne (numero, Bianco, Nero).

### 3.11 Grafico della partita
SVG `role="img"`, linea 1,8 `primario`, zero 1,2 `bordo-controlli`, guide tratteggiate `bordo`, punti su `?!` `?` `??`, riga verticale sulla mossa corrente. Scala a radice, limiti ±10, matto = limite. Altezza 42 (telefono), 100 (PC). Toccando si va alla mossa (tutta l'area è il bersaglio); da tastiera: frecce. Posizioni non ancora analizzate: la linea si interrompe.

### 3.12 Barra di valutazione
Verticale 12 px a sinistra della scacchiera (orizzontale 16 px sotto in Valuta), Bianco dal basso, nero sopra, bordo 1,5. `role="img"`, nome `valutazione.nome`/`.pari`; il numero è sempre scritto (es. «−8,2», virgola in italiano). Senza valutazione la barra non c'è e al posto del numero «Analisi non disponibile».

### 3.13 Vuoto, caricamento, errore, avviso breve
- **Vuoto:** maestro `riflette` 96 px, una frase (6 parole al massimo), un pulsante.
- **Caricamento:** nulla per 300 ms, poi forme ferme `primario-tenue` al posto di scacchiera e righe, e `stato.caricamento` in `role="status"`. Niente rotelle.
- **Errore:** icona `errore`, `stato.errore`, «Riprova», «Torna a Oggi». Offline e file mancante: `senzaRete`.
- **Avviso breve:** `toast.ts` com'è (basso, sopra il menù, 4 s, `role="status"`, nessun pulsante dentro).

### 3.14 Icone
`Icona` unisce `ICONE` e `ICONE_HUB` (H21): menù `oggi, aperture, puzzlePezzo, palestra, partite`; tratto 2,1. In Palestra il «segno» del gioco è testo (`1× 3′ ⇄ 1·2 ± ? ! 1. §`) `aria-hidden`, in `Numeri` con ripiego di sistema.

## 4. Schermate

### 4.0 Guscio (H22)
| Larghezza | Menù | Contenuto |
|---|---|---|
| < 600 | in basso, 5 voci, 60 px, attiva: riga 4 px `primario` sopra e fondo `primario-tenue` | una colonna |
| 600-1023 (820) | a sinistra, 96 px, attiva: riga 4 px a sinistra | centrato, massimo 640 |
| >= 1024 (1366) | lo stesso, 96 px | margine 48 |

Voci: Oggi, Aperture, Puzzle, Palestra, Partite. Statistiche dal riquadro Punti; Impostazioni da Personalizza; Corso in Palestra; Esplora in Aperture. Indirizzi vecchi validi. Nelle schermate di gioco il menù sparisce.
**Schermate con scacchiera:** 360: in colonna, scacchiera a tutta larghezza (margine 8). 820: scacchiera <= 640 centrata, sotto due colonne (maestro | mosse e pulsanti); Puzzle e giochi restano in colonna. 1366x768: scacchiera a sinistra, lato `min(100dvh - 40px, 728px)`, tutto il resto in una colonna a destra (minimo 360), pulsanti in fondo; la pagina non scorre. Telefono orizzontale: come `DESIGN.md`.

**Parole:** il tetto conta i testi visibili con almeno una lettera, menù, mosse, scacchiera, numeri e iniziali della settimana esclusi. In inglese vale lo stesso tetto. Fogli e pagine di regole sono «dietro un tocco».

### 4.1 Oggi (H23, H24) — tetto: pulita 15, completa 35
- **360, ordine:** titolo con il giorno («Mercoledì 30», da `Intl.DateTimeFormat` nella lingua scelta) e Personalizza; settimana; 3 righe del programma; «Inizia»; maestro e saluto; (completa) griglia: punti, rivedere, errori (largo), linee, ricordate, gravi, record, sfida (largo). «Inizia» visibile a 360x800 senza scorrere.
- **820:** stessa colonna, 600 px; griglia a 4 colonne.
- **1366:** due colonne: 420 px (settimana, programma, Inizia, saluto) e il resto: pulita = scacchiera (<= 540) della prima posizione del ripasso, con chi muove (senza ripassi: niente); completa = griglia a 4 colonne.
- **Dietro un tocco:** regole (settimana), Personalizza, ogni riquadro porta alla sua pagina.
- **Saluto:** `ritorno` se mancano 2 o più giorni di studio, altrimenti `saluto`.
- **Stati:** utente nuovo: «Comincia oggi», niente numero. Nessuna apertura: programma di soli puzzle (SPEC_HUB 2.4). Serie illeggibile: la settimana non compare, il programma resta. Backup dovuto: una riga sopra il menù (`backup.promemoria`), si chiude.

### 4.2 Fatto per oggi (H23) — 15
Titolo col giorno; timbro grande «Fatto per oggi»; settimana; tre numeri (mosse giuste, nuove, puzzle) a tre colonne; maestro `approva` con `finito.domani`; «Chiudi». Compare una volta al giorno; poi Oggi ha le tre righe spuntate e «Continua» come secondario. 820 e 1366: colonna 480 centrata. Un numero senza dato: la colonna si toglie.

### 4.3 Regole della serie (H23) — 60, pagina dietro un tocco
Barra «Come conta la serie»; «Un giorno vale se…» + regola; «Riposo» + regola + settimana di esempio; «Se salti di più» + regola; due numeri (serie, giorni in tutto); «Quando studi?» segmentato; con una scelta compare «Aggiungi al calendario» (H45: file `.ics`; se la prova su Android fallisce si toglie); primario «Ho capito». 1366: colonna 640.

### 4.4 Personalizza (H25) — 25
- Barra; segmentato «Pulita, Completa, Mia»; interruttori (tutti i riquadri del registro, a 2 colonne); «Ordina»; in fondo voci «Aspetto», «Impostazioni».
- **Ordina (riordino):** stessa pagina in modalità elenco: per riga icona `trascina`, nome, `sposta_su` e `sposta_giu` (44x44). Trascinamento facoltativo, i pulsanti bastano. Dopo lo spostamento annuncio `ordine.posto`, il fuoco resta sul riquadro. «Ripristina» testuale, «Fatto» primario.
- Toccare un interruttore passa a «Mia».
- 820: 3 colonne. 1366: a sinistra i comandi (420), a destra anteprima di Oggi (riquadri veri, `inert`).

### 4.5 Aspetto e Impostazioni (H25) — 25
- Aspetto: 3 schede colori con scacchiera 4x4 (+ «Contrasto» come quarta, a capo); segmentato Auto, sole, luna; «Maestro» 3 schede; posto del maestro (In alto, In basso); notazione (figurine, lettere); «Fatto». Si applica subito.
- Impostazioni: voci: Lingua, Minuti al giorno, Suoni, Riduci animazioni, Ripassi, Da dove parti, Backup, Avanzate (chiusa), Crediti; su PC anche Scorciatoie.
- 820 e 1366: colonna 640. Lingua non ancora scaricata: resta quella attuale, `stato.senzaRete`.

### 4.6 Aperture e Esplora (H26) — Aperture 10, Esplora 30
- **Aperture 360:** titolo e lente; griglia a 2 colonne: miniatura a tutta larghezza (dal lato del mio colore), nome, barra «imparata»; «Aggiungi apertura» secondario; «Esplora». 820: 3 colonne. 1366: 4-5 colonne, «Esplora» in testa.
- Vuoto: «Nessuna apertura, per ora.», primario «Aggiungi apertura»; sotto le tre di «Per cominciare».
- Aggiungi: elenco con miniatura, nome, «Scegli» / «Scelta».
- **Esplora:** barra; campo «Cerca»; voci con miniatura 64 e nome (nome inglese sotto, se diverso); gruppi di 20. Senza risultati: `esplora.nessuna`. 1366: elenco 420 a sinistra, posizione scelta a destra.

### 4.7 Scheda, linee, posizione (H27) — 25
- **Scheda:** barra con nome (inglese sotto); scacchiera; «Gioca l'apertura» secondario; elenco «Linee»: nome, «x di y mosse», stato; la linea scelta apre «Impara questa linea» primario. 1366: scacchiera a sinistra, linee a destra.
- **Posizione:** barra; barra di valutazione e scacchiera; striscia delle mosse; maestro con frase e «Di più»; «Mosse» (foglio con le mosse dalla posizione e le frequenze dei dati); fila: precedente, «Allena», successiva; «disegna» in barra (H37).
- Mancanze: «Analisi non disponibile.», «Spiegazione non disponibile.», foglia: «Qui la linea finisce.»

### 4.8 Allenamento (H28) — 20
- **360, maestro sopra (predefinito):** barra (esci, nome della linea, timbro) e avanzamento; blocco maestro 128; spazio; scacchiera; striscia; fila: «Varianti», «Avanti». **Maestro sotto:** scacchiera e striscia prima del blocco maestro.
- 820: scacchiera sopra, sotto due colonne. 1366: come `pc/allenamento.png`: barra con gira ed esci, avanzamento, maestro, timbro, mosse, fila in fondo.
- La fase (Impara, Senza aiuto, Ripassi, Prova finale) sta sotto il nome della linea in `--t-piccolo` (SPEC_MEMORIA 7).
- Prima di rispondere: maestro `spiega` con la frase della posizione nelle fasi con spiegazione; senza aiuto: solo «Tocca a te», e «Aiuto» testuale al posto di «Varianti». I passaggi non mostrano né frase né «Avanti».
- Sbagliato: timbro «Sbagliata», maestro `avverte`, freccia; «Rigiocala».
- **Essenziale** (immagine): non è una modalità; non si fa.
- **La so già (H29):** all'inizio di ogni tappa, primario «Impara», secondario «La so già»; durante: nessun aiuto; al primo errore si passa a «Impara».
- Stati: niente da ripassare (vuoto, «Torna a Oggi»); solo ripassi (`all.soloRipassi` all'inizio); fine: timbro, `all.risultato`, «Linea imparata», «Fatto».

### 4.9 Da dove parti (H29) — 20 per passo
Barra con «Salta» sempre visibile e avanzamento 1-3. Passo 1: «Quanto tempo hai?» segmentato 5, 10, 20 min. Passo 2: fino a 12 posizioni, scacchiera e «Tocca a te», «Mostra la mossa»; a fine, se errori <= 2, «Continua la prova». Passo 3: 6 puzzle. Fine «Il tuo programma»: tre numeri (mosse che sai, nuove, minuti) + «puzzle da»; «Modifica» testuale, «Inizia» primario. 1366: scacchiera a sinistra, colonna a destra. Dato mancante: la riga non compare.

### 4.10 Puzzle (H30) — 8
- **360:** barra: esci, punti (`--t-numero` 1,5 rem + «punti»); quadratino del colore e «Muove il Nero»; scacchiera con cornice; una riga punteggiata per ogni mia mossa da trovare; fila: «Soluzione» testuale, «Aiuto» primario (55%).
- 820: colonna, scacchiera 640. 1366: scacchiera a sinistra, il resto a destra.
- **Risolto:** timbro, `puzzle.variazione` (+8 / −6), primario «Avanti»; il tema compare solo ora.
- **Ingresso** (voce del menù): punti grandi e mini grafico; «Risolvi» primario; «Scegli un tema», «Dalle mie aperture», «Sbagliati».
- Stati: `provvisorio` sotto i punti; finiti: `puzzle.finiti`; file non scaricato: `senzaRete`.

### 4.11 Palestra (H31) — 20
- **360:** titolo e info; riquadro «Sfida del giorno» (bordo doppio) con «Gioca»; griglia 3x3: Fino all'errore, A tempo, Duello, In due, Valuta, Indovina l'Elo, Indovina mossa, Linea, Corso. Record sotto il nome se c'è.
- 820: 3 colonne. 1366: sfida a sinistra (420), griglia a destra.
- **Info:** foglio con una riga per gioco (`pal.info*`).
- Un gioco senza dati non compare (mai «presto»). Un gioco che non può partire (A tempo senza posizioni) resta e spiega il motivo dentro. Prima pubblicazione: solo i giochi pronti.

### 4.12 Sfida del giorno e risultato da condividere (H31) — 10
- Gioco: barra con avanzamento 1-5 (`giorno.domanda`); la domanda è un Puzzle o un Valuta, identici. Riprende dalla prima senza risposta.
- **Risultato:** barra; timbro «Fatta»; numero grande «3 su 5»; 5 caselle 44 px con spunta, `quasi`, croce (nome letto: esito di ognuna); primario «Condividi», testuale «Rivedi».
- Condividi: `navigator.share`; altrimenti copia e «Copiato»; altrimenti testo selezionabile (`giorno.copiaQui`). Testo: `giorno.testoTitolo`, segni `✓ ≈ ✗`, `giorno.testoPunti`, indirizzo. Senza mosse.
- Già fatta: si apre il risultato. Prima della data d'inizio: `giorno.nonAncora`.

### 4.13 Fino all'errore (H32) — 10
- Scelta aperture (una volta, poi ricordata): interruttori con miniatura, «Meglio tre aperture.», «Inizia».
- **Gioco:** barra: esci, «di fila» grande al centro, record a destra; scacchiera a metà altezza; «Tocca a te». Nessun aiuto, nessuna valutazione.
- Senza analisi: `gara.senzaAnalisi`, si passa oltre.
- **Fine:** timbro «Finita» (o «Nuovo record»), scacchiera con la freccia, maestro `avverte` con la frase dai dati e «Di più»; fila: `condividi` (duello), «Ancora»; «Ripassa» testuale. Domande finite: `gara.tutte`; terza senza analisi: `gara.chiusaDati`.
- 1366: scacchiera a sinistra; punti, maestro e fila a destra.

### 4.14 A tempo (H32) — 15
- Scelta: barra «A tempo»; segmentato «Aperture, Le mie posizioni, Puzzle»; segmentato 1, 3, 5 min, Senza limite; record sotto; «Inizia».
- Gioco come 4.13; al centro della barra il tempo («2:41») con barra sotto, a destra `pausa`. Giusta: avanti dopo 600 ms; sbagliata: freccia, 1500 ms a tempo fermo.
- Pausa (anche con app nascosta): velo, «In pausa», «Riprendi», «Finisci». La posizione resta coperta.
- Fine: numero grande e `tempo.risultato`; fino a 3 miniature «Da rivedere»; «Fatto», «Ancora».
- Senza posizioni: «Le mie posizioni» disabilitata, `tempo.servono`. Nessun rosso né lampeggio negli ultimi secondi; il tempo si annuncia a inizio, 30 s, fine.

### 4.15 Duello (H41) — 20
- Invito (da link): barra «Duello»; «Sfida ricevuta»; numero grande «da battere»; aperture; «Gioca».
- Creazione: si sceglie Fino all'errore o A tempo, poi «Gioca e crea il link».
- Fine: due numeri affiancati «Tu» e «Chi ti ha invitato»; «Manda il link» / «Rimanda il risultato» primario; «Fatto».
- Stati: link incompleto, app più nuova (con «Aggiorna»), dati diversi (si gioca senza confronto), già giocato. Sempre con «Vai in Palestra» (`comune.indietro`).

### 4.16 Botta e risposta (H41) — 15
Ingresso: due campi facoltativi (predefiniti «Giocatore 1/2», solo in memoria), aperture, «Inizia». A ogni turno: nome grande «Tocca a …», scacchiera, punti dei due in testa; tra un turno e l'altro pannello «Passa il telefono» con «Ci sono». Se sbaglia il primo, al secondo: «Ultima possibilità». Fine: «Vince …» o «Pari», «Rivincita». 1366: scacchiera e colonna. Nulla si salva.

### 4.17 Valuta la posizione (H33) — 10
- Barra: esci, avanzamento 1-10, info. Scacchiera; «Chi sta meglio?»; tre tasti 84 px (quadratino bianco, mezzo, nero) `Bianco, Pari, Nero`.
- Risposta: freccia del motore, timbro «Giusto» / «Quasi» / «No», valutazione grande, barra orizzontale, «Avanti»; se il record ha il nome: «Vai a …» testuale.
- Info: `valuta.spiega` (soglie 0,3 e 1,0). Fine: `giusti su 10`, «Ancora». 1366: scacchiera e colonna.

### 4.18 Indovina l'Elo (H42) — 10
- Barra: esci, info. Scacchiera finale; precedente e successiva; «Che Elo?»; numero grande; `−` `+` (48x48) attorno al cursore 400-2400 passo 50; «Conferma» (disabilitato finché non si sceglie; numero «—»).
- Risposta: timbro grande, «Era», numero, cursore con due segni, «Tu: 900»; fila: rivedi, «Ancora». **`elo.spiega` sempre visibile** sotto il cursore in `--t-piccolo` (non conta nel tetto: è l'unità di misura).

### 4.19 Linea del giorno (H43) — 20
Come `DESIGN_V2` 2, con i componenti nuovi: barra «Linea del giorno», avanzamento, maestro con frase e «Di più», scacchiera, striscia, fila: indietro, «Avanti»; alla fine «Prova a giocarla»; testuale «Prova subito». Prova: «I ripassi non cambiano.», «Riguarda la linea». Fine: timbro «Fatta, per oggi.», `all.risultato`. Senza apertura: `linea.proposta`; nessuna linea: vuoto.

### 4.20 Mappa degli errori (H43) — 35
Come `DESIGN_V2` 4: barra «I miei errori»; due segmentati (colore, periodo); «Per apertura» (barre); «Posizioni» (miniatura, «Hai giocato», «Repertorio», «x errori su y», «Allena» testuale); primario «Allena queste»; «Temi». Solo conteggi. 1366: aperture e temi a sinistra, posizioni a destra. Stati: nessun dato; `mappa.poche` con barra; nessuna ripetuta.

### 4.21 Indovina la mossa (H44) — 20
Come `DESIGN_V2` 5. Scelta: «Riprendi» o «Nuova partita», «Scegli tu» (giocatori, torneo, anno in voci di elenco, filtro apertura, «Altre»). Gioco: barra, giocatori, scacchiera, «Che cosa ha giocato?», «Mostra la mossa»; esito in una frase + mossa, «Avanti». Fine: due numeri (mosse buone, uguali), «Fatto», «Nuova partita». Riga mancante nei dati: si omette.

### 4.22 Crediti e licenze (H44) — senza tetto
Unico posto con le fonti. Barra; per voce: nome, uso, licenza, link (testi da `data/manual/crediti.json`); sezioni Progetto, Caratteri, Partite dei Maestri (elenco richiudibile con link; CC BY-SA 4.0 come in SPEC_V2 6.8). Colonna 640.

### 4.23 Partite (H34) — 20
- Titolo «Partite», icona `importa`. Elenco analizzate: «Bianco contro Nero», data, sito non mostrato. Vuoto: «Importa la prima partita.», primario «Importa».
- **Importa:** segmentato Chess.com, Lichess, Incolla PGN; campo nome o testo; «Cerca partite»; risultati a voci; «Altre partite». PGN: chiede il colore.
- Messaggi di SPEC_ANALISI 1.4 in `partite.*`, sotto il campo, `role="alert"`; il blocco del sito propone il PGN con un pulsante.
- 1366: importazione a sinistra, elenco a destra.

### 4.24 Analisi (H35) — 20
- **360:** barra: indietro, valutazione (colore `errore` se la mossa è un errore), `disegna`; barra di valutazione + scacchiera con segno di giudizio; striscia; grafico; maestro con frase e «Di più»; fila: precedente, «Riprova», successiva.
- 1366: come `pc/analisi.png`: scacchiera; a destra valutazione grande, disegna, gira, chiudi; grafico; elenco mosse; maestro; fila.
- In corso: `analisi.analizzo` con barra e «Ferma»; si può già sfogliare. **Provvisorio:** segno vuoto e parola «Provvisorio»; certo: segno pieno.
- **Dietro un tocco:** riepilogo (precisione «circa 72», conteggi, `fuoriMia` con «Allena questa posizione», «Allena gli errori»), aperto a fine analisi come foglio.
- Stati: senza motivo: la linea e `stato.spiegazioneMancante`; nessun errore trovato: `analisi.nessunErrore`.

### 4.25 I tuoi errori (H36) — 10
Barra con avanzamento (massimo 5); scacchiera; «Trova di meglio»; esito con timbro: «Giusta», «Va bene anche questa», «Sbagliata», «Non riesco a giudicarla.» (senza voto); «Controllo…» con maestro `riflette`; «Avanti». Vuoto: `errori.vuoto`.

### 4.26 Primi passi e primo avvio (H38) — 25 per passo
- Primo avvio: benvenuto con maestro 132; lingua (segmentato, proposta dal sistema); «Sai già muovere i pezzi?» due pulsanti; colore; aperture; «Da dove parti» facoltativo; installa; archiviazione.
- **Primi passi:** barra con «Tappa n di 6» e testuale «So già muovere i pezzi»; una frase o due (testi H14); scacchiera grande, casa bersaglio con cerchio e nome letto (`passi.casaSegnata`); 3 esercizi; errore: il pezzo torna, niente timbro rosso. Fine tappa: timbro, «Avanti»; fine: «Ora sai muovere i pezzi.», «La prima apertura». 820/1366: scacchiera e colonna.
- Testi H14 mancanti o non approvati: le tappe non compaiono.

### 4.27 Statistiche (H24) — 15
Barra; segmentato 7, 30, 365; riquadri: punti (largo), ricordate %, serie, errori (largo, apre la mappa). Vuoto: `stat.vuoto`. 1366: 4 colonne.

### 4.28 Tastiera e Scorciatoie (H40)
Restano `DESIGN.md` 7. In più: G poi O, A, P, L, T (Oggi, Aperture, Puzzle, Palestra, Partite); P pausa nelle gare a tempo; 1, 2, 3 in Valuta. «?» apre il pannello `tasti.*`.

## 5. Testi
Fonte: `src/testi/it.ts` e `en.ts` (stesse chiavi, controllate da `tsc` e da `testi.test.ts`). `{x}` è un segnaposto; le chiavi `.uno` sono il singolare (`{n} === 1`). I frontend-dev aggiungono il caricamento (una sola lingua scaricata, `<html lang>` aggiornato) e le chiavi che mancano, sempre in tutte e due.
I nomi dei pezzi e delle aperture nelle mosse restano quelli di `notazione.ts` e dei dati (in inglese: nome originale). Gli spazi per i testi si provano con la lingua più lunga.
Non ci sono qui: spiegazioni, lezioni di Primi passi, crediti (dati, con le loro regole).

**Menù e comandi comuni**

| Chiave | Italiano | Inglese |
|---|---|---|
| `nav.etichetta` | Menù | Menu |
| `nav.oggi` | Oggi | Today |
| `nav.aperture` | Aperture | Openings |
| `nav.puzzle` | Puzzle | Puzzles |
| `nav.palestra` | Palestra | Gym |
| `nav.partite` | Partite | Games |
| `nav.marchio` | Scacchi Aperture, vai a Oggi | Scacchi Aperture, go to Today |
| `comune.indietro` | Indietro | Back |
| `comune.esci` | Esci | Exit |
| `comune.chiudi` | Chiudi | Close |
| `comune.avanti` | Avanti | Next |
| `comune.fatto` | Fatto | Done |
| `comune.annulla` | Annulla | Cancel |
| `comune.riprova` | Riprova | Try again |
| `comune.inizia` | Inizia | Start |
| `comune.gioca` | Gioca | Play |
| `comune.ancora` | Ancora | Again |
| `comune.continua` | Continua | Continue |
| `comune.salta` | Salta | Skip |
| `comune.conferma` | Conferma | Confirm |
| `comune.salva` | Salva | Save |
| `comune.salvato` | Salvato | Saved |
| `comune.si` | Sì | Yes |
| `comune.no` | No | No |
| `comune.giraScacchiera` | Gira la scacchiera | Flip board |
| `comune.mossaPrecedente` | Mossa precedente | Previous move |
| `comune.mossaSuccessiva` | Mossa successiva | Next move |
| `comune.tornaOggi` | Torna a Oggi | Back to Today |
| `comune.pausa` | Pausa | Pause |
| `comune.riprendi` | Riprendi | Resume |
| `comune.min` | {n} min | {n} min |
| `comune.minuti` | {n}′ | {n}′ |
| `comune.di` | {fatte} di {totale} | {fatte} of {totale} |
| `colore.bianco` | Bianco | White |
| `colore.nero` | Nero | Black |
| `colore.muoveBianco` | Muove il Bianco | White to move |
| `colore.muoveNero` | Muove il Nero | Black to move |
| `colore.toccaATe` | Tocca a te | Your turn |

**Stati comuni**

| Chiave | Italiano | Inglese |
|---|---|---|
| `stato.caricamento` | Carico… | Loading… |
| `stato.errore` | Non riesco ad aprire questi dati. | I can’t open this data. |
| `stato.nonSalvato` | Non riesco a salvare questo risultato. | I can’t save this result. |
| `stato.senzaRete` | Non è ancora sul dispositivo. Collegati una volta. | Not on this device yet. Go online once. |
| `stato.analisiMancante` | Analisi non disponibile. | Analysis not available. |
| `stato.spiegazioneMancante` | Spiegazione non disponibile. | Explanation not available. |
| `aggiorna.pronta` | Nuova versione pronta | New version ready |
| `aggiorna.aggiorna` | Aggiorna | Update |
| `aggiorna.dopo` | Dopo | Later |
| `backup.promemoria` | Fai una copia dei tuoi progressi. | Back up your progress. |

**Scacchiera, mosse, spiegazioni**

| Chiave | Italiano | Inglese |
|---|---|---|
| `scacchiera.nome` | Scacchiera, {colore} in basso | Board, {colore} at the bottom |
| `scacchiera.digita` | Scrivi la mossa | Type your move |
| `pezzo.re` | re | king |
| `pezzo.donna` | donna | queen |
| `pezzo.torre` | torre | rook |
| `pezzo.alfiere` | alfiere | bishop |
| `pezzo.cavallo` | cavallo | knight |
| `pezzo.pedone` | pedone | pawn |
| `disegna.attiva` | Disegna frecce | Draw arrows |
| `disegna.cancella` | Cancella i segni | Clear drawings |
| `spiega.diPiu` | Di più | More |
| `spiega.approfondisci` | Approfondisci | Go deeper |
| `spiega.titolo` | Spiegazione | Explanation |
| `spiega.chiudi` | Chiudi la spiegazione | Close explanation |
| `mosse.striscia` | Mosse della partita | Game moves |
| `mosse.varianti` | Varianti | Variations |
| `valutazione.nome` | Valutazione {valore}: meglio il {colore} | Evaluation {valore}: {colore} is better |
| `valutazione.pari` | Valutazione {valore}: posizione pari | Evaluation {valore}: level position |
| `grafico.nome` | Vantaggio mossa per mossa. Mossa {mossa}: {valore} | Advantage move by move. Move {mossa}: {valore} |
| `esito.giusta` | Giusta | Correct |
| `esito.sbagliata` | Sbagliata | Wrong |
| `esito.vaBene` | Va bene | Fine too |
| `esito.quasi` | Vicino | Close |

**Oggi**

| Chiave | Italiano | Inglese |
|---|---|---|
| `oggi.giorni` | giorni | days |
| `oggi.giorni.uno` | giorno | day |
| `oggi.comincia` | Comincia oggi | Start today |
| `oggi.ripasso` | Ripasso | Review |
| `oggi.novita` | Novità | New line |
| `oggi.puzzle` | Puzzle | Puzzles |
| `oggi.daFare` | da fare | to do |
| `oggi.fatta` | fatto | done |
| `oggi.continua` | Continua | Continue |
| `oggi.programma` | Programma di oggi: {fatte} parti su {totale} fatte | Today’s plan: {fatte} of {totale} parts done |
| `oggi.personalizza` | Personalizza | Customise |
| `settimana.nome` | Questa settimana: {n} giorni fatti. Come conta la serie | This week: {n} days done. How the streak works |
| `settimana.iniziali` | L M M G V S D | M T W T F S S |
| `settimana.lun` | lunedì | Monday |
| `settimana.mar` | martedì | Tuesday |
| `settimana.mer` | mercoledì | Wednesday |
| `settimana.gio` | giovedì | Thursday |
| `settimana.ven` | venerdì | Friday |
| `settimana.sab` | sabato | Saturday |
| `settimana.dom` | domenica | Sunday |
| `settimana.vale` | fatto | done |
| `settimana.riposo` | riposo | rest day |
| `settimana.vuoto` | vuoto | empty |
| `settimana.inCorso` | in corso | in progress |
| `settimana.futuro` | da venire | to come |
| `settimana.R` | R | R |
| `finito.titolo` | Fatto per oggi | Done for today |
| `finito.domani` | A domani. | See you tomorrow. |
| `finito.mosse` | mosse | moves |
| `finito.nuove` | nuove | new |
| `finito.puzzle` | puzzle | puzzles |

**Regole della serie**

| Chiave | Italiano | Inglese |
|---|---|---|
| `serie.titolo` | Come conta la serie | How the streak works |
| `serie.valeTitolo` | Un giorno vale se… | A day counts if… |
| `serie.vale` | rispondi ad almeno 5 posizioni senza aiuto. Anche sbagliando. | you answer at least 5 positions without help. Mistakes count. |
| `serie.riposoTitolo` | Riposo | Rest days |
| `serie.riposo` | Due giorni a settimana puoi saltare: la serie resta. | Skip two days a week: your streak stays. |
| `serie.oltreTitolo` | Se salti di più | If you skip more |
| `serie.oltre` | La serie riparte. I giorni fatti restano. | The streak restarts. Your days stay. |
| `serie.attuale` | Serie | Streak |
| `serie.totale` | Giorni in tutto | Days in total |
| `serie.quando` | Quando studi? | When do you study? |
| `serie.mattina` | Mattina | Morning |
| `serie.pausa` | Pausa | Break |
| `serie.cena` | Dopo cena | After dinner |
| `serie.calendario` | Aggiungi al calendario | Add to calendar |
| `serie.evento` | Scacchi: il programma di oggi | Chess: today’s plan |
| `serie.capito` | Ho capito | Got it |

**Riquadri**

| Chiave | Italiano | Inglese |
|---|---|---|
| `riquadro.punti` | Punti | Rating |
| `riquadro.rivedere` | Da rivedere | To review |
| `riquadro.errori` | Errori | Mistakes |
| `riquadro.linee` | Linee | Lines |
| `riquadro.ricordate` | Mosse ricordate | Moves recalled |
| `riquadro.gravi` | Errori gravi | Blunders |
| `riquadro.record` | Record gara | Best run |
| `riquadro.sfida` | Sfida del giorno | Daily challenge |
| `riquadro.settimana` | Settimana | Week |
| `riquadro.programma` | Programma | Plan |
| `riquadro.andamento` | Punti | Rating |
| `riquadro.partita` | Ultima partita | Last game |
| `riquadro.giorni` | Ultime 5 settimane | Last 5 weeks |
| `riquadro.linea` | Linea del giorno | Line of the day |
| `riquadro.nessunRivedere` | Nessuna mossa da rivedere | Nothing to review |
| `riquadro.pochiErrori` | Ancora pochi dati | Not enough data yet |
| `riquadro.importa` | Importa una partita | Import a game |
| `riquadro.scegliApertura` | Scegli un’apertura | Choose an opening |
| `riquadro.nessunaGara` | Nessuna gara | No runs yet |
| `riquadro.guasto` | Non disponibile | Not available |
| `riquadro.trattino` | — | — |
| `riquadro.puntiNome` | Punti puzzle: {n}. Apri le statistiche | Puzzle rating: {n}. Open statistics |
| `riquadro.andamentoNome` | Andamento dei punti: da {da} a {a} | Rating trend: from {da} to {a} |
| `riquadro.rivedereNome` | Posizione da rivedere. Allenala | Position to review. Train it |
| `riquadro.sfidaNome` | Gioca la sfida del giorno | Play the daily challenge |

**Personalizza e aspetto**

| Chiave | Italiano | Inglese |
|---|---|---|
| `pers.titolo` | Personalizza | Customise |
| `pers.modello` | Modello | Layout |
| `pers.pulita` | Pulita | Clean |
| `pers.completa` | Completa | Full |
| `pers.mia` | Mia | Mine |
| `pers.ordina` | Ordina | Reorder |
| `pers.aspetto` | Aspetto | Appearance |
| `pers.impostazioni` | Impostazioni | Settings |
| `pers.ripristina` | Ripristina | Reset |
| `pers.sempreAcceso` | Sempre acceso | Always on |
| `ordine.titolo` | Ordina | Reorder |
| `ordine.su` | Sposta su: {nome} | Move up: {nome} |
| `ordine.giu` | Sposta giù: {nome} | Move down: {nome} |
| `ordine.trascina` | Trascina {nome} | Drag {nome} |
| `ordine.posto` | {nome}: posto {n} di {totale} | {nome}: position {n} of {totale} |
| `aspetto.titolo` | Aspetto | Appearance |
| `aspetto.colori` | Colori | Colours |
| `aspetto.registro` | Registro | Ledger |
| `aspetto.circolo` | Circolo | Club |
| `aspetto.legno` | Legno | Wood |
| `aspetto.contrasto` | Contrasto | Contrast |
| `aspetto.luce` | Luce | Light |
| `aspetto.auto` | Auto | Auto |
| `aspetto.automatico` | Automatico | Automatic |
| `aspetto.chiaro` | Chiaro | Light |
| `aspetto.scuro` | Scuro | Dark |
| `aspetto.maestro` | Maestro | Coach |
| `aspetto.postoMaestro` | Posto del maestro | Coach position |
| `aspetto.inAlto` | In alto | Top |
| `aspetto.inBasso` | In basso | Bottom |
| `aspetto.notazione` | Notazione | Notation |
| `aspetto.figurine` | Figurine | Figurines |
| `aspetto.lettere` | Lettere | Letters |

**Impostazioni**

| Chiave | Italiano | Inglese |
|---|---|---|
| `imp.titolo` | Impostazioni | Settings |
| `imp.lingua` | Lingua | Language |
| `imp.italiano` | Italiano | Italiano |
| `imp.inglese` | English | English |
| `imp.minuti` | Minuti al giorno | Minutes a day |
| `imp.suoni` | Suoni | Sounds |
| `imp.movimento` | Riduci animazioni | Reduce motion |
| `imp.backup` | Backup | Backup |
| `imp.crediti` | Crediti | Credits |
| `imp.daDoveParti` | Da dove parti | Starting point |
| `imp.ripassi` | Ripassi | Reviews |
| `imp.tuttaLinea` | Tutta la linea | Whole line |
| `imp.soloPosizione` | Solo la posizione | Position only |
| `imp.scorciatoie` | Scorciatoie | Shortcuts |
| `imp.avanzate` | Avanzate | Advanced |

**Aperture, Esplora, scheda, linee, posizione**

| Chiave | Italiano | Inglese |
|---|---|---|
| `aperture.titolo` | Aperture | Openings |
| `aperture.cercaTutte` | Cerca tra tutte le aperture | Search all openings |
| `aperture.esplora` | Esplora | Explore |
| `aperture.imparata` | {nome}: {percento}% imparata | {nome}: {percento}% learned |
| `aperture.vuoto` | Nessuna apertura, per ora. | No openings yet. |
| `aperture.aggiungi` | Aggiungi apertura | Add opening |
| `aperture.perCominciare` | Per cominciare | To get started |
| `aperture.scegli` | Scegli | Choose |
| `aperture.scelta` | Scelta | Chosen |
| `aperture.togli` | Togli | Remove |
| `aperture.tolta` | Apertura tolta | Opening removed |
| `esplora.titolo` | Esplora | Explore |
| `esplora.cerca` | Cerca | Search |
| `esplora.cercaNome` | Cerca un’apertura | Search for an opening |
| `esplora.nessuna` | Nessuna apertura con questo nome. | No opening by that name. |
| `scheda.linee` | Linee | Lines |
| `scheda.impara` | Impara questa linea | Learn this line |
| `scheda.giocaApertura` | Gioca l’apertura | Play the opening |
| `scheda.mosse` | {fatte} di {totale} mosse | {fatte} of {totale} moves |
| `scheda.daIniziare` | Da iniziare | Not started |
| `scheda.inCorso` | In corso | In progress |
| `scheda.imparata` | Imparata | Learned |
| `scheda.comeBianco` | Con il Bianco | As White |
| `scheda.comeNero` | Con il Nero | As Black |
| `posizione.allena` | Allena | Train |
| `posizione.mosse` | Mosse | Moves |
| `posizione.nessunaMossa` | Qui la linea finisce. | The line ends here. |

**Allenamento**

| Chiave | Italiano | Inglese |
|---|---|---|
| `all.impara` | Impara | Learn |
| `all.ripeti` | Senza aiuto | No help |
| `all.ripassi` | Ripassi | Reviews |
| `all.provaFinale` | Prova finale | Final test |
| `all.gioca` | Gioca l’apertura | Play the opening |
| `all.avanzamento` | {fatte} di {totale} | {fatte} of {totale} |
| `all.suggerimento` | Aiuto | Hint |
| `all.mostra` | Mostra la mossa | Show the move |
| `all.rigioca` | Rigiocala | Play it again |
| `all.lineaImparata` | Linea imparata | Line learned |
| `all.laSoGia` | La so già | I know it |
| `all.laSoGiaNome` | La so già: gioca la linea senza aiuto | I know it: play the line without help |
| `all.continuaProva` | Continua la prova | Keep testing |
| `all.soloRipassi` | Oggi solo ripassi. | Reviews only today. |
| `all.niente` | Niente da ripassare. | Nothing to review. |
| `all.risultato` | {g} su {t} al primo colpo | {g} of {t} first time |

**Da dove parti**

| Chiave | Italiano | Inglese |
|---|---|---|
| `parti.titolo` | Da dove parti | Starting point |
| `parti.intro` | Tre passi, pochi minuti. | Three steps, a few minutes. |
| `parti.tempo` | Quanto tempo hai? | How much time? |
| `parti.aperture` | Cosa sai già? | What do you know? |
| `parti.tattica` | Sei puzzle | Six puzzles |
| `parti.programma` | Il tuo programma | Your plan |
| `parti.sai` | mosse che sai | moves you know |
| `parti.nuove` | nuove al giorno | new a day |
| `parti.minuti` | minuti al giorno | minutes a day |
| `parti.puzzleDa` | puzzle da | puzzles from |
| `parti.modifica` | Modifica | Edit |

**Puzzle**

| Chiave | Italiano | Inglese |
|---|---|---|
| `puzzle.punti` | punti | rating |
| `puzzle.provvisorio` | provvisorio | provisional |
| `puzzle.risolvi` | Risolvi | Solve |
| `puzzle.tema` | Scegli un tema | Pick a theme |
| `puzzle.mieAperture` | Dalle mie aperture | From my openings |
| `puzzle.sbagliati` | Sbagliati | Missed |
| `puzzle.soluzione` | Soluzione | Solution |
| `puzzle.aiuto` | Aiuto | Hint |
| `puzzle.mosseDaTrovare` | {n} mosse da trovare | {n} moves to find |
| `puzzle.mosseDaTrovare.uno` | Una mossa da trovare | One move to find |
| `puzzle.risolto` | Risolto | Solved |
| `puzzle.nonRisolto` | Non risolto | Not solved |
| `puzzle.variazione` | {delta} punti, ora {n} | {delta} rating, now {n} |
| `puzzle.finiti` | Hai visto tutti questi puzzle. | You’ve seen all these puzzles. |

**Palestra**

| Chiave | Italiano | Inglese |
|---|---|---|
| `pal.titolo` | Palestra | Gym |
| `pal.info` | Come funzionano i giochi | How the games work |
| `pal.sfida` | Sfida del giorno | Daily challenge |
| `pal.errore` | Fino all’errore | Sudden death |
| `pal.tempo` | A tempo | Against time |
| `pal.duello` | Duello | Duel |
| `pal.inDue` | In due | Two players |
| `pal.valuta` | Valuta | Evaluate |
| `pal.elo` | Indovina l’Elo | Guess the Elo |
| `pal.indovina` | Indovina mossa | Guess the move |
| `pal.linea` | Linea | Line |
| `pal.corso` | Corso | Course |
| `pal.record` | {nome}, record {n} | {nome}, best {n} |
| `pal.infoErrore` | Rispondi finché non sbagli. | Answer until you miss. |
| `pal.infoTempo` | Più risposte giuste nel tempo. | Most correct answers in time. |
| `pal.infoDuello` | Stesse posizioni, via link. | Same positions, by link. |
| `pal.infoInDue` | Un telefono, una mossa a testa. | One phone, one move each. |
| `pal.infoValuta` | Chi sta meglio? | Who is better? |
| `pal.infoElo` | Che punteggio hanno i giocatori? | What are the players rated? |
| `pal.infoIndovina` | Le mosse di una partita vera. | Moves from a real game. |
| `pal.infoLinea` | Una linea al giorno. | One line a day. |
| `pal.infoCorso` | Lezioni brevi. | Short lessons. |

**Sfida del giorno e risultato da condividere**

| Chiave | Italiano | Inglese |
|---|---|---|
| `giorno.titolo` | Sfida del giorno | Daily challenge |
| `giorno.domanda` | {n} di 5 | {n} of 5 |
| `giorno.fatta` | Fatta | Done |
| `giorno.punti` | {g} su 5 | {g} of 5 |
| `giorno.rivedi` | Rivedi | Review |
| `giorno.condividi` | Condividi | Share |
| `giorno.copiato` | Copiato | Copied |
| `giorno.copiaQui` | Copia questo testo | Copy this text |
| `giorno.testoTitolo` | Scacchi Aperture · sfida del {data} ({edizione}) | Scacchi Aperture · challenge, {data} ({edizione}) |
| `giorno.testoPunti` | {g} su {t} | {g} of {t} |
| `giorno.domani` | A domani. | See you tomorrow. |
| `giorno.nonAncora` | La sfida non è ancora cominciata. | The challenge hasn’t started yet. |

**Gare**

| Chiave | Italiano | Inglese |
|---|---|---|
| `gara.diFila` | di fila | in a row |
| `gara.record` | record | best |
| `gara.recordNuovo` | Nuovo record | New best |
| `gara.finita` | Finita | Over |
| `gara.tutte` | Hai finito tutte le posizioni. | You’ve done every position. |
| `gara.ripassa` | Ripassa | Review |
| `gara.sfidaAmico` | Sfida un amico con un link | Challenge a friend with a link |
| `gara.senzaAnalisi` | Analisi non disponibile. Vale zero. | No analysis. No points. |
| `gara.chiusaDati` | Troppe mosse senza analisi. | Too many moves without analysis. |
| `gara.aperture` | Aperture | Openings |
| `gara.consigliate` | Meglio tre aperture. | Three openings work best. |
| `gara.scegliAperture` | Scegli le aperture | Choose openings |
| `tempo.titolo` | A tempo | Against time |
| `tempo.cosa` | Che cosa | What |
| `tempo.aperture` | Aperture | Openings |
| `tempo.mie` | Le mie posizioni | My positions |
| `tempo.puzzle` | Puzzle | Puzzles |
| `tempo.durata` | Tempo | Time |
| `tempo.senzaLimite` | Senza limite | No limit |
| `tempo.servono` | Servono almeno 5 posizioni studiate. | You need 5 studied positions. |
| `tempo.finito` | Tempo finito. Chiudi questa. | Time’s up. Finish this one. |
| `tempo.inPausa` | In pausa | Paused |
| `tempo.finisci` | Finisci | Finish |
| `tempo.rimasto` | Restano {tempo} | {tempo} left |
| `tempo.risultato` | giuste su {t} | correct of {t} |
| `tempo.nessuna` | Nessuna risposta. Va bene così. | No answers. That’s fine. |
| `duello.titolo` | Duello | Duel |
| `duello.spiega` | Stesse posizioni per tutti e due. | Same positions for both. |
| `duello.crea` | Gioca e crea il link | Play and create link |
| `duello.invito` | Sfida ricevuta | You’ve been challenged |
| `duello.daBattere` | da battere | to beat |
| `duello.tu` | Tu | You |
| `duello.chiInvita` | Chi ti ha invitato | Your challenger |
| `duello.manda` | Manda il link | Send link |
| `duello.rispondi` | Rimanda il risultato | Send your score back |
| `duello.linkIncompleto` | Il link è incompleto. Fattelo rimandare. | The link is incomplete. Ask again. |
| `duello.appNuova` | Questo invito viene da un’app più recente. | This invite is from a newer app. |
| `duello.datiDiversi` | Dati diversi: niente confronto. | Different data: no comparison. |
| `duello.giaGiocato` | Già giocato: conta il primo. | Already played: first try counts. |
| `duello.testo` | Ho fatto {n}. Ci provi? | I scored {n}. Your turn? |
| `botta.titolo` | In due | Two players |
| `botta.nomeA` | Giocatore 1 | Player 1 |
| `botta.nomeB` | Giocatore 2 | Player 2 |
| `botta.tocca` | Tocca a {nome} | {nome} to move |
| `botta.passa` | Passa il telefono | Pass the phone |
| `botta.sonoPronto` | Ci sono | Ready |
| `botta.ultima` | Ultima possibilità | Last chance |
| `botta.vince` | Vince {nome} | {nome} wins |
| `botta.pari` | Pari | Draw |
| `botta.rivincita` | Rivincita | Rematch |

**Valuta la posizione**

| Chiave | Italiano | Inglese |
|---|---|---|
| `valuta.domanda` | Chi sta meglio? | Who is better? |
| `valuta.bianco` | Bianco | White |
| `valuta.pari` | Pari | Level |
| `valuta.nero` | Nero | Black |
| `valuta.regole` | Regole | Rules |
| `valuta.spiega` | Pari: tra −0,3 e +0,3. Meglio: da 1,0. | Level: −0.3 to +0.3. Better: from 1.0. |
| `valuta.giusto` | Giusto | Correct |
| `valuta.quasi` | Quasi | Almost |
| `valuta.no` | No | No |
| `valuta.posizione` | Posizione {n} di {t} | Position {n} of {t} |
| `valuta.risultato` | giuste su {t} | correct of {t} |
| `valuta.apri` | Vai a {nome} | Open {nome} |

**Indovina l'Elo**

| Chiave | Italiano | Inglese |
|---|---|---|
| `elo.domanda` | Che Elo? | What Elo? |
| `elo.cursore` | Elo | Elo |
| `elo.meno` | Meno 50 | Minus 50 |
| `elo.piu` | Più 50 | Plus 50 |
| `elo.regole` | Come si calcola | How it works |
| `elo.spiega` | Punteggio Lichess rapid. Non è l’Elo FIDE né quello di Chess.com. Una partita sola dice poco. | Lichess rapid rating. Not FIDE or Chess.com. One game says little. |
| `elo.giusto` | Giusto! | Spot on! |
| `elo.vicino` | Vicino! | Close! |
| `elo.lontano` | Lontano | Far off |
| `elo.era` | Era | It was |
| `elo.tu` | Tu: {n} | You: {n} |
| `elo.confronto` | Hai detto {tu}, era {vero} | You said {tu}, it was {vero} |
| `elo.rivedi` | Rivedi la partita | Replay the game |

**Linea del giorno**

| Chiave | Italiano | Inglese |
|---|---|---|
| `linea.titolo` | Linea del giorno | Line of the day |
| `linea.mossa` | Mossa {n} di {t} | Move {n} of {t} |
| `linea.provaSubito` | Prova subito | Try now |
| `linea.prova` | Prova a giocarla | Now play it |
| `linea.esercizio` | I ripassi non cambiano. | Reviews are unchanged. |
| `linea.riguarda` | Riguarda la linea | Watch again |
| `linea.fatta` | Fatta, per oggi. | Done for today. |
| `linea.nessuna` | Oggi nessuna linea. | No line today. |
| `linea.proposta` | Linea proposta | Suggested line |

**I miei errori (mappa)**

| Chiave | Italiano | Inglese |
|---|---|---|
| `mappa.titolo` | I miei errori | My mistakes |
| `mappa.tutti` | Tutti | All |
| `mappa.trenta` | 30 giorni | 30 days |
| `mappa.sempre` | Sempre | All time |
| `mappa.perApertura` | Per apertura | By opening |
| `mappa.posizioni` | Posizioni | Positions |
| `mappa.temi` | Temi dei puzzle | Puzzle themes |
| `mappa.quota` | {x} errori su {y} | {x} mistakes of {y} |
| `mappa.hai` | Hai giocato | You played |
| `mappa.repertorio` | Repertorio | Repertoire |
| `mappa.allena` | Allena queste | Train these |
| `mappa.allenaUna` | Allena questa posizione | Train this position |
| `mappa.allenaTema` | Allena il tema {tema} | Train theme: {tema} |
| `mappa.togliFiltro` | Togli il filtro {nome} | Remove filter {nome} |
| `mappa.vuoto` | Qui vedrai dove sbagli di più. | Your mistakes will show up here. |
| `mappa.poche` | {n} di 20 risposte | {n} of 20 answers |
| `mappa.nessuna` | Nessuna posizione sbagliata due volte. | No position missed twice. |

**Maestri (indovina la mossa)**

| Chiave | Italiano | Inglese |
|---|---|---|
| `maestri.titolo` | Indovina la mossa | Guess the move |
| `maestri.intro` | Gioca le mosse di chi ha vinto. | Play the winner’s moves. |
| `maestri.riprendi` | Riprendi | Resume |
| `maestri.nuova` | Nuova partita | New game |
| `maestri.scegli` | Scegli tu | Browse |
| `maestri.altre` | Altre | More |
| `maestri.apertura` | L’apertura | The opening |
| `maestri.domanda` | Che cosa ha giocato? | What was played? |
| `maestri.mostra` | Mostra la mossa | Show the move |
| `maestri.uguale` | È la mossa della partita. | That’s the game move. |
| `maestri.equivalente` | Va bene. Nella partita: | Fine too. The game had: |
| `maestri.peggiore` | Più forte la mossa della partita: | The game move is stronger: |
| `maestri.ignota` | Senza analisi. Nella partita: | No analysis. The game had: |
| `maestri.tua` | Tua {valore} | Yours {valore} |
| `maestri.partita` | Partita {valore} | Game {valore} |
| `maestri.fine` | Partita finita | Game over |
| `maestri.vinto` | Ha vinto {nome} | {nome} won |
| `maestri.buone` | mosse buone | good moves |
| `maestri.uguali` | uguali | matched |
| `maestri.lasciare` | Lasciare la partita a metà? | Leave the game unfinished? |
| `maestri.lascia` | Lascia | Leave |
| `maestri.nessuna` | Nessuna partita per questa apertura. | No games for this opening. |
| `maestri.vediTutte` | Vedi tutte | See all |
| `maestri.tutteGiocate` | Le hai giocate tutte. | You’ve played them all. |
| `maestri.nonCe` | Questa partita non c’è più. | This game is gone. |

**Partite e importazione**

| Chiave | Italiano | Inglese |
|---|---|---|
| `partite.titolo` | Partite | Games |
| `partite.importa` | Importa | Import |
| `partite.nome` | Nome utente | Username |
| `partite.cerca` | Cerca partite | Find games |
| `partite.pgn` | Incolla PGN | Paste PGN |
| `partite.file` | Apri file | Open file |
| `partite.altre` | Altre partite | More games |
| `partite.analizzate` | Analizzate | Analysed |
| `partite.vuoto` | Importa la prima partita. | Import your first game. |
| `partite.colore` | Con che colore giocavi? | Which colour were you? |
| `partite.nonTrovato` | Non trovo questo nome su {sito}. | No such name on {sito}. |
| `partite.attendi` | Riprova tra {n} secondi. | Try again in {n} seconds. |
| `partite.serveRete` | Per cercare serve internet. | Searching needs internet. |
| `partite.nonRisponde` | {sito} non risponde. Incolla il PGN. | {sito} is not responding. Paste the PGN. |
| `partite.pgnRotto` | Non riesco a leggere la partita {n}. | I can’t read game {n}. |
| `partite.troppoCorta` | Troppo corta da analizzare | Too short to analyse |
| `partite.varianti` | {n} partite con altre regole non mostrate. | {n} variant games hidden. |
| `partite.riga` | {bianco} contro {nero}, {risultato} | {bianco} vs {nero}, {risultato} |
| `partite.chesscom` | Chess.com | Chess.com |
| `partite.lichess` | Lichess | Lichess |

**Analisi**

| Chiave | Italiano | Inglese |
|---|---|---|
| `analisi.analizzo` | Analizzo {n} di {t} | Analysing {n} of {t} |
| `analisi.ferma` | Ferma | Stop |
| `analisi.riprendi` | Riprendi l’analisi | Resume analysis |
| `analisi.precisione` | Precisione | Accuracy |
| `analisi.circa` | circa {n} | about {n} |
| `analisi.provvisorio` | Provvisorio | Provisional |
| `analisi.daControllare` | Da controllare | To be checked |
| `analisi.ottima` | Ottima | Excellent |
| `analisi.buona` | Buona | Good |
| `analisi.imprecisione` | Possibile imprecisione | Possible inaccuracy |
| `analisi.errore` | Errore | Mistake |
| `analisi.grave` | Errore grave | Blunder |
| `analisi.libro` | Dal repertorio | From your repertoire |
| `analisi.riprova` | Riprova | Retry |
| `analisi.nessunErrore` | Non ho trovato errori. | I found no mistakes. |
| `analisi.rispostaForte` | La risposta più forte: | Strongest reply: |
| `analisi.avversario` | Qui potevi: | Here you could have: |
| `analisi.fuoriMia` | Nel repertorio giochi {mossa} | Your repertoire plays {mossa} |
| `analisi.fuoriAvversario` | Avversario fuori linea: {mossa} | Opponent left the line: {mossa} |
| `analisi.fineLinea` | Linea seguita fino in fondo. | You followed the line to the end. |
| `analisi.allenaErrori` | Allena gli errori | Train your mistakes |
| `analisi.chiudi` | Chiudi la partita | Close game |

**I tuoi errori (esercizi)**

| Chiave | Italiano | Inglese |
|---|---|---|
| `errori.titolo` | I tuoi errori | Your mistakes |
| `errori.domanda` | Trova di meglio | Find something better |
| `errori.vaBene` | Va bene anche questa | This works too |
| `errori.nonGiudico` | Non riesco a giudicarla. | I can’t judge that one. |
| `errori.analizzo` | Controllo… | Checking… |
| `errori.oggi` | {n} da rivedere | {n} to review |
| `errori.vuoto` | Nessun esercizio. Analizza una partita. | No exercises. Analyse a game. |

**Primi passi e primo avvio**

| Chiave | Italiano | Inglese |
|---|---|---|
| `passi.titolo` | Primi passi | First steps |
| `passi.domanda` | Sai già muovere i pezzi? | Do you know how the pieces move? |
| `passi.si` | Sì, so muoverli | Yes, I do |
| `passi.no` | No, insegnami | No, teach me |
| `passi.so` | So già muovere i pezzi | I already know the moves |
| `passi.tappa` | Tappa {n} di 6 | Step {n} of 6 |
| `passi.porta` | Porta il pezzo sulla casa segnata | Take the piece to the marked square |
| `passi.cattura` | Cattura | Capture |
| `passi.tocca` | Tocca tutte le case dove va | Tap every square it can reach |
| `passi.scacco` | Dai scacco | Give check |
| `passi.matto` | Dai matto in una mossa | Mate in one |
| `passi.finita` | Tappa fatta | Step done |
| `passi.fine` | Ora sai muovere i pezzi. | Now you know the moves. |
| `passi.primaApertura` | La prima apertura | Your first opening |
| `passi.casaSegnata` | casa segnata: {casa} | marked square: {casa} |
| `avvio.benvenuto` | Benvenuto | Welcome |
| `avvio.colore` | Con che colore giochi? | Which colour do you play? |
| `avvio.entrambi` | Entrambi | Both |
| `avvio.installa` | Installa l’app | Install the app |
| `avvio.dopo` | Più tardi | Later |
| `avvio.archivio` | I progressi restano su questo dispositivo. | Progress stays on this device. |

**Statistiche, corso, crediti**

| Chiave | Italiano | Inglese |
|---|---|---|
| `stat.titolo` | Statistiche | Statistics |
| `stat.periodo` | Periodo in giorni | Period in days |
| `stat.ricordate` | Ricordate | Recalled |
| `stat.serie` | Serie | Streak |
| `stat.vuoto` | Ancora nessun dato. | No data yet. |
| `corso.titolo` | Corso | Course |
| `corso.vuoto` | Nessuna lezione, per ora. | No lessons yet. |
| `crediti.titolo` | Crediti e licenze | Credits and licences |
| `crediti.progetto` | Progetto | Project |
| `crediti.licenza` | Licenza | Licence |
| `crediti.caratteri` | Caratteri | Fonts |
| `crediti.partite` | Partite dei Maestri | Master games |
| `crediti.apriLink` | Apri il sito di {nome} | Open the {nome} website |

**Scorciatoie**

| Chiave | Italiano | Inglese |
|---|---|---|
| `tasti.titolo` | Scorciatoie | Shortcuts |
| `tasti.indietroAvanti` | Mossa indietro o avanti | Previous or next move |
| `tasti.gira` | Gira la scacchiera | Flip board |
| `tasti.avanti` | Avanti o conferma | Next or confirm |
| `tasti.chiudi` | Chiudi | Close |
| `tasti.aiuto` | Aiuto | Hint |
| `tasti.spiegazione` | Spiegazione | Explanation |
| `tasti.notazione` | Notazione | Notation |
| `tasti.digita` | Scrivi la mossa | Type a move |
| `tasti.vai` | Vai a una sezione | Go to a section |
| `tasti.pausa` | Pausa | Pause |
| `tasti.elenco` | Questo elenco | This list |

**Maestri di studio: nomi, disegni, battute (approvate dall'utente)**

| Chiave | Italiano | Inglese |
|---|---|---|
| `maestro.ada.nome` | Ada | Ada |
| `maestro.bruno.nome` | Bruno | Bruno |
| `maestro.tasso.nome` | Tasso | Tasso |
| `maestro.alt.spiega` | {nome} spiega | {nome} explaining |
| `maestro.alt.approva` | {nome} approva | {nome} approving |
| `maestro.alt.avverte` | {nome} avverte | {nome} warning |
| `maestro.alt.riflette` | {nome} riflette | {nome} thinking |
| `maestro.bruno.saluto` | Buongiorno. Si lavora. | Morning. Let’s work. |
| `maestro.bruno.giusto` | Esatto. Non ti abituare ai complimenti. | Correct. Don’t get used to praise. |
| `maestro.bruno.sbagliato` | Non questa. Capita ai migliori. | Not that one. Happens to the best. |
| `maestro.bruno.fine` | Finito. Niente male, davvero. | Done. Not bad at all. |
| `maestro.bruno.ritorno` | Rieccoti. La scacchiera non si è mossa. | You’re back. The board hasn’t moved. |
| `maestro.bruno.record` | Record nuovo. Prendo nota. | New record. Noted. |
| `maestro.ada.saluto` | Ciao! Che bello averti qui. | Hi! So good to see you here. |
| `maestro.ada.giusto` | Benissimo, proprio così. | Lovely, that’s exactly it. |
| `maestro.ada.sbagliato` | Quasi. Guardiamola insieme. | Nearly. Let’s look together. |
| `maestro.ada.fine` | Ottimo lavoro. Riposati un po'. | Great work. Have a little rest. |
| `maestro.ada.ritorno` | Che piacere rivederti! | How nice to see you again! |
| `maestro.ada.record` | Il tuo record! Che soddisfazione. | Your record! How satisfying. |
| `maestro.tasso.saluto` | Ehilà! Pronti, pezzi, via! | Hey there! Ready, pieces, go! |
| `maestro.tasso.giusto` | Boom! Centro pieno. | Boom! Bullseye. |
| `maestro.tasso.sbagliato` | Ops! La scacchiera fa scherzetti. | Oops! The board plays tricks. |
| `maestro.tasso.fine` | Fatto! Coda in festa. | Done! Happy tail wags. |
| `maestro.tasso.ritorno` | Eccoti! Ti avevo tenuto il posto. | There you are! I saved your spot. |
| `maestro.tasso.record` | Record! Faccio la capriola. | Record! Cue the somersault. |
