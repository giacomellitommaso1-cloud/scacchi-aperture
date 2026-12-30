// Testa di Aperture ed Esplora (DESIGN_V3 4.6). Sta nel pezzo iniziale: titolo e comandi si vedono subito, prima del codice
// della schermata e dei dati, e restano allo stesso posto quando arrivano.
import { tornaA } from '../app/router';
import { testo } from '../testi';
import { Icona } from '../ui/Icona';
import { Barra, TitoloPagina } from '../ui/Titoli';

export type PaginaConIntro = 'repertorio' | 'esplora';

export function Testa({ pagina }: { pagina: PaginaConIntro }) {
  if (pagina === 'esplora') return <Barra titolo={testo('esplora.titolo')} href="#/repertorio" onIndietro={(e) => tornaA(e, 'repertorio')} />;
  const cerca = testo('aperture.cercaTutte');
  return (
    <TitoloPagina
      titolo={testo('nav.aperture')}
      azione={(
        <>
          <a class="pulsante-icona rep-lente" href="#/esplora" aria-label={cerca} title={cerca}><Icona nome="cerca" /></a>
          <a class="pulsante pulsante-secondario rep-esplora-testa" href="#/esplora">{testo('aperture.esplora')}</a>
        </>
      )}
    />
  );
}

/** La testa della pagina, mentre il resto si carica. */
export const TestaInAttesa = ({ pagina }: { pagina: PaginaConIntro; titolo?: string }) => <Testa pagina={pagina} />;
