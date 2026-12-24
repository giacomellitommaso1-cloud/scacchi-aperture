import { describe, expect, it } from 'vitest';
import { applicaUci } from '../../src/core/chess';
import { collega, confronta, controllaIntestazione, costruisciIndice, COLONNE, difficolta, fascia, leggiRiga, normalizza, passaFiltro, Secchi, sha1 } from './puzzle';

const FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const riga = (o: Partial<Record<string, string>> = {}): string => {
  const v: Record<string, string> = { id: 'ab12C', fen: FEN, moves: 'e2e4 e7e5', rating: '1500', rd: '80', pop: '90', plays: '1000', themes: 'fork short', url: 'https://lichess.org/x', tags: 'Italian_Game', daily: '', ...o };
  return [v['id'], v['fen'], v['moves'], v['rating'], v['rd'], v['pop'], v['plays'], v['themes'], v['url'], v['tags'], v['daily']].join(',');
};
const idx = costruisciIndice([
  { name: 'Italian Game', family: 'Italian Game' },
  { name: 'Italian Game: Two Knights Defense', family: 'Italian Game' },
  { name: "Queen's Gambit Declined", family: "Queen's Gambit" },
]);

describe('lettura riga', () => {
  it('legge i campi e calcola l\'hash della riga originale', () => {
    const r = leggiRiga(riga());
    expect(r).toMatchObject({ id: 'ab12C', rating: 1500, rd: 80, popularity: 90, plays: 1000, moves: ['e2e4', 'e7e5'], themes: ['fork', 'short'], tagsGrezzi: ['Italian_Game'], mossaFen: 1 });
    expect(r.rowHash).toBe(sha1(riga()));
  });
  it('rifiuta righe rotte', () => {
    expect(() => leggiRiga('a,b,c')).toThrow(/campi/);
    expect(() => leggiRiga(riga({ rating: 'x' }))).toThrow(/Rating/);
    expect(() => leggiRiga(riga({ moves: 'e2e4' }))).toThrow(/2 mosse/);
    expect(() => leggiRiga(riga({ id: 'a b' }))).toThrow(/PuzzleId/);
  });
  it('controlla l\'intestazione', () => {
    expect(() => controllaIntestazione(COLONNE.join(','))).not.toThrow();
    expect(() => controllaIntestazione('PuzzleId,FEN')).toThrow(/inattesa/);
  });
});

describe('filtro, fasce, difficoltà', () => {
  it('filtro di qualità ai limiti', () => {
    expect(passaFiltro(leggiRiga(riga({ rd: '90', pop: '80', plays: '300' })))).toBe(true);
    expect(passaFiltro(leggiRiga(riga({ rd: '91' })))).toBe(false);
    expect(passaFiltro(leggiRiga(riga({ pop: '79' })))).toBe(false);
    expect(passaFiltro(leggiRiga(riga({ plays: '299' })))).toBe(false);
  });
  it('fasce di 100 punti da 400 a 2900', () => {
    expect(fascia(399)).toBeNull();
    expect(fascia(400)).toBe(400);
    expect(fascia(499)).toBe(400);
    expect(fascia(2999)).toBe(2900);
    expect(fascia(3000)).toBeNull();
    expect(fascia(2100, 2000)).toBeNull();
    expect(fascia(2099, 2000)).toBe(2000);
  });
  it('difficoltà rispetto al centro, minimo 400', () => {
    expect(difficolta(1049, 1200)).toBe('easy');
    expect(difficolta(750, 1200)).toBe('easy');
    expect(difficolta(749, 1200)).toBeNull();
    expect(difficolta(1050, 1200)).toBe('medium');
    expect(difficolta(1349, 1200)).toBe('medium');
    expect(difficolta(1350, 1200)).toBe('hard');
    expect(difficolta(1650, 1200)).toBeNull();
    expect(difficolta(400, 800)).toBe('easy'); // c-450 = 350, ma il minimo è 400
    expect(difficolta(399, 800)).toBeNull();
  });
});

describe('collegamento alle famiglie', () => {
  it('normalizza i nomi', () => {
    expect(normalizza("Queen's Gambit: Declined, Main")).toBe('queens_gambit_declined_main');
  });
  it('collega tag di variante e di famiglia; segnala i non riconosciuti', () => {
    const c = collega(leggiRiga(riga({ tags: 'Italian_Game_Two_Knights_Defense Nonexistent_Opening Queens_Gambit_Declined' })), idx);
    expect(c.famiglie).toEqual(['Italian Game', "Queen's Gambit"]);
    expect(c.riconosciuti).toBe(2);
  });
  it('i tag "..._Other_variations" vanno alla famiglia solo se il nome senza suffisso esiste', () => {
    expect(collega(leggiRiga(riga({ tags: 'Italian_Game_Other_variations' })), idx).famiglie).toEqual(['Italian Game']);
    expect(collega(leggiRiga(riga({ tags: 'Russian_Game_Other_variations' })), idx).famiglie).toEqual([]);
  });
  it('ignora i tag dei puzzle iniziati alla mossa 20 o dopo', () => {
    const fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 20';
    const c = collega(leggiRiga(riga({ fen })), idx);
    expect(c).toMatchObject({ famiglie: [], ignorati: true });
    expect(collega(leggiRiga(riga({ fen: fen.replace(' 20', ' 19') })), idx).famiglie).toEqual(['Italian Game']);
  });
  it('rifiuta due famiglie con lo stesso identificativo', () => {
    expect(() => costruisciIndice([{ name: 'A b', family: 'A b' }, { name: 'A-b', family: 'A-b' }])).toThrow(/stesso identificativo/);
  });
});

describe('secchi e ordine di scelta', () => {
  const p = (id: string, popularity: number, plays: number) => ({ id, popularity, plays });
  it('Popularity, poi NbPlays, poi id', () => {
    const l = [p('b', 90, 10), p('a', 90, 10), p('c', 95, 1), p('d', 90, 20)].sort(confronta).map((x) => x.id);
    expect(l).toEqual(['c', 'd', 'a', 'b']);
  });
  it('tiene i migliori N e il risultato non dipende dall\'ordine di arrivo', () => {
    const xs = Array.from({ length: 25 }, (_, i) => p(`id${String(i).padStart(2, '0')}`, 80 + (i % 7), 300 + i));
    const a = new Secchi<typeof xs[0]>(10), b = new Secchi<typeof xs[0]>(10);
    for (const x of xs) a.inserisci('k', x);
    for (const x of [...xs].reverse()) b.inserisci('k', x);
    expect(a.elementi('k')).toHaveLength(10);
    expect(a.elementi('k').map((x) => x.id)).toEqual(b.elementi('k').map((x) => x.id));
    expect(a.entrerebbe('k', p('zz', 80, 300))).toBe(false);
    expect(a.entrerebbe('altro', p('zz', 80, 300))).toBe(true);
  });
});

describe('posizione mostrata', () => {
  it('dopo la prima mossa dell\'archivio, con mosse legali', () => {
    const r = leggiRiga(riga());
    const mostrata = applicaUci(r.fen, r.moves[0]!);
    expect(mostrata.startsWith('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b')).toBe(true);
    expect(() => applicaUci(mostrata, r.moves[1]!)).not.toThrow();
    expect(() => applicaUci(r.fen, 'e2e5')).toThrow();
  });
});
