// «Linea del giorno»: porta alla linea; senza un'apertura scelta, a sceglierne una.
import { testo } from '../../../testi';
import { Riquadro } from '../../../ui/Riquadro';
import type { PropsRiquadro } from '../registro';
import { valore } from './comune';

export default function Linea({ dati, largo }: PropsRiquadro) {
  const etichetta = testo('riquadro.linea');
  const p = valore(dati, 'piano');
  if (!p) return <Riquadro etichetta={etichetta} largo={largo} dato={{ tipo: 'guasto' }} />;
  if (p.stato === 'senza-repertorio') {
    return <Riquadro etichetta={etichetta} largo={largo} href="#/repertorio" dato={{ tipo: 'senza', frase: testo('riquadro.scegliApertura') }} />;
  }
  return <Riquadro etichetta={etichetta} largo={largo} href="#/linea" dato={{ tipo: 'azione' }} />;
}
