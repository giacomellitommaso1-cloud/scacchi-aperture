// Esercizi di un tema (V1-057): gli stessi puzzle e la stessa schermata di risoluzione di «Puzzle».
import { useEffect, useRef, useState } from 'preact/hooks';
import { impostazioni } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import type { Tema } from '../course';
import { lettorePuzzle, registraTentativo, scegliEsercizi, statoTentativi } from '../puzzles';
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
  onFatto: (fatti: number) => void;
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
      try {
        stato = statoTentativi(await (await apriStorage()).puzzleAttempts.list());
      } catch {
        /* senza archivio gli esercizi si fanno lo stesso */
      }
      const scelti = scegliEsercizi(file.puzzles, impostazioni.value.livello, stato, Math.max(0, quanti - fatti));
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
      nome="Esercizio"
      titolo={titolo}
      etichettaFine={etichettaFine}
      numero={numero + 1}
      totale={fatti + serie.length}
      onRegistra={(x, risolto, alPrimo, ms) => {
        void apriStorage()
          .then((st) => registraTentativo(st, { puzzleId: x.id, solved: risolto, firstTry: alPrimo, ms }))
          .catch(() => { mostraToast('Non riesco a salvare questo risultato.'); });
      }}
      onProssimo={() => {
        onFatto(numero + 1);
        if (indice + 1 >= serie.length) onFine();
        else setNumero(numero + 1);
      }}
    />
  );
}
