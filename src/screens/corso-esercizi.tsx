// Esercizi di un tema (V1-057): gli stessi puzzle e la stessa schermata di risoluzione di «Puzzle».
import { useEffect, useRef, useState } from 'preact/hooks';
import { apriStorage } from '../app/motore-completo';
import type { Tema } from '../course';
import { lettorePuzzle, registraTentativo, scegliEsercizi, fasciaPuzzle, punteggioAttuale, statoTentativi } from '../puzzles';
import type { Puzzle } from '../puzzles';
import { Pulsante, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { mostraToast } from '../ui/toast';
import { GiocoPuzzle } from './Puzzle';

interface Props {
  tema: Tema;
  quanti: number;
  /** Esercizi già fatti in precedenza (si riparte dal successivo). */
  fatti: number;
  titolo: string;
  etichettaFine: string;
  /** La promessa finisce quando il progresso è salvato. */
  onFatto: (fatti: number) => Promise<void>;
  onFine: () => void;
}

export function Esercizi({ tema, quanti, fatti: fattiOra, titolo, etichettaFine, onFatto, onFine }: Props) {
  // Il punto di partenza resta fisso: `onFatto` aggiorna i progressi mentre la serie va avanti.
  const [fatti] = useState(fattiOra);
  const [serie, setSerie] = useState<Puzzle[] | null>(null);
  const [errore, setErrore] = useState(false);
  const [giro, setGiro] = useState(0);
  const [numero, setNumero] = useState(fatti);
  const vivo = useRef(true);

  useEffect(() => {
    vivo.current = true;
    (async () => {
      const file = await lettorePuzzle().file(`t-${tema}`);
      let stato = statoTentativi([]);
      let punteggio = punteggioAttuale([]).r;
      try {
        const st = await apriStorage();
        const tentativi = await st.puzzleAttempts.list();
        stato = statoTentativi(tentativi);
        punteggio = punteggioAttuale(tentativi, (await st.profile.get())?.puzzleStart).r;
      } catch {
        /* senza archivio gli esercizi si fanno lo stesso */
      }
      const scelti = scegliEsercizi(file.puzzles, fasciaPuzzle(punteggio), stato, Math.max(0, quanti - fatti));
      if (vivo.current) setSerie(scelti);
    })().catch(() => { if (vivo.current) setErrore(true); });
    return () => { vivo.current = false; };
  }, [giro]);

  const testa = <h1 id="titolo-pagina" tabIndex={-1} class="cor-titolo">{titolo}</h1>;
  if (errore) {
    return (
      <>
        {testa}
        <StatoErrore frase="Non riesco a preparare gli esercizi. Riprova." tornaA="#/corso" onRiprova={() => { setErrore(false); setGiro(giro + 1); }} />
        <div class="cor-azioni"><Pulsante onClick={onFine}>Salta gli esercizi</Pulsante></div>
      </>
    );
  }
  if (!serie) return <>{testa}<StatoCaricamento etichetta="Preparo gli esercizi" /></>;
  const indice = numero - fatti;
  const p = serie[indice];
  if (!p) {
    return (
      <>
        {testa}
        <p class="cor-testo-semplice">Esercizi fatti.</p>
        <div class="cor-azioni"><Pulsante variante="primario" onClick={onFine} data-testid="cor-principale">{etichettaFine}</Pulsante></div>
      </>
    );
  }
  return (
    <GiocoPuzzle
      key={p.id}
      puzzle={p}
      temaLezione={tema}
      nome="Esercizio"
      titolo={titolo}
      etichettaFine={etichettaFine}
      numero={numero + 1}
      totale={fatti + serie.length}
      onRegistra={(x, risolto, alPrimo, ms) =>
        apriStorage()
          .then((st) => registraTentativo(st, { puzzleId: x.id, solved: risolto, firstTry: alPrimo, ms }))
          .then(() => undefined, () => { mostraToast('Non riesco a salvare questo risultato.'); })}
      onProssimo={() => {
        // Prima si salva, poi si mostra: il contatore non dice mai più di quello che resta dopo una ricarica.
        void onFatto(numero + 1).then(() => {
          if (!vivo.current) return;
          if (indice + 1 >= serie.length) onFine();
          else setNumero(numero + 1);
        });
      }}
    />
  );
}
