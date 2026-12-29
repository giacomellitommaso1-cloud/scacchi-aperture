// File di «Indovina la mossa» (SPEC_V2 6.7). `null` = non preparati (o partita tolta); `DatiError` = c'è ma non si legge.
import type { GuessGame, GuessGamesFile, GuessIndexFile } from '../core/model/types';
import { creaDati, creaLettoreFile, dati, elenco, lettoreFile } from '../data';
import type { Forma, OpzioniLettura } from '../data';
import type { VoceMaestri } from './catalogo';

export interface LettoreMaestri {
  indice(): Promise<GuessIndexFile | null>;
  /** Le voci dell'indice con le semimosse chieste, lette dalle partite; quelle tolte non ci sono. */
  catalogo(): Promise<VoceMaestri[] | null>;
  partita(id: string): Promise<GuessGame | null>;
}

const formaIndice: Forma = (x) => typeof x['license'] === 'string' && elenco(x['games'], 'id', 'file', 'opening', 'family', 'winner');
const formaPartite: Forma = (x) =>
  elenco(x['games'], 'id', 'winner') && (x['games'] as Record<string, unknown>[]).every((g) => Array.isArray(g['moves']) && Array.isArray(g['questions']));

/** Senza opzioni usa i lettori dell'app (una sola cache); con le opzioni (test) ne crea di suoi. */
export function creaLettoreMaestri(o?: OpzioniLettura): LettoreMaestri {
  const lettore = o ? creaLettoreFile(o) : lettoreFile();
  const comune = o ? creaDati(o) : dati();
  async function leggi<T>(nome: string, forma: Forma): Promise<T | null> {
    const percorso = `maestri/${nome}.json.gz`;
    if (!(await comune.manifest()).files.some((f) => f.path === percorso)) return null;
    return lettore.leggi<T>(percorso, forma);
  }
  const indice = () => leggi<GuessIndexFile>('index', formaIndice);
  const partite = async (file: string): Promise<GuessGame[]> =>
    /^g-[0-9]+$/.test(file) ? (await leggi<GuessGamesFile>(file, formaPartite))?.games ?? [] : [];
  return {
    indice,
    async catalogo() {
      const voci = (await indice())?.games;
      if (!voci) return null;
      const tutte = (await Promise.all([...new Set(voci.map((v) => v.file))].map(partite))).flat();
      const perId = new Map(tutte.map((g) => [g.id, g]));
      return voci.flatMap((v) => {
        const g = perId.get(v.id);
        return g ? [{ ...v, plies: g.questions.map((q) => q.ply) }] : [];
      });
    },
    async partita(id) {
      const voce = (await indice())?.games.find((g) => g.id === id);
      return voce ? (await partite(voce.file)).find((g) => g.id === id) ?? null : null;
    },
  };
}
