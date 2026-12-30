// «Ultime 5 settimane» (solo PC): il calendario dei giorni di studio.
import { testo } from '../../../testi';
import { Riquadro } from '../../../ui/Riquadro';
import type { PropsRiquadro } from '../registro';
import { valore } from './comune';

export default function Giorni({ dati, largo }: PropsRiquadro) {
  const etichetta = testo('riquadro.giorni');
  const s = valore(dati, 'serie');
  if (!s) return <Riquadro etichetta={etichetta} largo={largo} dato={{ tipo: 'guasto' }} />;
  const giorni = s.settimane.flat().map((g) => (g.stato === 'in-corso' ? 'vuoto' : g.stato));
  // Il conto dei giorni fatti per chi non vede lo scrive `Riquadro`.
  return <Riquadro etichetta={etichetta} largo={largo} href="#/serie" dato={{ tipo: 'calendario', giorni }} />;
}
