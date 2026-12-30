// «Fatto per oggi» (DESIGN_V3 4.2): timbro, settimana, tre numeri, il maestro e «Chiudi».
import type { ComponentChildren } from 'preact';
import { testo } from '../../testi';
import { Pulsante } from '../../ui/Componenti';
import { Timbro } from '../../ui/Timbro';
import type { FontePiano } from './fonti';
import { numeriFinito } from './programma';

export function Finito({ resoconto, settimana, saluto, onChiudi }: {
  resoconto: FontePiano['resoconto']; settimana: ComponentChildren; saluto: ComponentChildren; onChiudi: () => void;
}) {
  return (
    <div class="oggi og-finito" data-testid="oggi-finito">
      <p class="og-timbro" role="status"><Timbro tipo="giusto" grande parola={testo('finito.titolo')} /></p>
      {settimana}
      <dl class="og-numeri">
        {numeriFinito(resoconto).map((n) => (
          <div key={n.chiave}><dt>{testo(n.chiave)}</dt><dd>{n.valore}</dd></div>
        ))}
      </dl>
      {saluto}
      <Pulsante variante="primario" class="og-inizia" onClick={onChiudi}>{testo('comune.chiudi')}</Pulsante>
    </div>
  );
}
