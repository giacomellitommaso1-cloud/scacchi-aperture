// «Ultima partita»: la posizione finale dell'ultima partita importata, dal mio lato.
import { rigioca } from '../../../core/analisi/partita';
import type { ImportedGame } from '../../../core/model/types';
import { testo } from '../../../testi';
import { Riquadro } from '../../../ui/Riquadro';
import type { PropsRiquadro } from '../registro';
import { valore } from './comune';

const quando = (g: ImportedGame): string => g.playedAt ?? g.createdAt;

export default function Partita({ dati, largo = true }: PropsRiquadro) {
  const etichetta = testo('riquadro.partita');
  const p = valore(dati, 'partite');
  if (!p) return <Riquadro etichetta={etichetta} largo={largo} dato={{ tipo: 'guasto' }} />;
  const g = p.partite.filter((x) => !x.deleted).sort((a, b) => quando(b).localeCompare(quando(a)))[0];
  if (!g) return <Riquadro etichetta={etichetta} largo={largo} href="#/partite" dato={{ tipo: 'senza', frase: testo('riquadro.importa') }} />;
  const nome = testo('riquadro.partitaNome');
  let fen: string;
  try {
    fen = rigioca(g.moves).fens.at(-1)!;
  } catch {
    return <Riquadro etichetta={etichetta} largo={largo} href="#/partite" dato={{ tipo: 'guasto' }} />;
  }
  return (
    <Riquadro
      etichetta={etichetta} largo={largo} nome={nome} href={`#/analisi/${encodeURIComponent(g.id)}`}
      dato={{ tipo: 'miniatura', fen, orientamento: g.myColor === 'w' ? 'bianco' : 'nero', nome }}
    />
  );
}
