// Che cosa serve a più riquadri di Oggi.
import { linguaAttiva } from '../../../testi';
import { calcolaMappaErrori, type MappaErrori } from '../../../trainer/mappa-errori';
import { fusoOrario } from '../../allenamento-dati';
import { nomeAlbero } from '../../repertorio-dati';
import type { DatiFonti, FonteSchede, ValoriFonti } from '../fonti';
import type { Fonte } from '../registro';

/** Il valore di una fonte; `undefined` se non si è potuta leggere (il riquadro mostra il guasto). */
export function valore<F extends Fonte>(dati: DatiFonti, fonte: F): ValoriFonti[F] | undefined {
  const e = dati[fonte];
  return e?.ok ? (e.valore as ValoriFonti[F]) : undefined;
}

/** La mappa degli errori con le soglie di SPEC_V2 5, la stessa della pagina «I miei errori». */
export const mappa = (s: FonteSchede): MappaErrori =>
  calcolaMappaErrori({ alberi: s.alberi, cards: s.cards, reviews: s.reviews, now: new Date(), timeZone: fusoOrario() });

/** Il nome dell'apertura di un albero nella lingua scelta: in inglese quello originale. */
export function nomeApertura(s: FonteSchede, alberoId: string): string {
  const a = s.alberi.find((x) => x.id === alberoId);
  if (!a) return alberoId;
  const { nome, originale } = nomeAlbero(a, s.aperture);
  return (linguaAttiva.value === 'it' ? nome : originale ?? nome) || alberoId;
}
