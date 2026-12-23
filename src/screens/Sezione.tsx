import type { NomeIllustrazione } from '../ui/Illustrazione';
import { StatoVuoto } from '../ui/StatoVuoto';
import { TITOLI } from '../app/navigazione';
import type { Rotta } from '../app/router';
import { VOCI_ALTRO } from '../app/navigazione';
import { Icona } from '../ui/Icona';
import { StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { useEffect, useState } from 'preact/hooks';
import type { ComponentType } from 'preact';

interface Testo {
  illustrazione: NomeIllustrazione;
  frase: string;
}

const TESTI: Record<Exclude<Rotta, 'altro' | 'esplora' | 'impostazioni' | 'puzzle' | 'repertorio' | 'corso' | 'allenamento'>, Testo> = {
  oggi: { illustrazione: 'scacchiera', frase: 'Qui troverai il piano di oggi. Per ora questa parte è in preparazione.' },
  statistiche: { illustrazione: 'grafico', frase: 'Qui vedrai i tuoi progressi. Per ora questa parte è in preparazione.' },
};

/** Sezione con solo intestazione e stato vuoto (le schermate vere arrivano nei compiti successivi). */
export function Sezione({ rotta }: { rotta: Rotta }) {
  if (rotta === 'altro') return <Altro />;
  if (rotta === 'impostazioni') return <Pigra key={rotta} titolo="Impostazioni" carica={() => import('./Impostazioni').then((m) => m.Impostazioni)} />;
  if (rotta === 'puzzle') return <Pigra key={rotta} titolo="Puzzle" carica={() => import('./Puzzle').then((m) => m.Puzzle)} />;
  if (rotta === 'esplora') return <Pigra key={rotta} titolo="Esplora" carica={() => import('./Esplora').then((m) => m.Esplora)} />;
  if (rotta === 'corso') return <Pigra key={rotta} titolo="Corso" carica={() => import('./Corso').then((m) => m.Corso)} />;
  if (rotta === 'repertorio') return <Pigra key={rotta} titolo="Repertorio" carica={() => import('./Repertorio').then((m) => m.Repertorio)} />;
  if (rotta === 'allenamento') return <Pigra key={rotta} titolo="Allenamento" carica={() => import('./Allenamento').then((m) => m.Allenamento)} />;
  const t = TESTI[rotta];
  const altrove = rotta === 'oggi' ? 'esplora' : 'oggi';
  return (
    <>
      <h1 id="titolo-pagina" tabIndex={-1}>{TITOLI[rotta]}</h1>
      <StatoVuoto
        illustrazione={t.illustrazione}
        frase={t.frase}
        azione={
          <a class="pulsante pulsante-primario" href={`#/${altrove}`}>
            {rotta === 'oggi' ? 'Vai a Esplora' : 'Torna a Oggi'}
          </a>
        }
      />
    </>
  );
}

function Altro() {
  return (
    <>
      <h1 id="titolo-pagina" tabIndex={-1}>Altro</h1>
      <ul class="elenco-schede">
        {VOCI_ALTRO.map((v) => (
          <li key={v.rotta}>
            <a class="scheda-link" href={`#/${v.rotta}`}>
              <span class="scheda-icona"><Icona nome={v.icona} /></span>
              <span class="scheda-testo">{v.etichetta}</span>
              <Icona nome="freccia" dimensione={20} />
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Schermata in un pezzo caricato solo quando serve (budget SPEC 5). */
function Pigra({ titolo, carica }: { titolo: string; carica: () => Promise<ComponentType> }) {
  const [Schermata, setSchermata] = useState<ComponentType | null>(null);
  const [errore, setErrore] = useState(false);
  useEffect(() => {
    let vivo = true;
    carica().then((c) => { if (vivo) setSchermata(() => c); }, () => { if (vivo) setErrore(true); });
    return () => { vivo = false; };
  }, []);
  if (errore) return <><h1 id="titolo-pagina" tabIndex={-1}>{titolo}</h1><StatoErrore onRiprova={() => window.location.reload()} /></>;
  if (!Schermata) return <><h1 id="titolo-pagina" tabIndex={-1}>{titolo}</h1><StatoCaricamento /></>;
  return <Schermata />;
}
