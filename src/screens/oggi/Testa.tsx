// Titolo di Oggi con «Personalizza» (DESIGN_V3 4.1). Sta nel pezzo iniziale: il titolo c'è subito e il fuoco non si perde
// quando arriva il resto della schermata. H23 ci mette il giorno («Mercoledì 30»).
import { testo } from '../../testi';
import { Icona } from '../../ui/Icona';
import { TitoloPagina } from '../../ui/Titoli';

export function TestaOggi() {
  const personalizza = testo('oggi.personalizza');
  return (
    <TitoloPagina
      titolo={testo('nav.oggi')}
      azione={<a class="pulsante-icona" href="#/personalizza" aria-label={personalizza} title={personalizza}><Icona nome="personalizza" /></a>}
    />
  );
}
