// «Mosse ricordate»: le posizioni del repertorio la cui ultima risposta non è stata uno sbaglio.
import { testo } from '../../../testi';
import { indicizza } from '../../../trainer/indice';
import { Riquadro } from '../../../ui/Riquadro';
import type { FonteSchede } from '../fonti';
import type { PropsRiquadro } from '../registro';
import { valore } from './comune';

export function contaRicordate(s: Pick<FonteSchede, 'alberi' | 'cards' | 'reviews'>): number | null {
  const indice = indicizza(s.alberi);
  const ultima = new Map(s.reviews.map((r) => [r.cardId, r.rating])); // in ordine di data: vince l'ultima
  const viste = s.cards.filter((c) => !c.deleted && indice.get(c.id)?.uci === c.uci && ultima.has(c.id));
  return viste.length === 0 ? null : viste.filter((c) => ultima.get(c.id) !== 1).length;
}

export default function Ricordate({ dati, largo }: PropsRiquadro) {
  const etichetta = testo('riquadro.ricordate');
  const s = valore(dati, 'schede');
  if (!s) return <Riquadro etichetta={etichetta} largo={largo} dato={{ tipo: 'guasto' }} />;
  const n = contaRicordate(s);
  return <Riquadro etichetta={etichetta} largo={largo} href="#/statistiche" dato={n === null ? { tipo: 'senza' } : { tipo: 'numero', valore: n }} />;
}
