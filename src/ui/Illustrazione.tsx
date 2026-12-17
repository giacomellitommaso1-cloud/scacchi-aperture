export type NomeIllustrazione = 'scacchiera' | 'lente' | 'grafico' | 'installa';

const DISEGNI: Record<NomeIllustrazione, string> = {
  scacchiera:
    '<rect x="16" y="16" width="64" height="64" rx="4" class="il-tenue"/><rect x="48" y="16" width="16" height="16" class="il-pieno"/><rect x="16" y="32" width="16" height="16" class="il-pieno"/><rect x="32" y="48" width="16" height="16" class="il-pieno"/><rect x="64" y="48" width="16" height="16" class="il-pieno"/><rect x="48" y="64" width="16" height="16" class="il-pieno"/><rect x="16" y="64" width="16" height="16" class="il-pieno"/><rect x="16" y="16" width="64" height="64" rx="4" fill="none"/>',
  lente: '<circle cx="42" cy="42" r="22" class="il-tenue"/><path d="m58 58 22 22"/>',
  grafico: '<rect x="18" y="52" width="14" height="28" rx="3" class="il-tenue"/><rect x="41" y="34" width="14" height="46" rx="3" class="il-tenue"/><rect x="64" y="18" width="14" height="62" rx="3" class="il-tenue"/><path d="M12 84h72"/>',
  installa:
    '<rect x="30" y="10" width="36" height="76" rx="8" class="il-tenue"/><path d="M48 70h.01"/><path d="M40 44l8-7 8 7"/><path d="M42 58V46m12 12V46"/>',
};

/** Disegno a linea per gli stati vuoti (DESIGN 4.11): 96 px, colore primario + tenue, mai animato. */
export function Illustrazione({ nome }: { nome: NomeIllustrazione }) {
  return (
    <svg
      class="illustrazione"
      width="96"
      height="96"
      viewBox="0 0 96 96"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: DISEGNI[nome] }}
    />
  );
}
