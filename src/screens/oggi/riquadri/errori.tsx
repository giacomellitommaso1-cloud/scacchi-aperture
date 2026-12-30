// «Errori»: le aperture in cui si sbaglia di più (solo conteggi). Porta alla mappa degli errori.
import { testo } from '../../../testi';
import { Riquadro } from '../../../ui/Riquadro';
import type { PropsRiquadro } from '../registro';
import { mappa, nomeApertura, valore } from './comune';

export default function Errori({ dati, largo = true }: PropsRiquadro) {
  const etichetta = testo('riquadro.errori');
  const s = valore(dati, 'schede');
  if (!s) return <Riquadro etichetta={etichetta} largo={largo} dato={{ tipo: 'guasto' }} />;
  const m = mappa(s);
  const righe = m.aperture.filter((a) => a.errori > 0).sort((a, b) => b.errori - a.errori).slice(0, 3)
    .map((a) => ({ nome: nomeApertura(s, a.alberoId), valore: a.errori }));
  // Senza dati un trattino, non una frase: «Completa» resta entro le 35 parole anche con tutti i riquadri vuoti.
  if (righe.length === 0) return <Riquadro etichetta={etichetta} largo={largo} dato={{ tipo: 'senza' }} />;
  return <Riquadro etichetta={etichetta} largo={largo} href="#/errori" dato={{ tipo: 'barre', righe }} />;
}
