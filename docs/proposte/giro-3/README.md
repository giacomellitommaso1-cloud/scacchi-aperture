# Terzo giro: meno parole

Sono disegni: i pulsanti non funzionano. I **numeri** (punti, giorni, record, percentuali, Elo, date) sono di esempio. Posizioni, mosse e valutazioni vengono dai dati dell'app.

## Parole per schermata (menù escluso)

| Schermata | Prima | Ora | Tetto |
|---|---|---|---|
| Oggi pulita | 54 | **9** | 15 |
| Oggi completa | 99 | **25** | 35 |
| Allenamento | 36 | **14** | 20 |
| Puzzle | 20 | **6** | 8 |
| Analisi | 28 | **9** | 20 |
| Palestra | 68 | **19** | 20 |
| Fino all'errore / finita | 26 / 32 | **6 / 10** | 10 |
| Valuta / risposta | 26 / 29 | **6 / 2** | 10 |
| Indovina l'Elo / risposta | 21 / 50 | **3 / 4** | 10 |
| Programma finito | 50 | **11** | 15 |
| Oggi su PC, pulita / completa | 75 / 138 | **12 / 25** | 15 / 35 |
| Allenamento / Analisi su PC | 104 / 58 | **14 / 9** | 20 |

Contate da uno script: testi visibili con almeno una lettera; esclusi menù, mosse, scacchiera e numeri.

## Oggi
| Pulita | Completa | Scuro |
|---|---|---|
| ![](oggi-pulita.png) | ![](oggi-completa.png) | ![](oggi-completa-scuro.png) |

| Pulita scura | Finito | Ancora più essenziale |
|---|---|---|
| ![](oggi-pulita-scuro.png) | ![](programma-finito.png) | ![](oggi-essenziale.png) |

| In inglese | In inglese, completa |
|---|---|
| ![](oggi-pulita-en.png) | ![](oggi-completa-en.png) |

| Computer, pulita | Computer, completa |
|---|---|
| ![](pc/oggi-pulita.png) | ![](pc/oggi-completa.png) |
| ![](pc/oggi-pulita-scuro.png) | ![](pc/oggi-completa-scuro.png) |

## Allenamento
| Maestro in alto (iniziale) | In basso | Essenziale |
|---|---|---|
| ![](allenamento-sopra.png) | ![](allenamento-sotto.png) | ![](allenamento-essenziale.png) |

| 1. Frase | 2. «Di più» | 3. «Approfondisci» |
|---|---|---|
| ![](allenamento-sopra.png) | ![](allenamento-base.png) | ![](allenamento-approfondita.png) |

![](pc/allenamento.png)

## Puzzle e Analisi
| Puzzle | Analisi |
|---|---|
| ![](puzzle.png) | ![](analisi.png) |

![](pc/analisi.png)

**Frecce:** quella del maestro è rossa, piena, spessa e bordata di bianco. La tua è sottile, semitrasparente e a L per il cavallo.

## Palestra
| Elenco | Fino all'errore | Finita |
|---|---|---|
| ![](palestra.png) | ![](fino-errore.png) | ![](fino-errore-fine.png) |

| Valuta | Risposta | Indovina l'Elo | Risposta |
|---|---|---|---|
| ![](valuta.png) | ![](valuta-risposta.png) | ![](elo.png) | ![](elo-risposta.png) |

In «Valuta», **pari** è tra −0,3 e +0,3 (si legge dietro la «i»).

## Personalizza e il resto
| Riquadri | Aspetto |
|---|---|
| ![](personalizza.png) | ![](personalizza-aspetto.png) |

| Aperture | Esplora | Statistiche | Impostazioni |
|---|---|---|---|
| ![](aperture.png) | ![](esplora.png) | ![](statistiche.png) | ![](impostazioni.png) |

| Cosa | Dove si trova |
|---|---|
| Corso | riquadro in Palestra |
| Esplora | in Aperture (pulsante o lente) |
| Statistiche | toccando un riquadro di Oggi |
| Impostazioni | in fondo a Personalizza |

## Le voci dei maestri (da approvare)

| Momento | Bruno: asciutto, ironico | Ada: calorosa | Tasso: giocoso |
|---|---|---|---|
| Saluto | Buongiorno. Si lavora. | Ciao! Che bello averti qui. | Ehilà! Pronti, pezzi, via! |
| Giusto | Esatto. Non ti abituare ai complimenti. | Bravissimo, proprio così. | Boom! Centro pieno. |
| Sbagliato | Non questa. Capita ai migliori. | Quasi. Guardiamola insieme. | Ops! La scacchiera fa scherzetti. |
| Fine | Finito. Niente male, davvero. | Ottimo lavoro. Riposati un po'. | Fatto! Coda in festa. |
| Ritorno dopo giorni | Rieccoti. La scacchiera non si è mossa. | Che piacere rivederti! | Eccoti! Ti avevo tenuto il posto. |
| Record | Record nuovo. Prendo nota. | Il tuo record! Che soddisfazione. | Record! Faccio la capriola. |

«Bravissimo» va adattato al genere o sostituito con «Benissimo».

## La frase breve
**Oggi non si può ricavare dai dati.** La prima frase del testo base ha in mediana 16 parole e sta entro le 12 solo nel 21% dei casi (42% per i testi scritti a mano). Il testo base ha in mediana 36 parole, quello approfondito 96.

Serve un campo nuovo `frase` (al massimo 12 parole):
- testi automatici: la scrive lo stesso generatore, con il fatto principale;
- testi a mano: la scrive il coach;
- un controllo in `validate`: lunghezza, mosse legali, niente che non sia nel testo base.

Le tre frasi brevi di queste immagini sono scritte a mano come prova: due riassumono la posizione dopo una verifica sui dati, una sta nel testo base.
