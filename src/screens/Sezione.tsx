import { TITOLI } from '../app/navigazione';
import type { Rotta } from '../app/router';
import { VOCI_ALTRO } from '../app/navigazione';
import { Icona } from '../ui/Icona';
import { StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { useEffect, useState } from 'preact/hooks';
import { TestaInAttesa, type PaginaConIntro } from './intro';
import type { ComponentType } from 'preact';

/** Sceglie la schermata della rotta; ognuna arriva in un pezzo a parte. */
export function Sezione({ rotta }: { rotta: Rotta }) {
  if (rotta === 'altro') return <Altro />;
  if (rotta === 'impostazioni') return <Pigra key={rotta} titolo="Impostazioni" carica={() => import('./Impostazioni').then((m) => m.Impostazioni)} />;
  if (rotta === 'puzzle') return <Pigra key={rotta} titolo="Puzzle" carica={() => import('./Puzzle').then((m) => m.Puzzle)} />;
  if (rotta === 'esplora') return <Pigra key={rotta} titolo="Esplora" intro="esplora" carica={() => import('./Esplora').then((m) => m.Esplora)} />;
  if (rotta === 'corso') return <Pigra key={rotta} titolo="Corso" carica={() => import('./Corso').then((m) => m.Corso)} />;
  if (rotta === 'repertorio') return <Pigra key={rotta} titolo="Repertorio" intro="repertorio" carica={() => import('./Repertorio').then((m) => m.Repertorio)} />;
  if (rotta === 'allenamento') return <Pigra key={rotta} titolo="Allenamento" carica={() => import('./Allenamento').then((m) => m.Allenamento)} />;
  // In Oggi e Statistiche il titolo resta fuori dal pezzo caricato dopo: il fuoco messo sul titolo non va perso.
  return (
    <>
      <h1 id="titolo-pagina" tabIndex={-1} key={`t-${rotta}`}>{TITOLI[rotta]}</h1>
      {rotta === 'oggi'
        ? <Pigra key="oggi" carica={() => import('./Oggi').then((m) => m.Oggi)} />
        : <Pigra key="statistiche" carica={() => import('./Statistiche').then((m) => m.Statistiche)} />}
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
export function Pigra({ titolo, intro, carica }: { titolo?: string; intro?: PaginaConIntro; carica: () => Promise<ComponentType> }) {
  const [Schermata, setSchermata] = useState<ComponentType | null>(null);
  const [errore, setErrore] = useState(false);
  useEffect(() => {
    let vivo = true;
    carica().then((c) => { if (vivo) setSchermata(() => c); }, () => { if (vivo) setErrore(true); });
    return () => { vivo = false; };
  }, []);
  // La frase sta solo sull'elenco, non sulle pagine interne (`#/esplora/<id>`).
  const conIntro = intro && !window.location.hash.replace(/^#\/?/, '').split('?')[0]!.split('/')[1];
  const h = !titolo ? null : conIntro ? <TestaInAttesa pagina={intro} titolo={titolo} /> : <h1 id="titolo-pagina" tabIndex={-1}>{titolo}</h1>;
  if (errore) return <>{h}<StatoErrore onRiprova={() => window.location.reload()} /></>;
  if (!Schermata) return <>{h}<StatoCaricamento /></>;
  return <Schermata />;
}
