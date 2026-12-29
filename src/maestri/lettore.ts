// File di «Indovina la mossa» (SPEC_V2 6.7). `null` = non preparati (o partita tolta); `DatiError` = c'è ma non si legge.
import type { GuessGame, GuessGamesFile, GuessIndexFile } from '../core/model/types';
import { creaDati, creaLettoreFile, dati, elenco, lettoreFile } from '../data';
import type { Forma, OpzioniLettura } from '../data';

export interface LettoreMaestri {
  indice(): Promise<GuessIndexFile | null>;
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
  return {
    indice,
    async partita(id) {
      const voce = (await indice())?.games.find((g) => g.id === id);
      if (!voce || !/^g-[0-9]+$/.test(voce.file)) return null;
      return (await leggi<GuessGamesFile>(voce.file, formaPartite))?.games.find((g) => g.id === id) ?? null;
    },
  };
}
