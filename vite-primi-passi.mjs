// I testi di «Primi passi» (data/manual/primi-passi.json) nell'app: un pezzo di codice per lingua, `virtual:primi-passi/it` e
// `/en`, scaricato solo quando serve e messo in cache dal service worker come il resto del codice. Se lo stato del file non è
// `approvato` il pezzo è vuoto (`null`): testi e tappe non compaiono.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const FILE = resolve(process.cwd(), 'data/manual/primi-passi.json');
const PREFISSO = 'virtual:primi-passi/';

/** Ciò che finisce nell'app per una lingua: `null` se il file non è approvato o è incompleto. */
export function datiPubblicati(s, lingua) {
  const testi = s[lingua];
  return s.status === 'approvato' && testi && s.esempi ? { testi, esempi: s.esempi.map(({ tappa, fen, expect }) => ({ tappa, fen, expect })) } : null;
}

export function primiPassi() {
  return {
    name: 'primi-passi',
    resolveId: (id) => (id === `${PREFISSO}it` || id === `${PREFISSO}en` ? `\0${id}` : undefined),
    load(id) {
      if (!id.startsWith(`\0${PREFISSO}`)) return undefined;
      this.addWatchFile(FILE);
      const lingua = id.endsWith('/en') ? 'en' : 'it';
      return `export default ${JSON.stringify(datiPubblicati(JSON.parse(readFileSync(FILE, 'utf8')), lingua))};`;
    },
  };
}
