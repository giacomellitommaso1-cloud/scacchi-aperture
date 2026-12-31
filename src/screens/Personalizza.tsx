// Personalizza (DESIGN_V3 4.4 e 4.5): quali riquadri mostra Oggi e in che ordine (`#/personalizza`, `…/ordina`) e l'aspetto
// (`…/aspetto`). Ogni scelta vale subito e si salva nel profilo. I testi vengono da `src/testi`.
import { impostazioni, impostazioniPronte } from '../app/impostazioni';
import { testo } from '../testi';
import { StatoCaricamento } from '../ui/Componenti';
import { Aspetto } from './personalizza/Aspetto';
import { Ordina } from './personalizza/Ordina';
import { Riquadri } from './personalizza/Riquadri';
import { useSalva, useSotto } from './personalizza/Voci';
import './personalizza/personalizza.css';

export function Personalizza() {
  const sotto = useSotto();
  const { fallito, salva } = useSalva();
  const i = impostazioni.value;
  // Prima che il profilo sia letto una modifica partirebbe dai valori predefiniti e coprirebbe le scelte salvate.
  if (!impostazioniPronte.value) {
    return <><h1 id="titolo-pagina" tabIndex={-1}>{testo('pers.titolo')}</h1><StatoCaricamento /></>;
  }
  const props = { i, salva, fallito };
  if (sotto === 'aspetto') return <Aspetto {...props} />;
  if (sotto === 'ordina') return <Ordina {...props} />;
  return <Riquadri {...props} />;
}
