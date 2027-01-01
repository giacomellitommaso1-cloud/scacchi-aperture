// Contenuto del modo «Approfondita» (DESIGN 4.8): «Alternative» (mossa · valutazione) e «Linee concrete».
// Non contiene testi scacchistici: mostra le linee e le valutazioni che riceve.
import { testo } from '../testi';
import { Chip } from './Componenti';
import { MossaSan } from './MossaSan';
import { etichettaMosse, type Notazione } from './notazione';
import type { LineaDaMostrare } from './anteprima';
import { etichettaValutazione, testoValutazione, type DatoValutazione } from './valutazione';

export interface LineaApprofondimento {
  fen: string;
  mosse: { uci: string; san: string }[];
  valutazione: DatoValutazione | null;
}

interface Props {
  alternative: LineaApprofondimento[];
  linee: LineaApprofondimento[];
  notazione: Notazione;
  onLinea?: (l: LineaDaMostrare) => void;
}

function Linea({ l, mosse, notazione, onLinea }: { l: LineaApprofondimento; mosse: LineaApprofondimento['mosse']; notazione: Notazione; onLinea?: Props['onLinea'] }) {
  return (
    <Chip
      class="chip-linea"
      etichetta={testo('ui.mostraLinea', { mosse: etichettaMosse(mosse.map((m) => m.san), notazione) })}
      onClick={() => onLinea?.({ fen: l.fen, mosse: l.mosse.map((m) => m.uci) })}
    >
      {mosse.map((m, i) => (
        <span key={i}>
          {i > 0 && ' '}
          <MossaSan san={m.san} notazione={notazione} />
        </span>
      ))}
    </Chip>
  );
}

function Valutazione({ v }: { v: DatoValutazione | null }) {
  return (
    <span class="approf-val">
      <span aria-hidden="true">{testoValutazione(v)}</span>
      <span class="solo-lettori">{etichettaValutazione(v)}</span>
    </span>
  );
}

export function Approfondimento({ alternative, linee, notazione, onLinea }: Props) {
  return (
    <>
      {alternative.length > 0 && (
        <section class="approf">
          <h3 class="approf-titolo">{testo('ui.alternative')}</h3>
          <ul>
            {alternative.map((l) => (
              <li key={l.mosse[0]!.uci}>
                <Linea l={l} mosse={l.mosse.slice(0, 1)} notazione={notazione} onLinea={onLinea} />
                <span aria-hidden="true">·</span>
                <Valutazione v={l.valutazione} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {linee.length > 0 && (
        <section class="approf">
          <h3 class="approf-titolo">{testo('ui.linee')}</h3>
          <ul>
            {linee.map((l, i) => (
              <li key={i}>
                <Linea l={l} mosse={l.mosse} notazione={notazione} onLinea={onLinea} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
