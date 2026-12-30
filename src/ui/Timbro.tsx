// Timbro dell'esito (DESIGN_V3 3.7). L'annuncio per i lettori di schermo lo fa chi lo mostra (`role="status"`, una volta).
import { Icona, type NomeSegno } from './Icona';
import './hub.css';

export type TipoTimbro = 'giusto' | 'errore' | 'avviso';

const ICONE_TIMBRO: Record<TipoTimbro, NomeSegno> = { giusto: 'spunta', errore: 'errore', avviso: 'quasi' };

export function Timbro({ tipo, parola, grande = false }: { tipo: TipoTimbro; parola: string; grande?: boolean }) {
  const timbro = (
    <span class={`timbro timbro-${tipo}${grande ? ' timbro-grande' : ''}`}>
      <Icona nome={ICONE_TIMBRO[tipo]} dimensione={grande ? 28 : 18} />
      <span>{parola}</span>
    </span>
  );
  // Il timbro grande entra da 1,3 volte la sua misura: il posto lo contiene, così la pagina non scorre di lato.
  return grande ? <span class="timbro-posto">{timbro}</span> : timbro;
}
