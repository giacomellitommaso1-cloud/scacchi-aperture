// Una mossa dentro una frase dell'interfaccia: icone o lettere a schermo; per il lettore di schermo il nome italiano, in
// inglese la notazione (niente parole italiane a metà frase).
import { uciToSan } from '../core/chess';
import { linguaAttiva } from '../testi';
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
      <span class="solo-lettori">{linguaAttiva.value === 'en' ? s : descriviSan(s)}</span>
    </span>
  );
}
