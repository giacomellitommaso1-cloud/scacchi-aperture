// Analisi di una partita salvata (`#/analisi/<id>`, DESIGN_V3 4.24, H35). L'id si legge dall'indirizzo così com'è:
// i codici di Lichess distinguono le maiuscole.
import { useEffect, useState } from 'preact/hooks';
import { apriStorage } from '../app/archivio';
import { rigioca } from '../core/analisi';
import type { ImportedGame } from '../core/model/types';
import { testo } from '../testi';
import { Pulsante, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { TitoloPagina } from '../ui/Titoli';
import { Vista } from './analisi/Vista';
import { useDati } from './usa-dati';
import './analisi/analisi.css';

function idDaIndirizzo(): string {
  const pezzo = window.location.hash.replace(/^#\/?/, '').split('?')[0]!.split('/')[1] ?? '';
  try {
    return decodeURIComponent(pezzo);
  } catch {
    return pezzo;
  }
}

/** Una copia di sicurezza rovinata può contenere mosse illegali: la schermata lo dice invece di rompersi. */
function siRigioca(g: ImportedGame): boolean {
  try {
    rigioca(g.moves);
    return true;
  } catch {
    return false;
  }
}

function Partita({ id }: { id: string }) {
  const { esito, riprova } = useDati(async () => {
    const g = id ? await (await apriStorage()).games.get(id) : undefined;
    return g && !g.deleted ? g : null;
  }, []);
  if (esito.stato === 'carico') return <StatoCaricamento />;
  if (esito.stato === 'errore') return <StatoErrore frase={esito.testo} onRiprova={riprova} />;
  if (!esito.dati || !siRigioca(esito.dati)) {
    return (
      <div class="ana-manca">
        <TitoloPagina titolo={testo('analisi.titolo')} />
        <p role="alert">{testo(esito.dati ? 'partite.illeggibile' : 'analisi.nonTrovata')}</p>
        <Pulsante variante="primario" href="#/partite">{testo('partite.titolo')}</Pulsante>
      </div>
    );
  }
  return <Vista partita={esito.dati} />;
}

export function Analisi() {
  const [id, setId] = useState(idDaIndirizzo);
  useEffect(() => {
    const cambia = () => {
      if (/^#\/?analisi/i.test(window.location.hash)) setId(idDaIndirizzo());
    };
    window.addEventListener('hashchange', cambia);
    return () => window.removeEventListener('hashchange', cambia);
  }, []);
  return <Partita key={id} id={id} />;
}
