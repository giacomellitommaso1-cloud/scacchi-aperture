// «Da rivedere»: la posizione sbagliata più volte. Toccandola si allena.
import { testo } from '../../../testi';
import { Riquadro } from '../../../ui/Riquadro';
import { hashAllenamento } from '../../allenamento-dati';
import type { PropsRiquadro } from '../registro';
import { mappa, valore } from './comune';

export default function Rivedere({ dati, largo }: PropsRiquadro) {
  const etichetta = testo('riquadro.rivedere');
  const s = valore(dati, 'schede');
  if (!s) return <Riquadro etichetta={etichetta} largo={largo} dato={{ tipo: 'guasto' }} />;
  const p = mappa(s).posizioni[0];
  if (!p) return <Riquadro etichetta={etichetta} largo={largo} dato={{ tipo: 'senza', frase: testo('riquadro.nessunRivedere') }} />;
  const nome = testo('riquadro.rivedereNome');
  return (
    <Riquadro
      etichetta={etichetta} largo={largo} nome={nome} href={hashAllenamento({ modo: 'ripassa', scheda: p.cardId })}
      dato={{ tipo: 'miniatura', fen: p.key, orientamento: p.color === 'w' ? 'bianco' : 'nero', nome }}
    />
  );
}
