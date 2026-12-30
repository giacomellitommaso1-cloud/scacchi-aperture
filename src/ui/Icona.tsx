import { ICONE_HUB, type NomeIconaHub } from './icone/hub';
import { ICONE, type NomeIcona } from './icone';

export type NomeSegno = NomeIcona | NomeIconaHub;

const TUTTE: Record<NomeSegno, string> = { ...ICONE, ...ICONE_HUB };

interface Props {
  nome: NomeSegno;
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
      stroke-width="2.1"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: TUTTE[nome] }}
    />
  );
}
