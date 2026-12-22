// Lessico dei giudizi per verificare le spiegazioni dal vivo: lo stesso file di `data/manual/lessico-giudizi.json` che usa
// `npm run validate` (stessa normalizzazione di `loadLexicon`, senza il registro delle fonti, che nell'app non c'è).
import radici from '../../data/manual/lessico-giudizi.json';
import { normalizeWord } from '../core/explain';
import type { Lexicon } from '../core/explain';
import type { LexiconEntry } from '../core/model';

export const lessicoGiudizi: Lexicon = {
  entries: (radici.roots as unknown as LexiconEntry[]).map((r) => ({ ...r, root: normalizeWord(r.root) })),
};
