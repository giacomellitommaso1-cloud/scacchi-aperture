import type { ComponentChildren } from 'preact';
import { Illustrazione, type NomeIllustrazione } from './Illustrazione';

interface Props {
  illustrazione: NomeIllustrazione;
  frase: string;
  azione?: ComponentChildren;
}

/** Stato vuoto (DESIGN 3.12): illustrazione, una frase, un pulsante. */
export function StatoVuoto({ illustrazione, frase, azione }: Props) {
  return (
    <section class="stato-vuoto">
      <Illustrazione nome={illustrazione} />
      <p>{frase}</p>
      {azione}
    </section>
  );
}
