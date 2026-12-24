import { aggiornamentoPronto, applicaAggiornamento } from './pwa';

// «Nuova versione pronta»: l'unico avviso legato alla rete (DESIGN 3.12). Offline non è mai un errore.
export function AvvisoAggiornamento() {
  if (!aggiornamentoPronto.value) return null;
  return (
    <div class="avviso-aggiornamento" role="status">
      <span>Nuova versione pronta</span>
      <div class="avviso-azioni">
        <button type="button" class="pulsante pulsante-testuale" onClick={() => { aggiornamentoPronto.value = false; }}>
          Più tardi
        </button>
        <button type="button" class="pulsante pulsante-primario" onClick={applicaAggiornamento}>
          Aggiorna
        </button>
      </div>
    </div>
  );
}
