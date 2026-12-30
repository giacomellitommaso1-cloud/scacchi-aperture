import type { ComponentChildren } from 'preact';
import { Illustrazione, type NomeIllustrazione } from './Illustrazione';
import { Maestro } from './maestri/Maestro';
import type { IdMaestro } from './maestri/tipi';

interface Props {
  illustrazione?: NomeIllustrazione;
  /** Il maestro pensieroso al posto dell'illustrazione (DESIGN_V3 3.13): frase di 6 parole al massimo. */
  maestro?: IdMaestro;
  frase: string;
  azione?: ComponentChildren;
}

/** Stato vuoto: maestro (o illustrazione), una frase, un pulsante. */
export function StatoVuoto({ illustrazione, maestro, frase, azione }: Props) {
  return (
    <section class="stato-vuoto">
      {maestro ? <Maestro chi={maestro} espressione="riflette" lato={96} /> : illustrazione && <Illustrazione nome={illustrazione} />}
      <p>{frase}</p>
      {azione}
    </section>
  );
}
