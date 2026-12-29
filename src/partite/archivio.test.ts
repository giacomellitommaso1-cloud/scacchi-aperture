// Importatori veri (sulle risposte di prova) -> storage vero -> analisi, con un motore finto.
import { readFileSync } from 'node:fs';
import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { describe, expect, it } from 'vitest';
import { GAME_ANALYSIS } from '../core/analisi';
import { validateGame } from '../core/model';
import { SRC_MOTORE } from '../engine';
import { openStorage } from '../storage';
import { analizzaPartita } from './analisi';
import { archivioAnalisi, archivioPartite } from './archivio';
import { daChesscom } from './chesscom';
import { daSalvare, importaPgn, salvaPartita } from './importa';
import { daLichess } from './lichess';

const file = (n: string) => readFileSync(`${__dirname}/fixtures/${n}`, 'utf8');
const ADESSO = '2026-12-29T10:00:00.000Z';

describe('archivio vero di partite e analisi', () => {
  it('le partite dei tre importatori superano lo schema e non portano nomi', async () => {
    const trovate = [
      ...(JSON.parse(file('chesscom-mese.json')) as { games: never[] }).games.map((g) => daChesscom(g, 'utente_prova')),
      ...file('lichess.ndjson').split('\n').filter((r) => r.trim()).map((r) => daLichess(JSON.parse(r) as never, 'utente_prova')),
      ...(await importaPgn(file('partite.pgn'))).partite,
    ].filter((p) => p !== null);
    expect(new Set(trovate.map((p) => p.source))).toEqual(new Set(['chesscom', 'lichess', 'pgn']));
    for (const p of trovate) expect(validateGame(daSalvare(p, 'w', ADESSO)), p.id).toEqual([]);
  });

  it('salva, analizza, rilegge e applica il limite di analisi', async () => {
    const storage = await openStorage({ factory: new IDBFactory() });
    const p = (await importaPgn(file('partite.pgn'))).partite.find((x) => !x.troppoCorta)!;
    const g = await salvaPartita(archivioPartite(storage), p, 'w', ADESSO);
    expect(await salvaPartita(archivioPartite(storage), p, 'b', ADESSO)).toMatchObject({ id: g.id, myColor: 'w' });
    const motore = {
      variante: 'lite' as const,
      analizza: async () => ({ tipo: 'ok' as const, evaluation: { src: SRC_MOTORE.lite, depth: 18, multipv: 1, pvs: [{ moves: [], cp: 0 }] } }),
      annulla: () => undefined,
    };
    const r = await analizzaPartita(g, { motore, archivio: archivioAnalisi(storage) });
    expect(r).toMatchObject({ stato: 'completa', salvataggioFallito: false });
    expect((await storage.analyses.get(g.id))?.positions).toHaveLength(g.moves.length + 1);
    expect(GAME_ANALYSIS.keepAnalyses).toBe(100);
    for (let i = 0; i < 100; i++) {
      const id = `pgn:altra-${i}`;
      await storage.games.put({ ...g, id });
      await archivioAnalisi(storage).salva({ ...r.analisi, gameId: id, analyzedAt: new Date(Date.UTC(2030, 0, 1, 0, i)).toISOString() });
    }
    const rimaste = await storage.analyses.list();
    expect(rimaste).toHaveLength(100);
    expect(rimaste.some((a) => a.gameId === g.id)).toBe(false);
    expect(await storage.games.list()).toHaveLength(101);
  });
});
