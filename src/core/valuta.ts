// I gradi di «Valuta la posizione» (SPEC_HUB 4.1): la regola e il controllo del file, riusabili da `npm run validate` (V16).
// Le domande vanno dalle facili alle difficili: se una classe avesse un grado solo, il posto nella partita direbbe la risposta.
import { materiale } from './chess/chess';
import { CLASSI_VALUTA, DIFFICOLTA_VALUTA } from './model/types';
import type { ClasseValuta, VoceValuta } from './model/types';
import { VALUTA } from './params';

/**
 * Dal conto dei pezzi (`MATERIAL_VALUES`) e dalla classe. `bianco`, `nero`: facile = il conto dice la classe, media = pezzi
 * pari, difficile = il conto dice il contrario. `pari`: facile = pezzi pari, media = un punto di differenza, difficile = due o
 * più. `key` = `positionKey`; illeggibile = `ErroreScacchi`.
 */
export function difficoltaValuta(key: string, classe: ClasseValuta): VoceValuta['difficolta'] {
  const m = materiale(`${key} 0 1`);
  const diff = m.bianco - m.nero;
  if (classe === 'pari') return diff === 0 ? 'facile' : Math.abs(diff) === 1 ? 'media' : 'difficile';
  if (diff === 0) return 'media';
  return (diff > 0) === (classe === 'bianco') ? 'facile' : 'difficile';
}

/**
 * Problemi del file (elenco vuoto = a posto): gradi diversi da quelli ricalcolati, e classi a cui non bastano le voci di un
 * grado (`minimo`, di base una partita intera).
 */
export function controllaGradiValuta(
  voci: readonly Pick<VoceValuta, 'key' | 'classe' | 'difficolta'>[], minimo: number = VALUTA.domande,
): string[] {
  const problemi: string[] = [];
  const quante = new Map<string, number>();
  for (const v of voci) {
    let atteso: VoceValuta['difficolta'];
    try {
      atteso = difficoltaValuta(v.key, v.classe);
    } catch {
      problemi.push(`${v.key}: posizione illeggibile`);
      continue;
    }
    if (atteso !== v.difficolta) problemi.push(`${v.key}: difficoltà ${v.difficolta}, attesa ${atteso}`);
    const k = `${v.classe} ${atteso}`;
    quante.set(k, (quante.get(k) ?? 0) + 1);
  }
  for (const c of CLASSI_VALUTA) {
    for (const d of DIFFICOLTA_VALUTA) {
      const n = quante.get(`${c} ${d}`) ?? 0;
      if (n < minimo) problemi.push(`classe ${c}, grado ${d}: ${n} voci, ne servono almeno ${minimo}`);
    }
  }
  return problemi;
}
