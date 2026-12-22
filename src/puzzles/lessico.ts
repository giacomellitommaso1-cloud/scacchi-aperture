// Lessico dei giudizi per verificare le spiegazioni dei puzzle nell'app: stesso file di `data/manual/lessico-giudizi.json`,
// con le radici normalizzate come fa `loadLexicon` (che qui non si usa perché serve il registro delle fonti, che nell'app non c'è:
// il file è già controllato da `npm run validate`). Un test confronta i due risultati.
import radici from '../../data/manual/lessico-giudizi.json';
import { normalizeWord } from '../core/explain';
import type { Lexicon } from '../core/explain';
import type { LexiconEntry } from '../core/model';

export const lessicoGiudizi: Lexicon = {
  entries: (radici.roots as unknown as LexiconEntry[]).map((r) => ({ ...r, root: normalizeWord(r.root) })),
};
