import { filtroPartite, impostaFiltroPartite, OPZIONI_PARTITE } from '../app/filtro-partite';

export function FiltroPartite() {
  return (
    <label class="filtro-partite">
      <span>Partite di</span>
      <select
        data-testid="filtro-partite"
        value={String(filtroPartite.value)}
        onChange={(e) => {
          const v = (e.currentTarget as HTMLSelectElement).value;
          impostaFiltroPartite(OPZIONI_PARTITE.find((o) => String(o.valore) === v)!.valore);
        }}
      >
        {OPZIONI_PARTITE.map((o) => <option key={o.valore} value={String(o.valore)}>{o.etichetta}</option>)}
      </select>
    </label>
  );
}
