// Pagina al posto di una schermata non ancora costruita (le rotte esistono già, per lavorare in parallelo). Non va
// pubblicata: `app/provvisorie.test.ts` fallisce sul ramo `main` finché `PROVVISORIE` non è vuoto.
import { TITOLI, VOCE_DI, VOCI } from '../app/navigazione';
import type { Rotta } from '../app/router';
import { testo } from '../testi';
import { Barra, TitoloPagina } from '../ui/Titoli';

export function Provvisoria({ rotta }: { rotta: Rotta }) {
  const titolo = testo(TITOLI[rotta]);
  const voce = VOCE_DI[rotta];
  return (
    <div data-testid="provvisoria">
      {VOCI.some((v) => v.rotta === rotta)
        ? <TitoloPagina titolo={titolo} />
        : <Barra titolo={titolo} href={`#/${voce}`} />}
      <p>{testo('stato.nonPronta')}</p>
    </div>
  );
}
