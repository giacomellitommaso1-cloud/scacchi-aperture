// V2-018: un candidato «identità» che cede un pedone si salta. DATI DI PROVA SINTETICI: punteggi inventati solo per le regole.
import { describe, expect, it } from 'vitest';
import type { Evaluation } from '../model/types';
import { chooseMyMove, saldoDellaLinea } from './mine';
import type { MyMoveInput } from './mine';

// Dopo 1.e4 e5 2.Qh5, tocca al Nero.
const FEN = 'rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 0 1';
const CEDE = ['g8f6', 'h5e5', 'f8e7', 'e5f4', 'b8c6'];
const e: Evaluation = {
  src: 'prova', depth: 20, multipv: 3,
  pvs: [{ moves: ['b8c6', 'f1c4', 'g7g6', 'h5f3', 'g8f6'], cp: -20 }, { moves: CEDE, cp: 0 }, { moves: ['d7d6', 'f1c4', 'g7g6'], cp: 5 }],
};
const scelta = (nomi: Record<string, string>, altro: Partial<MyMoveInput> = {}) => {
  const r = chooseMyMove({ myColor: 'b', evalP: e, fen: FEN, opponentError: 'no', identityKey: 'Chiave', namesAfter: (u) => (nomi[u] ? [nomi[u]!] : []), ...altro });
  return r.ok ? [r.uci, r.rule] : r.leaf;
};

describe('saldo di materiale lungo la linea', () => {
  it('guarda dopo una mia mossa e non dice niente di una linea troppo corta', () => {
    expect(saldoDellaLinea(FEN, CEDE, 'b')).toBe(-1);
    expect(saldoDellaLinea(FEN, CEDE.slice(0, 2), 'b')).toBeUndefined();
  });
});

describe('identità che cede materiale', () => {
  it('senza altri candidati della stessa identità si gioca la migliore', () => {
    expect(scelta({ g8f6: 'Chiave' })).toEqual(['b8c6', 'migliore']);
  });
  it('si passa al candidato successivo della stessa identità', () => {
    expect(scelta({ g8f6: 'Chiave', d7d6: 'Chiave' })).toEqual(['d7d6', 'identita']);
  });
  it('l\'analisi della posizione dopo la mossa deve confermare', () => {
    const lineAfter = (u: string) => (u === 'g8f6' ? ['b1c3', 'b8c6', 'g1f3', 'd7d6', 'f1c4', 'c8e6'] : undefined);
    expect(scelta({ g8f6: 'Chiave' }, { lineAfter })).toEqual(['g8f6', 'identita']);
  });
  it('restano «Gambit» nel nome, linea della chiave e scelta dell\'utente', () => {
    expect(scelta({ g8f6: 'Chiave Gambit' })).toEqual(['g8f6', 'identita']);
    expect(scelta({ g8f6: 'Chiave Gambit' }, { identityKey: 'Chiave Gambit' })).toEqual(['g8f6', 'identita']);
    expect(scelta({}, { keyLineNext: 'g8f6' })).toEqual(['g8f6', 'identita']);
    expect(scelta({ g8f6: 'Chiave' }, { userChoice: 'g8f6' })).toEqual(['g8f6', 'scelta']);
  });
});
