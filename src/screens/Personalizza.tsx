// Personalizza (DESIGN_V3 4.4), per ora solo le voci che portano alle pagine pronte. Riquadri e aspetto arrivano con H25.
import { tornaA } from '../app/router';
import { testo } from '../testi';
import { SchedaLink } from '../ui/Componenti';
import { Barra } from '../ui/Titoli';

export function Personalizza() {
  return (
    <>
      <Barra titolo={testo('pers.titolo')} href="#/oggi" onIndietro={(e) => tornaA(e, 'oggi')} />
      <ul class="elenco-schede">
        <li><SchedaLink titolo={testo('pers.impostazioni')} icona="impostazioni" href="#/impostazioni" /></li>
        <li><SchedaLink titolo={testo('stat.titolo')} icona="statistiche" href="#/statistiche" /></li>
      </ul>
    </>
  );
}
