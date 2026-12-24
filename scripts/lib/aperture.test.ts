import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { ErroreRigaAperture, controllaIdUnici, idApertura, leggiTsv, sanDaPgn, trasformaRiga } from './aperture';
import { jsonStabile } from './segreti';

// Righe vere copiate da lichess-org/chess-openings (CC0), a.tsv e b.tsv, commit 48a8c0e733facfdc9a3723fe882e51ec28014074.
const NH3 = { file: 'a.tsv', numero: 2, eco: 'A00', name: 'Amar Opening', pgn: '1. Nh3' };
const PARIS = { file: 'a.tsv', numero: 3, eco: 'A00', name: 'Amar Opening: Paris Gambit', pgn: '1. Nh3 d5 2. g3 e5 3. f4' };
const FOOL = { file: 'a.tsv', numero: 9, eco: 'A00', name: "Barnes Opening: Fool's Mate", pgn: '1. f3 e5 2. g4 Qh4#' };

describe('aperture: trasformazione di una riga', () => {
  it('una riga con una mossa', () => {
    const g = trasformaRiga(NH3);
    expect(g.opening).toMatchObject({ eco: 'A00', name: 'Amar Opening', family: 'Amar Opening', uci: ['g1h3'], firstMove: 'g1h3' });
    expect(g.opening.key).toBe('rnbqkbnr/pppppppp/8/8/8/7N/PPPPPPPP/RNBQKB1R b KQkq -');
    expect(g.opening.id).toBe(idApertura('A00', 'Amar Opening', '1. Nh3'));
    expect(g.opening.id).toMatch(/^[0-9a-f]{10}$/);
    expect(g.chiavi).toEqual([g.opening.key]);
  });
  it('famiglia = parte del nome prima di ":"; chiave = ultima posizione', () => {
    const g = trasformaRiga(PARIS);
    expect(g.opening.family).toBe('Amar Opening');
    expect(g.opening.uci).toEqual(['g1h3', 'd7d5', 'g2g3', 'e7e5', 'f2f4']);
    expect(g.chiavi).toHaveLength(5);
    expect(g.chiavi[4]).toBe(g.opening.key);
  });
  it('matto e nome con apostrofo', () => {
    const g = trasformaRiga(FOOL);
    expect(g.opening.uci).toEqual(['f2f3', 'e7e5', 'g2g4', 'd8h4']);
    expect(g.opening.family).toBe("Barnes Opening");
  });
});

describe('aperture: rifiuto delle righe che non si rigiocano', () => {
  it('mossa illegale', () => {
    expect(() => trasformaRiga({ ...NH3, pgn: '1. Nf6' })).toThrow(ErroreRigaAperture);
    expect(() => trasformaRiga({ ...PARIS, pgn: '1. Nh3 d5 2. g3 e5 3. f5' })).toThrow(/mossa illegale "f5" \(semimossa 5\)/);
  });
  it('numerazione sbagliata, ECO non valido, colonne mancanti, intestazione diversa', () => {
    expect(() => trasformaRiga({ ...PARIS, pgn: '1. Nh3 d5 3. g3 e5 4. f4' })).toThrow(/non coincide/);
    expect(() => trasformaRiga({ ...NH3, eco: 'Z00' })).toThrow(/ECO/);
    expect(() => leggiTsv('a.tsv', 'eco\tname\tpgn\nA00\tAmar Opening\n')).toThrow(/3 colonne/);
    expect(() => leggiTsv('a.tsv', 'eco\tnome\tpgn\n')).toThrow(/intestazione/);
  });
  it('leggiTsv e sanDaPgn', () => {
    expect(leggiTsv('a.tsv', 'eco\tname\tpgn\nA00\tAmar Opening\t1. Nh3\n')).toEqual([{ file: 'a.tsv', numero: 2, eco: 'A00', name: 'Amar Opening', pgn: '1. Nh3' }]);
    expect(sanDaPgn('1. e4 c5 2. Nf3')).toEqual(['e4', 'c5', 'Nf3']);
  });
});

describe('aperture: fine riga e righe vuote', () => {
  const corpo = 'eco\tname\tpgn\nA00\tAmar Opening\t1. Nh3\nA00\tAmar Opening: Paris Gambit\t1. Nh3 d5 2. g3 e5 3. f4\n';
  it('CRLF e righe vuote finali danno le stesse righe del file normale', () => {
    const base = leggiTsv('a.tsv', corpo);
    expect(base).toHaveLength(2);
    expect(leggiTsv('a.tsv', corpo.replace(/\n/g, '\r\n'))).toEqual(base);
    expect(leggiTsv('a.tsv', corpo + '\n\n')).toEqual(base);
    expect(leggiTsv('a.tsv', corpo.replace(/\n/g, '\r\n') + '\r\n')).toEqual(base);
  });
  it('riga vuota in mezzo: messaggio chiaro con il numero di riga', () => {
    const rotto = 'eco\tname\tpgn\nA00\tAmar Opening\t1. Nh3\n\nA00\tAltro\t1. e4\n';
    expect(() => leggiTsv('a.tsv', rotto)).toThrow(/a\.tsv:3: riga vuota in mezzo al file/);
  });
});

describe('aperture: ripetibilità e identificativi', () => {
  const righe = [NH3, PARIS, FOOL];
  it('stesse righe, stessi byte (JSON stabile e gzip identici)', () => {
    const costruisci = (): { json: string; gz: Buffer } => {
      const aperture = righe.map((r) => ({ ...trasformaRiga(r).opening, src: 'chess-openings' }));
      const json = JSON.stringify({ formatVersion: 1, openings: aperture });
      return { json, gz: gzipSync(Buffer.from(json), { level: 9 }) };
    };
    const a = costruisci(), b = costruisci();
    expect(a.json).toBe(b.json);
    expect(a.gz.equals(b.gz)).toBe(true);
    // jsonStabile non dipende dall'ordine in cui sono state scritte le chiavi
    expect(jsonStabile({ b: 1, a: { d: 2, c: 3 } })).toBe(jsonStabile({ a: { c: 3, d: 2 }, b: 1 }));
  });
  it('id unico: righe diverse hanno id diversi, un doppione viene rifiutato', () => {
    const ap = righe.map((r) => trasformaRiga(r).opening);
    expect(() => controllaIdUnici(ap)).not.toThrow();
    expect(new Set(ap.map((o) => o.id)).size).toBe(ap.length);
    expect(() => controllaIdUnici([...ap, ap[0]!])).toThrow(/duplicato/);
  });
});
