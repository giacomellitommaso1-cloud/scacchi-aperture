// Coordinate fresche dopo uno spostamento dell'impaginazione (V1-041): Chessground memorizza la posizione della scacchiera.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Config } from 'chessground/config';
import { montaScacchiera } from './scacchiera';
import { TESTI_FINTI } from './testi-finti';

// Gli eventi creati dai test non sono "trusted": qui si dice a Chessground di accettarli.
vi.mock('chessground', async (originale) => {
  const vero = await originale<typeof import('chessground')>();
  return { ...vero, Chessground: (el: HTMLElement, c: Config) => vero.Chessground(el, { ...c, trustAllEvents: true }) };
});

// Torre bianca in a1.
const FEN = '7k/8/8/8/8/8/8/R6K w - - 0 1';
let alto = 0;

beforeEach(() => {
  alto = 100;
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    () => ({ left: 0, top: alto, width: 400, height: 400, right: 400, bottom: alto + 400, x: 0, y: alto, toJSON: () => ({}) }) as DOMRect,
  );
});
afterEach(() => {
  vi.restoreAllMocks();
  document.body.replaceChildren();
});

/** Centro della casa, con il bianco in basso e la scacchiera dov'è adesso. */
const centro = (casa: string) => ({
  clientX: (casa.charCodeAt(0) - 97) * 50 + 25,
  clientY: alto + (8 - Number(casa[1])) * 50 + 25,
});

/** Chessground chiama i richiami con un piccolo ritardo. */
const richiami = () => new Promise((r) => setTimeout(r, 10));

function monta() {
  const contenitore = document.body.appendChild(document.createElement('div'));
  const onMossa = vi.fn(() => true);
  const controllo = montaScacchiera(contenitore, { fen: FEN, onMossa }, TESTI_FINTI);
  const board = contenitore.querySelector('cg-board')!;
  const gesto = (tipo: string, dove: Element | Document, casa: string) =>
    dove.dispatchEvent(new MouseEvent(tipo, { bubbles: true, cancelable: true, button: 0, ...centro(casa) }));
  const tocca = async (casa: string) => {
    gesto('mousedown', board, casa);
    gesto('mouseup', document, casa);
    await richiami();
  };
  const scelta = () => contenitore.querySelector('[aria-selected="true"]')?.getAttribute('data-casa');
  return { controllo, onMossa, board, gesto, tocca, scelta };
}

describe('coordinate dopo che la scacchiera si è spostata nella pagina', () => {
  it('tocco: la casa sotto il dito è quella giusta', async () => {
    const s = monta();
    await s.tocca('h1'); // fa memorizzare la posizione
    alto += 60; // qualcosa sopra si è allungato: nessun ridimensionamento, nessuno scorrimento
    await s.tocca('a1');
    expect(s.scelta()).toBe('a1');
    alto -= 90;
    await s.tocca('a7');
    expect(s.onMossa).toHaveBeenCalledWith(expect.objectContaining({ uci: 'a1a7' }));
    s.controllo.distruggi();
  });

  it('trascinamento, con uno spostamento anche a dito giù', async () => {
    const s = monta();
    await s.tocca('h1');
    alto += 60;
    s.gesto('mousedown', s.board, 'a1');
    alto += 70; // la pagina si sposta mentre il dito è appoggiato
    s.gesto('mousemove', document, 'a5');
    await new Promise((r) => requestAnimationFrame(() => r(null)));
    await new Promise((r) => requestAnimationFrame(() => r(null)));
    alto -= 40;
    s.gesto('mouseup', document, 'a7');
    await richiami();
    expect(s.onMossa).toHaveBeenCalledWith(expect.objectContaining({ uci: 'a1a7' }));
    s.controllo.distruggi();
  });
});
