import { describe, expect, it } from 'vitest';
import type { Opening } from '../../core/model/types';
import { positionKey } from '../../core/chess';
import { rigioca } from '../../core/analisi/partita';
import { ErroreImportazione } from '../../partite/rete';
import { aperturaDi, avvisoDi, cadenzaDi, esitoDi } from './dati';

const mosse = ['e2e4', 'e7e5', 'g1f3'];
const fens = rigioca(mosse).fens;
const voce = (name: string, i: number) => [positionKey(fens[i]!), { name } as Opening] as const;

describe('partite, dati di una riga', () => {
  it('apertura: la posizione con nome più avanti nella partita', () => {
    const m = new Map([voce('prima', 1), voce('seconda', 2)]);
    expect(aperturaDi(mosse, m)?.name).toBe('seconda');
    expect(aperturaDi([], m)).toBeUndefined();
    expect(aperturaDi(['e2e5'], m)).toBeUndefined();
  });

  it('esito dal mio colore', () => {
    expect(esitoDi({ result: '1-0', myColor: 'w' })).toBe('vinta');
    expect(esitoDi({ result: '1-0', myColor: 'b' })).toBe('persa');
    expect(esitoDi({ result: '1/2-1/2', myColor: 'b' })).toBe('patta');
    expect(esitoDi({ result: '*', myColor: 'w' })).toBe('senzaEsito');
  });

  it('cadenza dal sito o dal tempo del PGN; ciò che non si capisce si tace', () => {
    expect(cadenzaDi({ speed: 'blitz' })).toBe('Blitz');
    expect(cadenzaDi({ speed: 'correspondence' })).toBe('Corrispondenza');
    expect(cadenzaDi({ timeControl: '600+5' })).toBe('10+5');
    expect(cadenzaDi({ timeControl: '1/86400' })).toBe('');
    expect(cadenzaDi({ speed: 'constructor' })).toBe('');
  });

  it('errori: il sito bloccato e la rete mancante propongono il PGN; il 429 dice fino a quando', () => {
    const e = (tipo: ConstructorParameters<typeof ErroreImportazione>[0], ms?: number, n?: number) => new ErroreImportazione(tipo, '', ms, n);
    expect(avvisoDi(e('sito-non-risponde'), 'chesscom')).toEqual({ frase: 'Chess.com non risponde. Incolla il PGN.', pgn: true });
    expect(avvisoDi(e('senza-rete'), 'lichess').pgn).toBe(true);
    expect(avvisoDi(e('troppe-richieste', 60_000), 'lichess', 1000).fino).toBe(61_000);
    expect(avvisoDi(e('pgn-illeggibile', undefined, 3), null).frase).toBe('Non riesco a leggere la partita 3.');
    expect(avvisoDi(new Error('boh'), null).pgn).toBe(false);
  });
});
