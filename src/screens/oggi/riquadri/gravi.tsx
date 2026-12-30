// «Errori gravi»: quanti tra gli errori trovati nelle mie partite. Il giudizio è quello di `core/analisi`, sulle valutazioni salvate.
import { giudica, valoreDa } from '../../../core/analisi/formule';
import type { Mistake } from '../../../core/model/types';
import { testo } from '../../../testi';
import { Riquadro } from '../../../ui/Riquadro';
import type { PropsRiquadro } from '../registro';
import { valore } from './comune';

export function contaGravi(errori: readonly Mistake[]): number {
  return errori.filter((m) => {
    const prima = valoreDa(m.before);
    const dopo = valoreDa(m.after);
    return !m.deleted && !!prima && !!dopo
      && giudica({ prima, dopo, chi: m.id.startsWith('b:') ? 'b' : 'w', unica: false, repertorio: false }) === 'errore-grave';
  }).length;
}

export default function Gravi({ dati, largo }: PropsRiquadro) {
  const etichetta = testo('riquadro.gravi');
  const p = valore(dati, 'partite');
  if (!p) return <Riquadro etichetta={etichetta} largo={largo} dato={{ tipo: 'guasto' }} />;
  // Senza analisi non si sa, e non si scrive zero.
  const noto = p.analisi.length > 0 || p.errori.length > 0;
  return <Riquadro etichetta={etichetta} largo={largo} href="#/partite" dato={noto ? { tipo: 'numero', valore: contaGravi(p.errori) } : { tipo: 'senza' }} />;
}
