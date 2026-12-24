import { describe, expect, it } from 'vitest';
import {
  descrizioneMossaFreccia,
  etichettaCasa,
  etichetteCaselle,
  mossaDaTesto,
  sanDaUci,
  spostaCursore,
  tipoSuonoMossa,
} from './logica';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

describe('etichette delle caselle in italiano', () => {
  it('pezzo e colore, oppure vuota', () => {
    expect(etichettaCasa('e4', { type: 'p', color: 'w' })).toBe('e4, pedone bianco');
    expect(etichettaCasa('g8', { type: 'n', color: 'b' })).toBe('g8, cavallo nero');
    expect(etichettaCasa('d1', { type: 'q', color: 'w' })).toBe('d1, donna bianco');
    expect(etichettaCasa('e5', null)).toBe('e5, vuota');
  });

  it('64 etichette per la posizione iniziale', () => {
    const e = etichetteCaselle(INIZIALE);
    expect(e.size).toBe(64);
    expect(e.get('e1')).toBe('e1, re bianco');
    expect(e.get('a8')).toBe('a8, torre nero');
    expect(e.get('c1')).toBe('c1, alfiere bianco');
    expect(e.get('e4')).toBe('e4, vuota');
    expect([...e.values()].filter((x) => !x.endsWith('vuota'))).toHaveLength(32);
  });
});

describe('cursore da tastiera', () => {
  it('con il bianco in basso: destra aumenta la colonna, su aumenta la riga', () => {
    expect(spostaCursore('e2', 'ArrowRight', 'bianco')).toBe('f2');
    expect(spostaCursore('e2', 'ArrowLeft', 'bianco')).toBe('d2');
    expect(spostaCursore('e2', 'ArrowUp', 'bianco')).toBe('e3');
    expect(spostaCursore('e2', 'ArrowDown', 'bianco')).toBe('e1');
  });

  it('con il nero in basso le direzioni seguono lo schermo', () => {
    expect(spostaCursore('e7', 'ArrowRight', 'nero')).toBe('d7');
    expect(spostaCursore('e7', 'ArrowLeft', 'nero')).toBe('f7');
    expect(spostaCursore('e7', 'ArrowUp', 'nero')).toBe('e6');
    expect(spostaCursore('e7', 'ArrowDown', 'nero')).toBe('e8');
  });

  it('ai bordi il cursore resta dov\'è; Home e Fine vanno ai lati della riga', () => {
    expect(spostaCursore('a1', 'ArrowLeft', 'bianco')).toBe('a1');
    expect(spostaCursore('h8', 'ArrowUp', 'bianco')).toBe('h8');
    expect(spostaCursore('h8', 'ArrowRight', 'bianco')).toBe('h8');
    expect(spostaCursore('a1', 'ArrowDown', 'bianco')).toBe('a1');
    expect(spostaCursore('e4', 'Home', 'bianco')).toBe('a4');
    expect(spostaCursore('e4', 'End', 'bianco')).toBe('h4');
    expect(spostaCursore('e4', 'Home', 'nero')).toBe('h4');
    expect(spostaCursore('e4', 'End', 'nero')).toBe('a4');
  });
});

describe('mosse scritte a mano', () => {
  it('UCI legale', () => {
    const r = mossaDaTesto(INIZIALE, 'e2e4');
    expect(r.tipo).toBe('mossa');
    if (r.tipo === 'mossa') {
      expect(r.mossa.uci).toBe('e2e4');
      expect(r.mossa.san).toBe('e4');
    }
  });

  it('tollera spazi, maiuscole e trattino', () => {
    for (const t of [' e2e4 ', 'E2E4', 'e2-e4', 'e2 e4']) expect(mossaDaTesto(INIZIALE, t).tipo).toBe('mossa');
  });

  it('SAN con lettere internazionali', () => {
    const r = mossaDaTesto(INIZIALE, 'Nf3');
    expect(r.tipo === 'mossa' && r.mossa.uci).toBe('g1f3');
  });

  it('mossa illegale e testo senza senso: errore, nessuna mossa', () => {
    for (const t of ['e2e5', 'e7e5', 'pippo', '', 'e2', 'a1a1']) {
      const r = mossaDaTesto(INIZIALE, t);
      expect(r.tipo).toBe('errore');
    }
  });

  it('pezzo del lato che non ha il tratto: "Tocca al ..."', () => {
    expect(mossaDaTesto(INIZIALE, 'e7e5')).toEqual({ tipo: 'errore', motivo: 'Tocca al bianco.' });
    const nero = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
    expect(mossaDaTesto(nero, 'e4e5')).toEqual({ tipo: 'errore', motivo: 'Tocca al nero.' });
    // un pezzo del lato giusto ma mossa illegale resta "non legale"
    expect(mossaDaTesto(INIZIALE, 'e2e5')).toEqual({ tipo: 'errore', motivo: 'Mossa non legale in questa posizione.' });
  });

  it('SAN del lato che non ha il tratto: "Tocca al ..." come per l\'UCI', () => {
    const nero = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
    expect(mossaDaTesto(nero, 'Nf3')).toEqual({ tipo: 'errore', motivo: 'Tocca al nero.' });
    expect(mossaDaTesto(INIZIALE, 'Nf6')).toEqual({ tipo: 'errore', motivo: 'Tocca al bianco.' });
    expect(mossaDaTesto(INIZIALE, 'e5')).toEqual({ tipo: 'errore', motivo: 'Tocca al bianco.' });
    // SAN che non è legale per nessuno dei due lati, o testo senza senso: resta "non legale"
    expect(mossaDaTesto(INIZIALE, 'Nf5')).toEqual({ tipo: 'errore', motivo: 'Mossa non legale in questa posizione.' });
    expect(mossaDaTesto(INIZIALE, 'pippo')).toEqual({ tipo: 'errore', motivo: 'Mossa non legale in questa posizione.' });
  });

  it('promozione: senza pezzo chiede la scelta, con il pezzo la gioca', () => {
    const fen = '7k/4P3/8/8/8/8/8/K7 w - - 0 1';
    expect(mossaDaTesto(fen, 'e7e8')).toEqual({ tipo: 'promozione', da: 'e7', a: 'e8' });
    const r = mossaDaTesto(fen, 'e7e8n');
    expect(r.tipo === 'mossa' && r.mossa.promozione).toBe('n');
    // un pezzo non adatto a una mossa che non promuove è illegale
    expect(mossaDaTesto(INIZIALE, 'e2e4q').tipo).toBe('errore');
  });

  it('arrocco: UCI del re e SAN', () => {
    const fen = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
    expect(mossaDaTesto(fen, 'e1g1').tipo).toBe('mossa');
    const r = mossaDaTesto(fen, 'O-O-O');
    expect(r.tipo === 'mossa' && r.mossa.uci).toBe('e1c1');
  });
});

describe('suoni e frasi', () => {
  it('tipo di suono dalla SAN: scacco prima di cattura', () => {
    expect(tipoSuonoMossa('e4')).toBe('mossa');
    expect(tipoSuonoMossa('Nxe5')).toBe('cattura');
    expect(tipoSuonoMossa('Qxf7+')).toBe('scacco');
    expect(tipoSuonoMossa('Qh5#')).toBe('scacco');
    expect(tipoSuonoMossa('O-O')).toBe('arrocco');
    expect(tipoSuonoMossa('O-O-O+')).toBe('scacco');
  });

  it('SAN da UCI: solo se legale', () => {
    expect(sanDaUci(INIZIALE, 'g1f3')).toBe('Nf3');
    expect(sanDaUci(INIZIALE, 'e2e5')).toBeNull();
    expect(sanDaUci(INIZIALE, 'non')).toBeNull();
  });

  it('frase per la freccia: mossa legale a parole, altrimenti da-a', () => {
    expect(descrizioneMossaFreccia(INIZIALE, 'g1', 'f3')).toBe('Cavallo in f3');
    expect(descrizioneMossaFreccia(INIZIALE, 'e2', 'e5')).toBe('da e2 a e5');
    // la minaccia dell'avversario non è legale per chi muove: resta "da a"
    expect(descrizioneMossaFreccia(INIZIALE, 'd7', 'd5')).toBe('da d7 a d5');
  });
});

describe('mossaDaTesto: SAN severa', () => {
  it('rifiuta le forme permissive e accetta la SAN vera', () => {
    expect(mossaDaTesto(INIZIALE, 'Nf3').tipo).toBe('mossa');
    expect(mossaDaTesto(INIZIALE, 'Ngf3').tipo).toBe('errore'); // disambiguazione inutile: non è SAN
    expect(mossaDaTesto(INIZIALE, 'Nf6').tipo).toBe('errore');
  });
});
