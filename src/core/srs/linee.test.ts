// Linee e ordine per giro sull'albero unico (SPEC_UNICA 1.5). Alberi FINTI (mosse legali inventate, non contenuti).
import { describe, expect, it } from 'vitest';
import { fascia } from '../repertoire/unisci.fixture';
import { unisciAlberi } from '../repertoire/unisci';
import { componiTappe, lineeDi, prossimaDomandaProva, scegliLinea } from './linee';
import type { AlberoLinee, Linea } from './linee';

/** «id albero: mosse». */
const nome = (l: Linea<AlberoLinee>) => l.id;
const corta: [string, number] = ['e2e4 e7e5 g1f3', 0.9];
const lunga: [string, number] = ['e2e4 e7e5 g1f3 b8c6 f1c4', 0.5];
const altra: [string, number] = ['e2e4 c7c5 b1c3', 0.95];
const u = unisciAlberi([fascia(1, [corta]), fascia(3, [lunga, altra])]);
const [CORTA, LUNGA, ALTRA] = ['w-finta:e2e4 e7e5 g1f3', 'w-finta:e2e4 e7e5 g1f3 b8c6 f1c4', 'w-finta:e2e4 c7c5 b1c3'];
const linee = lineeDi([u]);
const carte = (id: string) => linee.find((l) => l.id === id)!.posizioni.map((p) => p.cardId);

describe('linee dell’albero unico', () => {
  it('una linea per ogni fine, anche se è l’inizio di un’altra, con giro e reach della fascia in cui finisce', () => {
    expect(linee.map((l) => [l.id, l.giro, l.reach, l.posizioni.length])).toEqual(expect.arrayContaining([
      [CORTA, 1, 0.9, 2], [LUNGA, 3, 0.5, 3], [ALTRA, 3, 0.95, 2],
    ]));
    expect(linee).toHaveLength(3);
  });

  it('nell’albero di una sola fascia l’inizio di un’altra non è una linea', () => {
    expect(lineeDi([fascia(3, [corta, lunga])]).map(nome)).toEqual(['w3-finta:e2e4 e7e5 g1f3 b8c6 f1c4']);
  });

  it('due linee con le stesse posizioni restano una, con il giro più basso anche se ha reach minore', () => {
    // Finisce dopo una risposta, senza altre mosse mie: stesse posizioni di `corta`.
    const v = unisciAlberi([fascia(1, [['e2e4 e7e5 g1f3', 0.2]]), fascia(4, [['e2e4 e7e5 g1f3 b8c6', 0.8]])]);
    const l = lineeDi([v]);
    expect(l.map((x) => [x.giro, x.reach])).toEqual([[1, 0.2]]);
  });

  it('il giro viene prima di reach; nel giro vale reach', () => {
    expect(componiTappe(linee, new Set()).map((t) => nome(t.linea))).toEqual([CORTA, ALTRA, LUNGA]);
  });

  it('a parità di reach decide l’id', () => {
    const v = unisciAlberi([fascia(1, [['e2e4 e7e5 g1f3', 0.5], ['e2e4 c7c5 g1f3', 0.5]])]);
    expect(scegliLinea(lineeDi([v]), new Set())!.id).toBe('w-finta:e2e4 c7c5 g1f3');
    expect(scegliLinea([...lineeDi([v])].reverse(), new Set())!.id).toBe('w-finta:e2e4 c7c5 g1f3');
  });

  it('tra alberi: prima il giro più basso, anche contro un albero meno studiato', () => {
    const v = unisciAlberi([fascia(2, [['d2d4 d7d5 c2c4', 1]], 'altro')]);
    const due = lineeDi([v, u]);
    expect(scegliLinea(due, new Set())!.albero.id).toBe('w-finta');
    expect(componiTappe(due, new Set()).map((t) => t.linea.giro)).toEqual([1, 2, 3, 3]);
  });

  it('a pari giro: l’albero con meno posizioni studiate in quel giro, in proporzione', () => {
    // A ha due posizioni nel giro 1, B quattro: con una studiata ciascuno sono 1/2 e 1/4.
    const a = unisciAlberi([fascia(1, [['e2e4 e7e5 g1f3', 0.9]], 'a')]);
    const b = unisciAlberi([fascia(1, [['d2d4 d7d5 c2c4', 0.3], ['d2d4 g8f6 c2c4 e7e6 b1c3', 0.2]], 'b')]);
    const due = lineeDi([a, b]);
    const prima = (l: (typeof due)[number]) => l.posizioni[0]!.cardId;
    const studiate = new Set([prima(due.find((l) => l.albero === a)!), prima(due.find((l) => l.albero === b)!)]);
    // La posizione iniziale è condivisa tra gli alberi: una sola scheda, studiata.
    expect(studiate.size).toBe(1);
    expect(scegliLinea(due, studiate)!.albero.id).toBe('w-b');
  });

  it('una linea iniziata si finisce prima di tornare all’ordine dei giri', () => {
    // La posizione propria di LUNGA (la terza) è studiata, la seconda no.
    const studiate = new Set([carte(LUNGA)[2]!]);
    expect(scegliLinea(linee, studiate)!.id).toBe(LUNGA);
  });

  it('le posizioni di una linea corta non rendono «iniziata» quella che la continua', () => {
    expect(scegliLinea(linee, new Set(carte(CORTA)))!.id).toBe(ALTRA);
  });

  it('una linea corta a metà, con posizioni sue salvo le continuazioni, è iniziata', () => {
    const v = unisciAlberi([fascia(1, [['d2d4 d7d5 c2c4', 1]], 'altro')]);
    const due = lineeDi([v, u]);
    const seconda = due.find((l) => l.id === CORTA)!.posizioni[1]!.cardId;
    expect(scegliLinea(due, new Set([seconda]))!.id).toBe(CORTA);
  });

  it('una linea lunga lasciata a metà non passa il posto al suo inizio di un giro più alto', () => {
    // Nella fascia 1 la linea è lunga; nella 3 si ferma prima: l'inizio ha giro 3, l'intera giro 1.
    const v = unisciAlberi([
      fascia(1, [['e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d3 f8c5 b1c3', 0.1], ['e2e4 e7e5 g1f3 d7d6 d2d4', 0.5]]),
      fascia(3, [['e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d3', 0.6]]),
    ]);
    const tre = lineeDi([v]);
    const intera = tre.find((l) => l.posizioni.length === 5)!;
    expect([intera.giro, tre.find((l) => l.posizioni.length === 4)!.giro]).toEqual([1, 3]);
    expect(scegliLinea(tre, new Set(intera.posizioni.slice(0, 3).map((p) => p.cardId)))!.id).toBe(intera.id);
  });

  it('la prova iniziale segue lo stesso ordine: tutti i giri 1 prima del giro 2, alternando gli alberi', () => {
    const a = unisciAlberi([fascia(2, [['d2d4 d7d5 c2c4', 1]], 'gambetto')]);
    const due = lineeDi([a, u]);
    const esiti = new Map<string, boolean>();
    const chieste: string[] = [];
    for (let d = prossimaDomandaProva(due, esiti, 20); d; d = prossimaDomandaProva(due, esiti, 20)) {
      chieste.push(`${d.linea.albero.id}/${d.linea.giro}`);
      esiti.set(d.posizione.cardId, true);
    }
    // La posizione iniziale è comune: di `gambetto` resta da chiedere solo la seconda.
    expect(chieste).toEqual(['w-finta/1', 'w-finta/1', 'w-gambetto/2', 'w-finta/3', 'w-finta/3']);
  });
});
