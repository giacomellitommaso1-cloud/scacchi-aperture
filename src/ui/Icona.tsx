import { ICONE, type NomeIcona } from './icone';

interface Props {
  nome: NomeIcona;
  /** Icona piena (voce attiva): riempimento tenue dentro il contorno. */
  piena?: boolean;
  dimensione?: number;
}

/** Icona decorativa (l'etichetta è sempre nel testo accanto o in aria-label del genitore). */
export function Icona({ nome, piena = false, dimensione = 24 }: Props) {
  return (
    <svg
      class={piena ? 'icona icona-piena' : 'icona'}
      width={dimensione}
      height={dimensione}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: ICONE[nome] }}
    />
  );
}
