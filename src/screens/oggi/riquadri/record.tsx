// «Record gara»: il miglior punteggio di «Fino all'errore», la gara senza limiti di tempo scelti.
import { testo } from '../../../testi';
import { Riquadro } from '../../../ui/Riquadro';
import type { PropsRiquadro } from '../registro';
import { valore } from './comune';

export default function Record({ dati, largo }: PropsRiquadro) {
  const etichetta = testo('riquadro.record');
  const runs = valore(dati, 'runs');
  if (!runs) return <Riquadro etichetta={etichetta} largo={largo} dato={{ tipo: 'guasto' }} />;
  const punti = runs.filter((r) => r.game === 'errore').map((r) => r.score);
  return (
    <Riquadro
      etichetta={etichetta} largo={largo} href="#/palestra"
      dato={punti.length ? { tipo: 'numero', valore: Math.max(...punti) } : { tipo: 'senza', frase: testo('riquadro.nessunaGara') }}
    />
  );
}
