// Ingresso unico per le schermate: ricerca sui siti, PGN, salvataggio di una partita. L'elenco resta in
// memoria; una partita si salva solo quando l'utente la analizza, senza i nomi dei giocatori.
import type { Color } from '../core/model';
import { altreChesscom, cercaChesscom } from './chesscom';
import type { CursoreChesscom } from './chesscom';
import { altreLichess, cercaLichess } from './lichess';
import type { CursoreLichess } from './lichess';
import { creaRete } from './rete';
import type { OpzioniRete, Sito } from './rete';
import type { ArchivioPartite, ImportedGame, PartitaTrovata } from './tipi';

export { importaPgn } from './pgn';
export { ErroreImportazione, NOME_SITO } from './rete';

export type Cursore = ({ sito: 'chesscom' } & CursoreChesscom) | ({ sito: 'lichess' } & CursoreLichess);

export interface Pagina {
  partite: PartitaTrovata[];
  nascoste: number;
  illeggibili: number;
  /** Per «Altre partite»; `null` = non ce ne sono. */
  altre: Cursore | null;
}

export const testoNascoste = (n: number): string | null =>
  n === 0 ? null : n === 1 ? '1 partita con regole diverse non è mostrata' : `${n} partite con regole diverse non sono mostrate`;

export interface Importatore {
  cerca(sito: Sito, nome: string, annulla?: AbortSignal): Promise<Pagina>;
  altre(cursore: Cursore, annulla?: AbortSignal): Promise<Pagina>;
}

export function creaImportatore(o: OpzioniRete = {}): Importatore {
  const rete = creaRete(o);
  const pagina = <C>(sito: Sito, p: Omit<Pagina, 'altre'> & { altre: C | null }): Pagina => ({
    ...p,
    altre: p.altre ? ({ sito, ...p.altre } as unknown as Cursore) : null,
  });
  return {
    async cerca(sito, nome, annulla) {
      return sito === 'chesscom'
        ? pagina(sito, await cercaChesscom(rete, nome, annulla))
        : pagina(sito, await cercaLichess(rete, nome, annulla));
    },
    async altre(c, annulla) {
      return c.sito === 'chesscom'
        ? pagina(c.sito, await altreChesscom(rete, c, annulla))
        : pagina(c.sito, await altreLichess(rete, c, annulla));
    },
  };
}

/** Toglie i nomi; per il PGN il colore lo dice l'utente. */
export function daSalvare(p: PartitaTrovata, colore: Color, adesso: string): ImportedGame {
  const { nomi: _nomi, elo, myColor: _myColor, troppoCorta: _corta, semimosse: _n, mosse, ...resto } = p;
  const mio = elo[colore];
  const suo = elo[colore === 'w' ? 'b' : 'w'];
  return {
    ...resto,
    ...mosse(),
    myColor: colore,
    ...(mio !== undefined ? { myElo: mio } : {}),
    ...(suo !== undefined ? { oppElo: suo } : {}),
    createdAt: adesso,
    updatedAt: adesso,
    deleted: false,
  };
}

/** Salva la partita; se è già salvata restituisce quella (doppioni per `id`). */
export async function salvaPartita(
  archivio: ArchivioPartite,
  p: PartitaTrovata,
  colore: Color,
  adesso: string = new Date().toISOString(),
): Promise<ImportedGame> {
  const esistente = await archivio.leggi(p.id);
  if (esistente && !esistente.deleted) return esistente;
  const g = daSalvare(p, colore, adesso);
  await archivio.salva(g);
  return g;
}
