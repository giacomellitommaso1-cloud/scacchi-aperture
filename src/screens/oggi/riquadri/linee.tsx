// «Linee»: quelle imparate sul totale del repertorio.
import { testo } from '../../../testi';
import { Riquadro } from '../../../ui/Riquadro';
import type { PropsRiquadro } from '../registro';
import { valore } from './comune';

export default function Linee({ dati, largo }: PropsRiquadro) {
  const etichetta = testo('riquadro.linee');
  const s = valore(dati, 'schede');
  if (!s) return <Riquadro etichetta={etichetta} largo={largo} dato={{ tipo: 'guasto' }} />;
  const { lineeImparate, lineeTotali } = s.statistiche;
  return (
    <Riquadro
      etichetta={etichetta} largo={largo} href="#/repertorio"
      dato={lineeTotali > 0 ? { tipo: 'numero', valore: `${lineeImparate}/${lineeTotali}` } : { tipo: 'senza' }}
    />
  );
}
