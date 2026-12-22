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

const TESTI: Record<Exclude<Rotta, 'altro'>, Testo> = {
  oggi: { illustrazione: 'scacchiera', frase: 'Qui troverai il piano di oggi. Per ora questa parte è in preparazione.' },
  esplora: { illustrazione: 'lente', frase: 'Qui potrai cercare le aperture per nome. Per ora questa parte è in preparazione.' },
  repertorio: { illustrazione: 'scacchiera', frase: 'Qui costruirai il tuo repertorio. Per ora questa parte è in preparazione.' },
  allenamento: { illustrazione: 'scacchiera', frase: 'Qui ripasserai le linee, una mossa alla volta. Per ora questa parte è in preparazione.' },
  puzzle: { illustrazione: 'scacchiera', frase: 'Qui risolverai i puzzle. Per ora questa parte è in preparazione.' },
  corso: { illustrazione: 'scacchiera', frase: 'Qui troverai le lezioni sui fondamenti. Per ora questa parte è in preparazione.' },
  statistiche: { illustrazione: 'grafico', frase: 'Qui vedrai i tuoi progressi. Per ora questa parte è in preparazione.' },
  impostazioni: { illustrazione: 'scacchiera', frase: 'Qui potrai regolare l\u2019app. Per ora questa parte è in preparazione.' },
};

/** Sezione con solo intestazione e stato vuoto (le schermate vere arrivano nei compiti successivi). */
export function Sezione({ rotta }: { rotta: Rotta }) {
  if (rotta === 'altro') return <Altro />;
  if (rotta === 'impostazioni') return <Impostazioni />;
  if (rotta === 'puzzle') return <Puzzle />;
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

/** Puzzle: pezzo caricato solo quando serve (budget SPEC 5). */
function Puzzle() {
  const [Schermata, setSchermata] = useState<ComponentType | null>(null);
  const [errore, setErrore] = useState(false);
  useEffect(() => {
    let vivo = true;
    import('./Puzzle').then((m) => { if (vivo) setSchermata(() => m.Puzzle); }, () => { if (vivo) setErrore(true); });
    return () => { vivo = false; };
  }, []);
  if (errore) return <><h1 id="titolo-pagina" tabIndex={-1}>Puzzle</h1><StatoErrore onRiprova={() => window.location.reload()} /></>;
  if (!Schermata) return <><h1 id="titolo-pagina" tabIndex={-1}>Puzzle</h1><StatoCaricamento /></>;
  return <Schermata />;
}

/** Impostazioni e Crediti: pezzo caricato solo quando serve (budget SPEC 5). */
function Impostazioni() {
  const [Schermata, setSchermata] = useState<ComponentType | null>(null);
  const [errore, setErrore] = useState(false);
  useEffect(() => {
    let vivo = true;
    import('./Impostazioni').then((m) => { if (vivo) setSchermata(() => m.Impostazioni); }, () => { if (vivo) setErrore(true); });
    return () => { vivo = false; };
  }, []);
  if (errore) return <><h1 id="titolo-pagina" tabIndex={-1}>Impostazioni</h1><StatoErrore onRiprova={() => window.location.reload()} /></>;
  if (!Schermata) return <><h1 id="titolo-pagina" tabIndex={-1}>Impostazioni</h1><StatoCaricamento /></>;
  return <Schermata />;
}
