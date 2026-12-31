// Anteprima di Oggi: la settimana, il programma e i riquadri veri, nell'ordine scelto. Solo da guardare (`inert`): gli
// stessi comandi stanno in Oggi.
import { impostazioni } from '../../app/impostazioni';
import { apriStorage } from '../../app/motore-completo';
import type { Impostazioni } from '../../app/impostazioni';
import { dati } from '../../data';
import { StatoCaricamento, StatoErrore } from '../../ui/Componenti';
import { GrigliaRiquadri } from '../../ui/Riquadro';
import { Settimana } from '../../ui/Settimana';
import { Cella } from '../oggi/Cella';
import { leggiFonti } from '../oggi/fonti';
import { Programma } from '../oggi/Programma';
import { settimanaDi } from '../oggi/programma';
import { fontiDi, riquadriAttivi, type Riquadro } from '../oggi/registro';
import { useDati } from '../usa-dati';
import '../oggi/oggi.css';

export function Anteprima({ i }: { i: Impostazioni }) {
  const attivi = riquadriAttivi(i.modello, i.riquadri ?? undefined).filter((r) => !r.soloPc || window.matchMedia('(min-width: 1024px)').matches);
  // Si rilegge solo se serve un dato in più, non a ogni spostamento.
  const fonti = [...fontiDi(attivi)].sort();
  const { esito, riprova } = useDati(
    async () => leggiFonti(fonti, { storage: await apriStorage(), dati: dati(), limiti: impostazioni.value }),
    [fonti.join()],
  );
  if (esito.stato === 'errore') return <StatoErrore frase={esito.testo} onRiprova={riprova} tornaA={null} />;
  if (esito.stato !== 'pronto') return <StatoCaricamento />;
  const d = esito.dati;
  const blocchi: (Riquadro | Riquadro[])[] = [];
  for (const r of attivi) {
    const prima = blocchi.at(-1);
    if (r.id === 'settimana' || r.id === 'programma') blocchi.push(r);
    else if (Array.isArray(prima)) prima.push(r);
    else blocchi.push([r]);
  }
  return (
    <div class="oggi pers-finta" inert data-testid="anteprima">
      {blocchi.map((b) => {
        if (Array.isArray(b)) {
          return <div key={b[0]!.id} class="og-griglia"><GrigliaRiquadri>{b.map((r) => <Cella key={r.id} riquadro={r} dati={d} />)}</GrigliaRiquadri></div>;
        }
        // Mentre si rilegge (un riquadro appena acceso) i dati nuovi possono non esserci ancora.
        if (b.id === 'settimana') return d.serie?.ok ? <div key={b.id}><Settimana giorni={d.serie.valore.serie} {...settimanaDi(d.serie.valore)} onRegole={() => {}} /></div> : null;
        return d.piano?.ok ? <div key={b.id}><Programma piano={d.piano.valore} /></div> : null;
      })}
    </div>
  );
}
