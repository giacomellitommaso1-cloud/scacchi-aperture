// «Punti»: il punteggio dei puzzle e il suo andamento. Porta alle statistiche.
import { testo } from '../../../testi';
import { Riquadro } from '../../../ui/Riquadro';
import type { PropsRiquadro } from '../registro';
import { valore } from './comune';

/** Quanti punti della storia stanno nel grafico piccolo. */
const PUNTI = 12;

export default function Andamento({ dati, largo }: PropsRiquadro) {
  const etichetta = testo('riquadro.andamento');
  const p = valore(dati, 'puzzle');
  if (!p) return <Riquadro etichetta={etichetta} largo={largo} dato={{ tipo: 'guasto' }} />;
  if (p.attuale.giocati === 0) return <Riquadro etichetta={etichetta} largo={largo} href="#/statistiche" dato={{ tipo: 'senza' }} />;
  const n = Math.round(p.attuale.r);
  const punti = p.storia.slice(-PUNTI).map((x) => x.punteggio);
  const andamento = punti.length > 1 ? testo('riquadro.andamentoNome', { da: punti[0]!, a: punti.at(-1)! }) : '';
  return (
    <Riquadro
      etichetta={etichetta} largo={largo} href="#/statistiche" nome={`${testo('riquadro.puntiNome', { n })}${andamento ? `. ${andamento}` : ''}`}
      dato={{ tipo: 'grafico', valore: n, punti, nome: andamento }}
    />
  );
}
