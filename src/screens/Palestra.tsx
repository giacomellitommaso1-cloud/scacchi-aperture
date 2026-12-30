// Palestra (DESIGN_V3 4.11), per ora solo con ciò che è pronto: il Corso. I giochi arrivano con H31; uno non pronto non
// compare (mai «presto»).
import { testo } from '../testi';
import { SchedaLink } from '../ui/Componenti';
import { TitoloPagina } from '../ui/Titoli';

export function Palestra() {
  return (
    <>
      <TitoloPagina titolo={testo('pal.titolo')} />
      <ul class="elenco-schede">
        <li><SchedaLink titolo={testo('pal.corso')} icona="corso" href="#/corso" /></li>
      </ul>
    </>
  );
}
