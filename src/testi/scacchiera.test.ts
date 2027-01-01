// @vitest-environment happy-dom
// Le parole della scacchiera: l'italiano resta quello di sempre, in inglese non deve restare nulla di italiano.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { annuncioMossa, descrizioneMossaFreccia, etichettaCasa, etichetteCaselle, fraseErrore, mossaDaTesto } from '../board/logica';
import { montaScacchiera } from '../board/scacchiera';
import type { ControlloScacchiera } from '../board/tipi';
import { caricaLingua } from '.';
import { testiScacchiera } from './scacchiera';
import { descriviSan } from '../ui/notazione';

const { it: ita, en } = testiScacchiera;
const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const PROMOZIONE = '8/4P3/8/8/8/2k5/8/4K3 w - - 0 1';
const ITALIANO = /\b(scacc\w*|pedon\w+|cavall\w+|alfiere|torre|donna|frecc\w+|cerchi\w*|caselle|mossa|mosse|vuota|bianc\w+|ner[oa]|tocca|gioca|scrivi|scegli|selezion\w+|arrocco)\b/i;

describe('italiano come prima', () => {
  it('annunci delle mosse', () => {
    expect(annuncioMossa('Nf3', ita)).toBe('Cavallo in f3');
    expect(annuncioMossa('e4', ita)).toBe('Pedone in e4');
    expect(annuncioMossa('Bxe5+', ita)).toBe('Alfiere prende in e5. Scacco');
    expect(annuncioMossa('O-O', ita)).toBe('Arrocco corto');
    expect(annuncioMossa('O-O-O+', ita)).toBe('Arrocco lungo');
    expect(annuncioMossa('exd8=Q#', ita)).toBe('Pedone prende in d8, promosso a donna. Scacco matto');
  });
  it('caselle, frecce ed errori', () => {
    expect(etichettaCasa('e4', { type: 'p', color: 'w' }, ita)).toBe('e4, pedone bianco');
    expect(etichettaCasa('g8', { type: 'n', color: 'b' }, ita)).toBe('g8, cavallo nero');
    expect(etichettaCasa('d1', { type: 'q', color: 'w' }, ita)).toBe('d1, donna bianco');
    const e = etichetteCaselle(INIZIALE, ita);
    expect(e.size).toBe(64);
    expect(e.get('a8')).toBe('a8, torre nero');
    expect(e.get('e4')).toBe('e4, vuota');
    expect(descrizioneMossaFreccia(INIZIALE, 'g1', 'f3', ita)).toBe('Cavallo in f3');
    expect(descrizioneMossaFreccia(INIZIALE, 'e2', 'e5', ita)).toBe('da e2 a e5');
    const r = mossaDaTesto(INIZIALE, 'e7e5');
    expect(r.tipo === 'errore' && fraseErrore(r.motivo, ita)).toBe('Tocca al bianco.');
    expect(ita.freccia('errore', 'x')).toBe('Freccia rossa tratteggiata: x');
    expect(ita.etichetta('nero')).toBe('Scacchiera, nero in basso');
    expect(ita.selezionato('e2', ['e3', 'e4'])).toBe('e2 selezionato. Mosse possibili: e3, e4.');
  });
});

describe('scacchiera montata in inglese', () => {
  let c: ControlloScacchiera | undefined;
  afterEach(() => { c?.distruggi(); document.body.replaceChildren(); });

  /** Tutto ciò che si vede o si fa leggere. */
  const parole = (radice: HTMLElement): string[] => [...radice.querySelectorAll<HTMLElement>('*')].flatMap((el) => [
    el.getAttribute('aria-label'), el.getAttribute('title'), el.getAttribute('placeholder'),
    el.children.length === 0 ? el.textContent : null,
  ]).filter((x): x is string => !!x);

  it('nessuna parola italiana: caselle, frecce, cerchi, campo delle mosse, errori, promozione; poi torna l’italiano', () => {
    vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
    const radice = document.body.appendChild(document.createElement('div'));
    const props = {
      fen: PROMOZIONE,
      frecce: [{ da: 'e1', a: 'e2', tipo: 'giusta' as const }, { da: 'c3', a: 'c4', tipo: 'maestro' as const }],
      cerchi: [{ casa: 'e4', tipo: 'errore' as const }],
    };
    c = montaScacchiera(radice, props, en);
    c.apriCampoMosse();
    const campo = radice.querySelector('input')!;
    const manda = (v: string) => { campo.value = v; radice.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true })); };
    manda('e1e5');
    expect(radice.textContent).toContain('That move is not legal in this position.');
    manda('e7e8');
    const visti = parole(radice);
    expect(visti).toEqual(expect.arrayContaining(['e7, white pawn', 'c3, black king', 'Solid green arrow: King to e2', "Coach's red arrow: from c3 to c4", 'Dashed red circle: e4', 'Queen', 'Knight', 'Squares']));
    expect(visti.filter((x) => ITALIANO.test(x))).toEqual([]);
    c.aggiorna(props, ita);
    expect(parole(radice)).toEqual(expect.arrayContaining(['e7, pedone bianco', 'Caselle', 'Gioca']));
  });
});

describe('descrizioni delle mosse fuori dalla scacchiera (`ui/notazione`)', () => {
  afterEach(async () => { await caricaLingua('it'); });
  it('seguono la lingua; in italiano sono quelle di prima', async () => {
    expect(descriviSan('Nf3')).toBe('Cavallo in f3');
    expect(descriviSan('exd5+')).toBe('Pedone e prende in d5, scacco');
    expect(descriviSan('Rad1')).toBe('Torre da a in d1');
    expect(descriviSan('O-O-O#')).toBe('Arrocco lungo, scacco matto');
    await caricaLingua('en');
    expect(descriviSan('Nf3')).toBe('Knight to f3');
    expect(descriviSan('Rad1')).toBe('Rook from a to d1');
    expect(descriviSan('O-O')).toBe('Castles kingside');
  });
});
