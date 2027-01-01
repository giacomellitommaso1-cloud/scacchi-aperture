import { filtroPartite, impostaFiltroPartite, OPZIONI_PARTITE } from '../app/filtro-partite';
import { testo } from '../testi';

/** Le etichette di `app/filtro-partite`, nella lingua attiva: i numeri restano i suoi. */
function nome(valore: string, etichetta: string): string {
  if (valore === 'tutti') return testo('ui.tutti');
  const estremo = /^(fino a|da) (\d+)$/.exec(etichetta);
  return estremo ? testo(estremo[1] === 'da' ? 'ui.da' : 'ui.finoA', { n: estremo[2]! }) : etichetta;
}

export function FiltroPartite() {
  return (
    <label class="filtro-partite">
      <span>{testo('ui.partiteDi')}</span>
      <select
        data-testid="filtro-partite"
        value={String(filtroPartite.value)}
        onChange={(e) => {
          const v = (e.currentTarget as HTMLSelectElement).value;
          impostaFiltroPartite(OPZIONI_PARTITE.find((o) => String(o.valore) === v)!.valore);
        }}
      >
        {OPZIONI_PARTITE.map((o) => <option key={o.valore} value={String(o.valore)}>{nome(String(o.valore), o.etichetta)}</option>)}
      </select>
    </label>
  );
}
