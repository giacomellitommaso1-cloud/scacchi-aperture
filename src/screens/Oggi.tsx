// Oggi (DESIGN_V3 4.1 e 4.2, SPEC_HUB 2 e 3): la settimana, il programma di oggi e i riquadri accesi. Il titolo è di
// `Sezione` (`oggi/Testa`). Telefono e tablet: una colonna nell'ordine dei riquadri; PC: programma a sinistra, a destra i
// riquadri o, senza, la prima posizione del ripasso.
import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useState } from 'preact/hooks';
import { impostazioni, impostazioniPronte, promemoriaBackup } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import { localDay } from '../core/srs/day';
import { dati } from '../data';
import { testo } from '../testi';
import { PulsanteIcona, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { Maestro } from '../ui/maestri/Maestro';
import { Scacchiera } from '../ui/Scacchiera';
import { Settimana } from '../ui/Settimana';
import { GrigliaRiquadri } from '../ui/Riquadro';
import { fusoOrario } from './allenamento-dati';
import { CHIAVE_DOPO, serveCopia } from './oggi/backup';
import { Cella } from './oggi/Cella';
import { Finito } from './oggi/Finito';
import { leggiFonti, type DatiFonti, type FontePiano } from './oggi/fonti';
import { Programma } from './oggi/Programma';
import { salutoDi, settimanaDi } from './oggi/programma';
import { fontiDi, riquadriAttivi, type Riquadro } from './oggi/registro';
import { useDati } from './usa-dati';
import './oggi/oggi.css';

/** Il giorno in cui si è già visto «Fatto per oggi»: compare una volta sola. */
export const CHIAVE_FINITO = 'scacchi-aperture:fatto-visto';
const leggi = (k: string): string => { try { return localStorage.getItem(k) ?? ''; } catch { return ''; } };
const scrivi = (k: string, v: string): void => { try { localStorage.setItem(k, v); } catch { /* vale per questa visita */ } };

/** Come il CSS: da 1024 px la composizione a due colonne. */
const PC = '(min-width: 1024px)';
function useLargo(): boolean {
  const [largo, setLargo] = useState(() => window.matchMedia(PC).matches);
  useEffect(() => {
    const m = window.matchMedia(PC);
    const cambia = () => setLargo(m.matches);
    cambia();
    m.addEventListener('change', cambia);
    return () => m.removeEventListener('change', cambia);
  }, []);
  return largo;
}

interface DatiSchermata { fonti: DatiFonti; copia: boolean }

export function Oggi() {
  const i = impostazioni.value;
  const pronte = impostazioniPronte.value;
  const attivi = riquadriAttivi(i.modello, i.riquadri ?? undefined);
  const chiavi = attivi.map((r) => r.id).join(' ');
  const { esito, riprova } = useDati<DatiSchermata | null>(
    async () => {
      if (!pronte) return null;
      const storage = await apriStorage();
      const [fonti, copia] = await Promise.all([
        leggiFonti(fontiDi(attivi), { storage, dati: dati(), limiti: impostazioni.value }),
        serveCopia(storage, new Date(), fusoOrario()),
      ]);
      return { fonti, copia };
    },
    [pronte, chiavi, i.nuoveAlGiorno, i.ripassiAlGiorno, i.minuti, i.maxMosse, i.tolleranzaCp],
  );
  const largo = useLargo();
  const [finitoAperto, setFinitoAperto] = useState('');
  const [dopo, setDopo] = useState(() => leggi(CHIAVE_DOPO));

  const schermata = esito.stato === 'pronto' ? esito.dati : null;
  const fonti = schermata?.fonti;
  const piano = fonti?.piano;
  const serie = fonti?.serie?.ok ? fonti.serie.valore : undefined;
  const giorno = localDay(Date.now(), fusoOrario());
  const finito = !!piano?.ok && piano.valore.finito && piano.valore.righe.length > 0;
  // Il giorno dei numeri mostrati, non quello di adesso: tornando all'app domani si ridisegna ancora con quelli di ieri.
  const giornoPiano = piano?.ok ? piano.valore.giorno : '';
  useLayoutEffect(() => {
    if (!finito || leggi(CHIAVE_FINITO) === giornoPiano) return;
    scrivi(CHIAVE_FINITO, giornoPiano);
    setFinitoAperto(giornoPiano);
  }, [finito, giornoPiano]);

  if (esito.stato === 'errore') return <div class="oggi"><StatoErrore frase={esito.testo} onRiprova={riprova} tornaA={null} /></div>;
  if (!schermata || !fonti || !piano) return <div class="oggi"><StatoCaricamento /></div>;

  const settimana = serie && (
    <Settimana giorni={serie.serie} {...settimanaDi(serie)} onRegole={() => { window.location.hash = '#/serie'; }} />
  );
  const maestro = (frase: string, espressione: 'spiega' | 'approva') => (
    <div class="og-saluto">
      <Maestro chi={i.maestro} espressione={espressione} lato={64} />
      <p>{frase}</p>
    </div>
  );

  if (finito && finitoAperto === giornoPiano && piano.ok) {
    return (
      <Finito
        resoconto={piano.valore.resoconto} settimana={settimana} saluto={maestro(testo('finito.domani'), 'approva')}
        onChiudi={() => {
          setFinitoAperto('');
          document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
        }}
      />
    );
  }

  const saluto = serie && maestro(testo(`maestro.${i.maestro}.${salutoDi(serie)}`), 'spiega');
  const programma = piano.ok
    ? <Programma piano={piano.valore} />
    : <StatoErrore senzaRete={!navigator.onLine} onRiprova={riprova} tornaA={null} />;
  const testa = (r: Riquadro): ComponentChildren => (r.id === 'settimana' ? settimana : <>{programma}{saluto}</>);
  const inTesta = (r: Riquadro) => r.id === 'settimana' || r.id === 'programma';
  const griglia = (celle: readonly Riquadro[]) => (
    <GrigliaRiquadri>
      {celle.map((r) => (
        <Cella key={r.id} riquadro={r} dati={fonti} largo={largo && (r.id === 'andamento' || r.id === 'record')} />
      ))}
    </GrigliaRiquadri>
  );

  let corpo: ComponentChildren;
  if (largo) {
    let celle = attivi.filter((r) => !inTesta(r));
    // A quattro colonne «Linee» chiude la prima riga, come nel disegno: si sposta nel documento, non solo alla vista.
    if (i.modello === 'completa') {
      celle = celle.filter((r) => r.id !== 'linee');
      celle.splice(celle.findIndex((r) => r.id === 'errori'), 0, attivi.find((r) => r.id === 'linee')!);
    }
    corpo = (
      <div class="og-pc">
        <div class="og-sinistra">{attivi.filter(inTesta).map((r) => <div key={r.id}>{testa(r)}</div>)}</div>
        <div class="og-destra">
          {celle.length > 0 ? griglia(celle) : piano.ok && piano.valore.primoRipasso && <PrimaPosizione p={piano.valore.primoRipasso} />}
        </div>
      </div>
    );
  } else {
    // L'ordine è quello dell'elenco: i riquadri vicini stanno nella stessa griglia.
    const blocchi: (Riquadro | Riquadro[])[] = [];
    for (const r of attivi.filter((x) => !x.soloPc)) {
      const prima = blocchi.at(-1);
      if (inTesta(r)) blocchi.push(r);
      else if (Array.isArray(prima)) prima.push(r);
      else blocchi.push([r]);
    }
    corpo = blocchi.map((b) => (Array.isArray(b)
      ? <div key={b[0]!.id} class="og-griglia">{griglia(b)}</div>
      : <div key={b.id}>{testa(b)}</div>));
  }

  return (
    <div class="oggi">
      {corpo}
      {schermata.copia && promemoriaBackup.value && dopo !== giorno && (
        <div class="og-copia" data-testid="oggi-backup">
          <a href="#/impostazioni/backup">{testo('backup.promemoria')}</a>
          <PulsanteIcona
            icona="chiudi" etichetta={testo('comune.chiudi')}
            onClick={() => {
              scrivi(CHIAVE_DOPO, giorno);
              setDopo(giorno);
              document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
            }}
          />
        </div>
      )}
    </div>
  );
}

/** PC, senza riquadri: la prima posizione che si ripasserà, con chi muove. Solo da guardare. */
function PrimaPosizione({ p }: { p: NonNullable<FontePiano['primoRipasso']> }) {
  const bianco = p.color === 'w';
  // La chiave di posizione è la FEN senza i due contatori.
  const fen = p.key.split(' ').length < 6 ? `${p.key} 0 1` : p.key;
  return (
    <figure class="og-scacchiera" data-testid="oggi-posizione">
      <Scacchiera fen={fen} orientamento={bianco ? 'bianco' : 'nero'} bloccata latoMassimo={540} />
      <figcaption>
        <span class={`og-colore og-colore-${p.color}`} aria-hidden="true" />
        {testo(bianco ? 'colore.muoveBianco' : 'colore.muoveNero')}
      </figcaption>
    </figure>
  );
}
