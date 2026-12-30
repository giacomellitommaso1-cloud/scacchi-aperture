// «Uscita dal repertorio» sulle partite di esempio dell'importazione, con gli alberi pubblicati. Sta in `screens` perché
// unisce `partite` e `trainer`, che non si importano tra loro.
import { readdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { applicaUci, arroccoUciStandard, positionKey } from '../core/chess';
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

  const esito = (id: string, myColor: 'w' | 'b', r = repertorio) => {
    const { moves } = partite.find((p) => p.id === id)!.mosse();
    const u = uscitaDalRepertorio({ moves, myColor }, r)!;
    expect(u.key).toBe(positionKey(u.fen));
    expect(u.fen).toBe(fenDi(moves.slice(0, u.ply)));
    return {
      tipo: u.tipo, ply: u.ply, alberoId: u.alberoId,
      ...(u.tipo === 'mia' || u.tipo === 'avversario' ? { giocata: u.giocata } : {}),
      ...(u.tipo === 'mia' ? { attesa: u.attesa } : {}),
    };
  };
  const scozzese = { tipo: 'mia', ply: 10, alberoId: 'w-scotch-game', giocata: 'b1c3', attesa: 'c1f4' };
  // V2-018: dopo 1.e4 e5 2.Qh5 si consiglia 2...Nc6, la mossa di queste partite: si esce al 3.c3 dell'avversario.
  const donna = { tipo: 'avversario', ply: 4, alberoId: 'b-king-s-pawn-game-e2e4', giocata: 'c2c3' };

  it('il mio colore di ogni partita: tipo, ply e mossa giocata', () => {
    expect(partite.map((p) => [p.id, p.myColor])).toEqual([
      ['chesscom:live-1000000001', 'w'], ['chesscom:live-1000000002', 'b'], ['lichess:prova001', 'w'], ['lichess:prova002', 'b'],
    ]);
    expect(esito('chesscom:live-1000000001', 'w')).toEqual(scozzese);
    expect(esito('chesscom:live-1000000002', 'b')).toEqual(donna);
    expect(esito('lichess:prova001', 'w')).toEqual(scozzese);
    expect(esito('lichess:prova002', 'b')).toEqual(donna);
  });

  it('uscita dell’avversario: con il solo repertorio contro 1.d4, 1.e4 è fuori', () => {
    const soloD4 = rep(pubblicato('b-queen-s-pawn-game-d2d4'));
    for (const id of ['chesscom:live-1000000001', 'lichess:prova001']) {
      expect(esito(id, 'b', soloD4)).toEqual({ tipo: 'avversario', ply: 0, alberoId: 'b-queen-s-pawn-game-d2d4', giocata: 'e2e4' });
    }
  });
});

describe('alberi pubblicati', () => {
  it('l’arrocco è scritto nella forma standard (e1g1, non e1h1)', () => {
    const cartella = `${__dirname}/../../public/data/rep`;
    const nomi = readdirSync(cartella).filter((n) => /^[wb]-.*\.json\.gz$/.test(n));
    expect(nomi.length).toBeGreaterThan(0);
    const sbagliate: string[] = [];
    let arrocchi = 0;
    for (const nome of nomi) {
      const albero = (JSON.parse(gunzipSync(readFileSync(`${cartella}/${nome}`)).toString()) as { tree: AlberoUnito }).tree;
      for (const n of albero.nodes) {
        const mosse = [
          ...(n.my ? [[n.key, n.my.uci]] : []),
          ...(n.parent !== undefined && n.via !== undefined ? [[albero.nodes[n.parent]!.key, n.via]] : []),
        ] as [string, string][];
        for (const [key, uci] of mosse) {
          const standard = arroccoUciStandard(`${key} 0 1`, uci);
          if (standard !== uci) sbagliate.push(`${nome} ${key} ${uci}`);
          if (/^(e1[gc]1|e8[gc]8)$/.test(standard)) arrocchi++;
        }
      }
    }
    expect(sbagliate).toEqual([]);
    expect(arrocchi).toBeGreaterThan(0);
  });
});
