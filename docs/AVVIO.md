# Istruzioni di avvio (per te)

## 1. Prepara la sessione nel cloud (una volta)
1. App Claude → scheda **Code** → nuova sessione.
2. Nella riga sotto la casella di testo, scegli l'ambiente **Cloud** e apri le impostazioni dell'ambiente:
   - **Network access:** `Limited`, con **Allow package managers** attivo.
   - **Allowed domains**, uno per riga:
     ```
     lichess.org
     explorer.lichess.ovh
     database.lichess.org
     ```
3. Repository: `scacchi-aperture`. Modello: **Sonnet**. Modalità permessi: **Auto**.

## 2. Primo messaggio (avvio e domande)
Incolla:

```
Agisci come l'agente director descritto in .claude/agents/director.md. Leggi CLAUDE.md e docs/VISION.md ed esegui la Fase 0: ricerca e design in parallelo, poi la specifica tecnica, poi il BACKLOG. Alla fine fammi tutte le domande in un unico messaggio, ognuna con la tua proposta di default. Non costruire nulla finché non rispondo.
```

Rispondi alle domande. Se una proposta di default ti va bene, scrivi solo "ok".

## 3. Secondo messaggio (sviluppo autonomo)
Dopo le tue risposte, incolla:

```
/goal La prima versione descritta in docs/VISION.md è completa secondo docs/SPEC.md. Condizioni verificabili: (1) ogni compito della versione 1 in docs/BACKLOG.md è segnato [x]; (2) nell'ultimo turno hai eseguito e mostrato l'esito di npm run build, npm run test, npm run test:e2e e npm run validate, tutti con codice di uscita 0 e validazione al 100%; (3) nell'ultimo turno hai mostrato il risultato di npm run lighthouse con prestazioni e accessibilità almeno 90 su mobile, oppure, se Lighthouse non può girare in questo ambiente, una misura equivalente motivata in docs/DECISIONS.md; (4) il qa-tester ha completato il collaudo finale completo di tutta l'app su telefono, tablet e PC e il suo rapporto, riportato nella conversazione, non ha problemi bloccanti o importanti aperti; (5) docs/REPORT.md è scritto, tutto è committato e pushato ed è aperta una pull request verso main. I testi dei concetti del corso possono restare in attesa della mia approvazione in docs/CORSO_DA_APPROVARE.md: non bloccano il completamento. Vincoli: rispetta sempre CLAUDE.md, in particolare la Regola n.1 (nessun contenuto scacchistico senza dati) e la regola sulle domande; non unire mai la pull request.
```

## 4. Mentre lavora
- Puoi chiudere il PC: la sessione continua nel cloud. Seguila dall'app Claude sul telefono, scheda **Code**.
- Se si ferma per il limite di utilizzo del piano Pro, riprende al reset. Se resta ferma, scrivi `continua`.
- Se ti fa una domanda importante, rispondi quando puoi: il resto del lavoro lo annota e va avanti.
- Per vedere a che punto è, scrivi `/goal` senza altro testo.

## 5. Alla fine
Il team apre una **pull request** e scrive `docs/REPORT.md`. Prima di unirla, porta qui il riepilogo e la proviamo insieme.
