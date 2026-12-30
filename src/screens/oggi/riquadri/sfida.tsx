// «Sfida del giorno»: un solo pulsante.
import { testo } from '../../../testi';
import { Riquadro } from '../../../ui/Riquadro';
import type { PropsRiquadro } from '../registro';

export default function Sfida({ largo = true }: PropsRiquadro) {
  return <Riquadro etichetta={testo('riquadro.sfida')} largo={largo} href="#/giorno" nome={testo('riquadro.sfidaNome')} dato={{ tipo: 'azione' }} />;
}
