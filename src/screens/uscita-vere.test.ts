// «Uscita dal repertorio» sulle partite di esempio dell'importazione, con gli alberi pubblicati. Sta in `screens` perché
// unisce `partite` e `trainer`, che non si importano tra loro.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../core/chess';
import type { AlberoUnito } from '../core/model/types';
import { INITIAL_FEN } from '../core/repertoire';
import { daChesscom } from '../partite/chesscom';
import { daLichess } from '../partite/lichess';
import { uscitaDalRepertorio } from '../trainer/uscita';

const fenDi = (mosse: readonly string[]) => mosse.reduce((f, m) => applicaUci(f, m), INITIAL_FEN);
const rep = (...alberi: AlberoUnito[]) => alberi.map((a) => ({ albero: a }));

describe('partite di esempio con gli alberi pubblicati', () => {
  const file = (n: string) => readFileSync(`${__dirname}/../partite/fixtures/${n}`, 'utf8');
  const pubblicato = (id: string): AlberoUnito =>
    JSON.parse(gunzipSync(readFileSync(`${__dirname}/../../public/data/rep/${id}.json.gz`)).toString()).tree;
  const repertorio = rep(...['w-scotch-game', 'w-italian-game', 'b-king-s-pawn-game-e2e4', 'b-queen-s-pawn-game-d2d4'].map(pubblicato));

  const mese = (JSON.parse(file('chesscom-mese.json')) as { games: Parameters<typeof daChesscom>[0][] }).games;
  const partite = [
    ...mese.flatMap((g) => daChesscom(g, 'Utente_Prova') ?? []),
    ...file('lichess.ndjson').split('\n').filter(Boolean).flatMap((r) => daLichess(JSON.parse(r) as Parameters<typeof daLichess>[0], 'Utente_Prova') ?? []),
  ];

  it('ogni partita ha un esito coerente con le mosse', () => {
    expect(partite.length).toBeGreaterThan(1);
    for (const p of partite) {
      for (const myColor of p.myColor ? [p.myColor] : (['w', 'b'] as const)) {
        const { moves } = p.mosse();
        const u = uscitaDalRepertorio({ moves, myColor }, repertorio)!;
        expect(u.key).toBe(positionKey(u.fen));
        expect(u.fen).toBe(fenDi(moves.slice(0, u.ply)));
        if (u.tipo === 'mia' || u.tipo === 'avversario') expect(u.giocata).toBe(moves[u.ply]);
        if (u.tipo === 'mia') expect(u.ply % 2).toBe(myColor === 'w' ? 0 : 1);
        if (u.tipo === 'avversario') expect(u.ply % 2).toBe(myColor === 'w' ? 1 : 0);
      }
    }
  });
});
