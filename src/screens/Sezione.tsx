import { PROVVISORIE, type RottaProvvisoria } from '../app/navigazione';
import type { Rotta } from '../app/router';
import { testo, type ChiaveTesto } from '../testi';
import { StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { useEffect, useState } from 'preact/hooks';
import { TestaInAttesa, type PaginaConIntro } from './intro';
import { TestaOggi } from './oggi/Testa';
import type { ComponentType } from 'preact';

interface Schermata {
  carica: () => Promise<ComponentType>;
  /** Titolo mostrato mentre il codice arriva. Senza, lo disegna solo la schermata (il fuoco lo aspetta). */
  titolo?: string;
  intro?: PaginaConIntro;
}
type Voce = Omit<Schermata, 'titolo'> & { titolo?: ChiaveTesto };

/** Ogni schermata arriva in un pezzo a parte. */
const SCHERMATE: Record<Exclude<Rotta, RottaProvvisoria | 'oggi' | 'statistiche'>, Voce> = {
  repertorio: { titolo: 'nav.aperture', intro: 'repertorio', carica: () => import('./Repertorio').then((m) => m.Repertorio) },
  esplora: { titolo: 'esplora.titolo', intro: 'esplora', carica: () => import('./Esplora').then((m) => m.Esplora) },
  // Disegna la sua barra: qui niente titolo, che sparirebbe subito.
  allenamento: { carica: () => import('./Allenamento').then((m) => m.Allenamento) },
  puzzle: { titolo: 'nav.puzzle', carica: () => import('./Puzzle').then((m) => m.Puzzle) },
  corso: { titolo: 'corso.titolo', carica: () => import('./Corso').then((m) => m.Corso) },
  impostazioni: { titolo: 'imp.titolo', carica: () => import('./Impostazioni').then((m) => m.Impostazioni) },
  'primi-passi': { carica: () => import('./PrimiPassi').then((m) => m.PrimiPassi) },
  'da-dove-parti': { carica: () => import('./DaDoveParti').then((m) => m.DaDoveParti) },
  palestra: { carica: () => import('./Palestra').then((m) => m.Palestra) },
  gara: { carica: () => import('./Gara').then((m) => m.Gara) },
  valuta: { carica: () => import('./Valuta').then((m) => m.Valuta) },
  elo: { carica: () => import('./Elo').then((m) => m.Elo) },
  giorno: { carica: () => import('./Giorno').then((m) => m.Giorno) },
  serie: { carica: () => import('./oggi/Regole').then((m) => m.Regole) },
  personalizza: { carica: () => import('./Personalizza').then((m) => m.Personalizza) },
  partite: { carica: () => import('./Partite').then((m) => m.Partite) },
  analisi: { carica: () => import('./Analisi').then((m) => m.Analisi) },
  'errori-miei': { carica: () => import('./ErroriMiei').then((m) => m.ErroriMiei) },
};

const provvisoria = (rotta: Rotta): rotta is RottaProvvisoria => (PROVVISORIE as readonly Rotta[]).includes(rotta);

/** Sceglie la schermata della rotta. */
export function Sezione({ rotta }: { rotta: Rotta }) {
  // In Oggi e Statistiche il titolo resta fuori dal pezzo caricato dopo: il fuoco messo sul titolo non va perso.
  if (rotta === 'oggi') {
    return <><TestaOggi /><Pigra key="oggi" carica={() => import('./Oggi').then((m) => m.Oggi)} /></>;
  }
  if (rotta === 'statistiche') {
    return (
      <>
        <h1 id="titolo-pagina" tabIndex={-1}>{testo('stat.titolo')}</h1>
        <Pigra key="statistiche" carica={() => import('./Statistiche').then((m) => m.Statistiche)} />
      </>
    );
  }
  if (provvisoria(rotta)) {
    return <Pigra key={rotta} carica={() => import('./Provvisoria').then((m) => () => <m.Provvisoria rotta={rotta} />)} />;
  }
  const { titolo, ...voce } = SCHERMATE[rotta];
  return <Pigra key={rotta} {...voce} {...(titolo ? { titolo: testo(titolo) } : {})} />;
}

/** Schermata in un pezzo caricato solo quando serve (budget SPEC 5). */
export function Pigra({ titolo, intro, carica }: Schermata) {
  const [Pagina, setPagina] = useState<ComponentType | null>(null);
  const [errore, setErrore] = useState(false);
  useEffect(() => {
    let vivo = true;
    carica().then((c) => { if (vivo) setPagina(() => c); }, () => { if (vivo) setErrore(true); });
    return () => { vivo = false; };
  }, []);
  // La frase sta solo sull'elenco, non sulle pagine interne (`#/esplora/<id>`).
  const conIntro = intro && !window.location.hash.replace(/^#\/?/, '').split('?')[0]!.split('/')[1];
  const h = !titolo ? null : conIntro ? <TestaInAttesa pagina={intro} titolo={titolo} /> : <h1 id="titolo-pagina" tabIndex={-1}>{titolo}</h1>;
  if (errore) return <>{h}<StatoErrore onRiprova={() => window.location.reload()} /></>;
  if (!Pagina) return <>{h}<StatoCaricamento /></>;
  return <Pagina />;
}
