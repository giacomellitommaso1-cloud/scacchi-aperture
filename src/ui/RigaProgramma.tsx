// Riga del programma di oggi (DESIGN_V3 3.3). Non è un pulsante: c'è «Inizia». Va dentro un `<ul class="programma">`.
import { testo } from '../testi';
import { Icona } from './Icona';
import './hub.css';

export type StatoRiga = 'daFare' | 'corrente' | 'fatta';

export function RigaProgramma({ nome, minuti, stato }: { nome: string; minuti?: number; stato: StatoRiga }) {
  if (minuti === 0) return null;
  return (
    <li class={`riga-programma riga-${stato}`} aria-current={stato === 'corrente' ? 'step' : undefined}>
      <span class="riga-casella" role="img" aria-label={testo(stato === 'fatta' ? 'oggi.fatta' : 'oggi.daFare')}>
        {stato === 'fatta' && <Icona nome="spunta" dimensione={20} />}
      </span>
      <span class="riga-nome">{nome}</span>
      {minuti !== undefined && (
        <span class="riga-minuti">
          <span aria-hidden="true">{testo('comune.minuti', { n: minuti })}</span>
          <span class="solo-lettori">{testo('comune.min', { n: minuti })}</span>
        </span>
      )}
    </li>
  );
}
