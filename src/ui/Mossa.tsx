// Una mossa dentro una frase: icone o lettere a schermo, nome italiano per il lettore di schermo.
import { uciToSan } from '../core/chess';
import { MossaSan } from './MossaSan';
import { descriviSan, type Notazione } from './notazione';

export const sanDi = (fen: string, uci: string): string => {
  try { return uciToSan(fen, uci); } catch { return uci; }
};

export function Mossa({ fen, uci, notazione }: { fen: string; uci: string; notazione: Notazione }) {
  const s = sanDi(fen, uci);
  return (
    <span class="all-mossa">
      <span aria-hidden="true"><MossaSan san={s} notazione={notazione} /></span>
      <span class="solo-lettori">{descriviSan(s)}</span>
    </span>
  );
}
