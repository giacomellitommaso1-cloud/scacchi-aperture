// Aspetto (DESIGN_V3 4.5): raccolta di colori, tema, maestro, dove sta in allenamento e notazione. Si applica subito.
import { tornaA } from '../../app/router';
import { RACCOLTE } from '../../app/tema';
import { testo } from '../../testi';
import { Pulsante, Segmentato } from '../../ui/Componenti';
import { Icona } from '../../ui/Icona';
import { Maestro } from '../../ui/maestri/Maestro';
import { MossaSan } from '../../ui/MossaSan';
import { AnteprimaColori, SchedaAnteprima } from '../../ui/SchedaAnteprima';
import { Barra } from '../../ui/Titoli';
import type { PropsPagina } from './tipi';
import { NonSalvato } from './Voci';

const MAESTRI = ['ada', 'bruno', 'tasso'] as const;

export function Aspetto({ i, salva, fallito }: PropsPagina) {
  return (
    <div class="pers-pagina aspetto">
      <Barra titolo={testo('aspetto.titolo')} href="#/personalizza" onIndietro={(e) => tornaA(e, 'personalizza')} />
      <NonSalvato fallito={fallito} />
      <div class="aspetto-schede" role="radiogroup" aria-label={testo('aspetto.colori')}>
        {RACCOLTE.map((c) => (
          <SchedaAnteprima key={c} nome={testo(`aspetto.${c}`)} gruppo="colori" scelta={i.colori === c} onScegli={() => salva({ colori: c })}>
            <AnteprimaColori colori={c} />
          </SchedaAnteprima>
        ))}
      </div>
      <Segmentato
        etichetta={testo('aspetto.luce')} valore={i.tema} onCambia={(tema) => salva({ tema })}
        opzioni={[
          { valore: 'automatico', etichetta: testo('aspetto.automatico'), contenuto: testo('aspetto.auto') },
          { valore: 'chiaro', etichetta: testo('aspetto.chiaro'), contenuto: <Icona nome="sole" /> },
          { valore: 'scuro', etichetta: testo('aspetto.scuro'), contenuto: <Icona nome="luna" /> },
        ]}
      />
      <h2 class="aspetto-titolo">{testo('aspetto.maestro')}</h2>
      <div class="aspetto-schede" role="radiogroup" aria-label={testo('aspetto.maestro')}>
        {MAESTRI.map((m) => (
          <SchedaAnteprima key={m} nome={testo(`maestro.${m}.nome`)} gruppo="maestro" scelta={i.maestro === m} onScegli={() => salva({ maestro: m })}>
            <Maestro chi={m} espressione="spiega" lato={96} />
          </SchedaAnteprima>
        ))}
      </div>
      <Segmentato
        etichetta={testo('aspetto.postoMaestro')} valore={i.allenamento} onCambia={(allenamento) => salva({ allenamento })}
        opzioni={[{ valore: 'maestro-sopra', etichetta: testo('aspetto.inAlto') }, { valore: 'maestro-sotto', etichetta: testo('aspetto.inBasso') }]}
      />
      <Segmentato
        etichetta={testo('aspetto.notazione')} valore={i.notazione} onCambia={(notazione) => salva({ notazione })}
        opzioni={[
          { valore: 'simboli', etichetta: testo('aspetto.figurine'), contenuto: <span aria-hidden="true"><MossaSan san="Nf3" notazione="simboli" /></span> },
          { valore: 'lettere', etichetta: testo('aspetto.lettere'), contenuto: 'Nf3' },
        ]}
      />
      <div class="pers-fondo">
        <Pulsante variante="primario" class="pers-pieno" href="#/personalizza" onClick={(e) => tornaA(e, 'personalizza')}>{testo('comune.fatto')}</Pulsante>
      </div>
    </div>
  );
}
