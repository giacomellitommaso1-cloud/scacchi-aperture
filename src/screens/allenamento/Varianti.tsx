// «Varianti»: le altre linee del motore dalla posizione, con la valutazione, dai dati della posizione.
import { useEffect, useState } from 'preact/hooks';
import { dati } from '../../data';
import { testo } from '../../testi';
import type { LineaDaMostrare } from '../../ui/anteprima';
import { Approfondimento } from '../../ui/Approfondimento';
import { StatoCaricamento } from '../../ui/Componenti';
import type { Notazione } from '../../ui/notazione';
import { FoglioInferiore } from '../../ui/Sovrapposti';
import { alternative, lineeConcrete, type LineaMotore } from '../posizione-dati';

interface Props {
  posizione: { key: string; fen: string };
  /** La mossa del repertorio: le alternative sono le altre. */
  mossa: string;
  notazione: Notazione;
  onLinea: (l: LineaDaMostrare) => void;
  onChiudi: () => void;
}

export function Varianti({ posizione, mossa, notazione, onLinea, onChiudi }: Props) {
  const [linee, setLinee] = useState<{ altre: LineaMotore[]; concrete: LineaMotore[] } | null>(null);
  useEffect(() => {
    let vivo = true;
    dati().posizione(posizione.key).then(
      (r) => { if (vivo) setLinee({ altre: alternative(posizione.fen, r?.eval, mossa), concrete: lineeConcrete(posizione.fen, r?.eval) }); },
      () => { if (vivo) setLinee({ altre: [], concrete: [] }); },
    );
    return () => { vivo = false; };
  }, [posizione.key, mossa]);
  return (
    <FoglioInferiore aperto titolo={testo('mosse.varianti')} onChiudi={onChiudi}>
      <div class="all-varianti">
        {!linee ? <StatoCaricamento />
          : linee.altre.length + linee.concrete.length === 0 ? <p>{testo('stato.analisiMancante')}</p>
            : <Approfondimento alternative={linee.altre} linee={linee.concrete} notazione={notazione} onLinea={onLinea} />}
      </div>
    </FoglioInferiore>
  );
}
