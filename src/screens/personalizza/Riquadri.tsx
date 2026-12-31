// La pagina principale di Personalizza: il modello di Oggi, un interruttore per riquadro, l'anteprima e le altre pagine.
// Sul PC l'anteprima sta a destra; altrove è un foglio dietro un pulsante.
import { useEffect, useState } from 'preact/hooks';
import { tornaA } from '../../app/router';
import { testo, type ChiaveTesto } from '../../testi';
import { Pulsante, Segmentato } from '../../ui/Componenti';
import { Comprimibile, Interruttore } from '../../ui/Controlli';
import { FoglioInferiore } from '../../ui/Sovrapposti';
import { Barra } from '../../ui/Titoli';
import { elencoMio, RIQUADRI, type Riquadro } from '../oggi/registro';
import { Anteprima } from './Anteprima';
import type { PropsPagina } from './tipi';
import { NonSalvato, VoceLink, Voci } from './Voci';

/** Nelle caselle i nomi più corti (come nelle immagini). */
const BREVI: Partial<Record<string, ChiaveTesto>> = { ricordate: 'pers.ricordate', record: 'pers.record', sfida: 'pers.sfida' };
/** In vista i riquadri di «Completa»; gli altri dietro un tocco. */
const IN_VISTA = RIQUADRI.filter((r) => r.completa && r.id !== 'settimana' && !r.fisso);
const ALTRI = RIQUADRI.filter((r) => !IN_VISTA.includes(r));

function useLargo(): boolean {
  const [largo, setLargo] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  useEffect(() => {
    const m = window.matchMedia('(min-width: 1024px)');
    const cambia = () => setLargo(m.matches);
    m.addEventListener('change', cambia);
    return () => m.removeEventListener('change', cambia);
  }, []);
  return largo;
}

export function Riquadri({ i, salva, fallito }: PropsPagina) {
  const voci = elencoMio(i.modello, i.riquadri ?? undefined);
  const accesi = new Set(voci.filter((v) => v.on).map((v) => v.id));
  const largo = useLargo();
  const [anteprima, setAnteprima] = useState(false);
  // Toccare un interruttore passa a «Mia», partendo da ciò che si vede.
  const cambiaUno = (id: string, on: boolean) => salva({ modello: 'mia', riquadri: voci.map((v) => (v.id === id ? { id, on } : v)) });
  const casella = (r: Riquadro) => (
    <Interruttore
      key={r.id} forma="riquadro" acceso={accesi.has(r.id)} etichetta={testo(BREVI[r.id] ?? r.titolo)}
      {...(r.fisso ? { disabilitato: true, descrizione: testo('pers.sempreAcceso') } : r.soloPc ? { descrizione: testo('pers.soloPc') } : {})}
      onCambia={(on) => cambiaUno(r.id, on)}
    />
  );
  return (
    <div class="pers">
      <Barra titolo={testo('pers.titolo')} href="#/oggi" onIndietro={(e) => tornaA(e, 'oggi')} />
      <div class="pers-comandi">
        <NonSalvato fallito={fallito} />
        <Segmentato
          etichetta={testo('pers.modello')} valore={i.modello} onCambia={(modello) => salva({ modello })}
          opzioni={(['pulita', 'completa', 'mia'] as const).map((valore) => ({ valore, etichetta: testo(`pers.${valore}`) }))}
        />
        <div class="pers-griglia">{IN_VISTA.map(casella)}</div>
        <Comprimibile titolo={testo('pers.altri')}>
          <div class="pers-griglia">{ALTRI.map(casella)}</div>
        </Comprimibile>
        <Pulsante href="#/personalizza/ordina" class="pers-pieno">{testo('pers.ordina')}</Pulsante>
        {!largo && <Pulsante variante="testuale" class="pers-pieno" onClick={() => setAnteprima(true)}>{testo('pers.anteprima')}</Pulsante>}
        <Voci>
          <VoceLink nome={testo('pers.aspetto')} href="#/personalizza/aspetto" />
          <VoceLink nome={testo('pers.impostazioni')} href="#/impostazioni" />
          <VoceLink nome={testo('stat.titolo')} href="#/statistiche" />
        </Voci>
      </div>
      {largo ? (
        <section class="pers-anteprima" aria-label={testo('pers.anteprima')}>
          <Anteprima i={i} />
        </section>
      ) : (
        <FoglioInferiore aperto={anteprima} titolo={testo('pers.anteprima')} onChiudi={() => setAnteprima(false)}>
          {anteprima && <Anteprima i={i} />}
        </FoglioInferiore>
      )}
    </div>
  );
}
