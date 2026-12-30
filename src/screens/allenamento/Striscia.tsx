// Striscia delle mosse sotto la scacchiera (DESIGN_V3 3.10): le ultime due mosse complete, da leggere. L'ultima è quella
// sulla scacchiera.
import { applicaUci } from '../../core/chess';
import { testo } from '../../testi';
import { Mossa } from '../../ui/Mossa';
import type { Notazione } from '../../ui/notazione';

/** `fen` = posizione da cui partono le `mosse`. */
export interface Storia { fen: string; mosse: readonly string[] }

export function Striscia({ storia, notazione }: { storia: Storia; notazione: Notazione }) {
  let f = storia.fen;
  const tutte = storia.mosse.map((uci) => {
    const [, tratto, , , , numero] = f.split(' ');
    const m = { fen: f, uci, bianco: tratto === 'w', numero: Number(numero) || 1 };
    f = applicaUci(f, uci);
    return m;
  });
  // Dal numero della penultima mossa completa: al massimo quattro semimosse.
  const ultima = tutte.at(-1);
  const inVista = ultima ? tutte.filter((m) => m.numero >= ultima.numero - 1) : [];
  return (
    <ol class="all-mosse" aria-label={testo('mosse.striscia')}>
      {inVista.map((m, i) => (
        <li key={`${m.numero}${m.bianco}`} aria-current={i === inVista.length - 1 ? 'step' : undefined}>
          {(m.bianco || i === 0) && <span class="all-numero">{m.numero}{m.bianco ? '.' : '…'}</span>}
          <Mossa fen={m.fen} uci={m.uci} notazione={notazione} />
        </li>
      ))}
    </ol>
  );
}
