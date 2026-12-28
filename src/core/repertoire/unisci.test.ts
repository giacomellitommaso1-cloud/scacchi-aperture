// Unione delle fasce (SPEC_UNICA 1.4). Prima con alberi FINTI (mosse legali inventate per la prova, non contenuti), poi sui file veri.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../chess';
import type { Level, RepertoireTree } from '../model/types';
import { lineeDi } from '../srs/linee';
import { INITIAL_FEN } from './tree';
import { idSenzaFascia, unisciAlberi } from './unisci';
import { fascia } from './unisci.fixture';

const key = (...m: string[]) => positionKey(m.reduce((f, u) => applicaUci(f, u), INITIAL_FEN));

describe('unisciAlberi: regole', () => {
  // Fascia 2: e4 e5 Cf3. Fascia 4: la stessa linea più lunga e una risposta in più (c5).
  const due = fascia(2, [['e2e4 e7e5 g1f3', 0.9]]);
  const quattro = fascia(4, [['e2e4 e7e5 g1f3 b8c6 f1c4', 0.5], ['e2e4 c7c5 g1f3', 0.4]]);
  const u = unisciAlberi([quattro, due]);
  const nodo = (testo: string) => u.nodes.find((n) => n.key === key(...(testo ? testo.split(' ') : [])))!;

  it('un nodo entra se è in almeno un albero; fasce, giro e reach del giro', () => {
    expect(u.id).toBe('w-finta');
    expect(u.bands).toEqual([2, 4]);
    expect(u.nodes).toHaveLength(8);
    expect(nodo('e2e4 e7e5')).toMatchObject({ giro: 2, fasce: [2, 4], reach: 0.9 });
    expect(nodo('e2e4 c7c5')).toMatchObject({ giro: 4, fasce: [4], reach: 0.4 });
  });

  it('il padre precede il figlio; a pari semimossa prima il giro più basso, poi reach decrescente', () => {
    u.nodes.forEach((n, i) => { if (i > 0) expect(n.parent!).toBeLessThan(i); });
    expect(u.nodes.map((n) => n.via)).toEqual([undefined, 'e2e4', 'e7e5', 'c7c5', 'g1f3', 'g1f3', 'b8c6', 'f1c4']);
    const stessoGiro = unisciAlberi([fascia(1, [['e2e4 e7e6 d2d4', 0.2], ['e2e4 c7c5 g1f3', 0.7]])]);
    expect(stessoGiro.nodes.slice(2, 4).map((n) => n.via)).toEqual(['c7c5', 'e7e6']);
  });

  it('fine: le fasce in cui il nodo è una foglia, con il reach della prima; leaf della più alta', () => {
    expect(nodo('e2e4 e7e5 g1f3')).toMatchObject({ fine: [2], reachFine: 0.9, leaf: 'copertura' });
    expect(nodo('e2e4 e7e5 g1f3 b8c6 f1c4')).toMatchObject({ fine: [4], reachFine: 0.5 });
    expect(nodo('e2e4 e7e5').fine).toBeUndefined();
    expect(nodo('e2e4 e7e5').reachFine).toBeUndefined();
    // Foglia in due fasce: reach dalla più bassa, motivo dalla più alta.
    const a = fascia(3, [['e2e4 e7e5 g1f3', 0.6]]);
    const b = fascia(5, [['e2e4 e7e5 g1f3', 0.3]]);
    b.nodes[3]!.leaf = 'profondita';
    expect(unisciAlberi([a, b]).nodes[3]).toMatchObject({ fine: [3, 5], reachFine: 0.6, leaf: 'profondita' });
    // Il giro del nodo non è la fascia in cui finisce: interno alla 1, foglia alla 3.
    const lungo = fascia(1, [['e2e4 e7e5 g1f3 b8c6 f1c4', 0.8]]);
    expect(unisciAlberi([lungo, a]).nodes[3]).toMatchObject({ giro: 1, reach: 0.8, fine: [3], reachFine: 0.6 });
  });

  it('risposte dell’avversario: unione, ognuna con i numeri della fascia più bassa che la include', () => {
    expect(nodo('e2e4').opp).toEqual([
      { uci: 'e7e5', freq: 0.9, games: 200, cls: 'solida', da: 2 },
      { uci: 'c7c5', freq: 0.4, games: 400, cls: 'solida', da: 4 },
    ]);
  });

  it('escluse: dalla fascia più bassa, senza quelle incluse altrove e senza «campione-piccolo»', () => {
    const a = fascia(1, [['e2e4 e7e5 g1f3', 0.9]]);
    const b = fascia(3, [['e2e4 c7c5 g1f3', 0.4]]);
    a.nodes[1]!.excluded = [
      { uci: 'c7c5', freq: 0.05, reason: 'rara' }, { uci: 'e7e6', freq: 0.03, reason: 'campione-piccolo' }, { uci: 'd7d5', freq: 0.02, reason: 'rara' },
    ];
    b.nodes[1]!.excluded = [{ uci: 'e7e6', freq: 0.01, reason: 'non-utile' }, { uci: 'd7d5', freq: 0.3, reason: 'non-utile' }];
    expect(unisciAlberi([b, a]).nodes[1]!.excluded).toEqual([
      { uci: 'd7d5', freq: 0.02, reason: 'rara', da: 1 }, { uci: 'e7e6', freq: 0.01, reason: 'non-utile', da: 3 },
    ]);
  });

  it('metriche: mie posizioni distinte fino a ogni giro; parametri per fascia', () => {
    expect(u.metrics.positions).toEqual([0, 2, 2, 4, 4]);
    // Due ordini di mosse che arrivano alla stessa posizione: una scheda sola.
    const t = unisciAlberi([fascia(1, [['g1f3 g8f6 b1c3 b8c6 e2e4', 0.5], ['b1c3 b8c6 g1f3', 0.5]])]);
    expect(t.metrics.positions[0]).toBe(new Set(t.nodes.filter((n) => n.my).map((n) => n.key)).size);
    expect(Object.keys(u.params)).toEqual(['2', '4']);
  });

  it('non modifica gli alberi di partenza', () => {
    const copia = structuredClone([quattro, due]);
    unisciAlberi([quattro, due]);
    expect([quattro, due]).toEqual(copia);
  });

  it('due mosse mie diverse nella stessa posizione: errore, non si sceglie in silenzio', () => {
    expect(() => unisciAlberi([due, fascia(4, [['e2e4 e7e5 f1c4', 0.5]])])).toThrow(/conflitto.*g1f3.*f1c4/);
  });

  it('il conflitto si vede anche per trasposizione (stessa posizione, percorsi diversi)', () => {
    const a = fascia(1, [['g1f3 g8f6 b1c3 b8c6 e2e4', 0.5]]);
    const b = fascia(2, [['b1c3 b8c6 g1f3 g8f6 d2d4', 0.5]]);
    expect(() => unisciAlberi([a, b])).toThrow(/conflitto/);
  });

  it('rifiuta aperture diverse, fasce ripetute ed elenco vuoto', () => {
    expect(() => unisciAlberi([due, { ...fascia(4, [['d2d4', 1]]), id: 'w4-altra' }])).toThrow(/stessa apertura/);
    expect(() => unisciAlberi([due, { ...fascia(4, [['e2e4', 1]]), color: 'b' }])).toThrow(/stessa apertura/);
    expect(() => unisciAlberi([due, { ...fascia(4, [['e2e4', 1]]), firstMove: 'e2e4' }])).toThrow(/stessa apertura/);
    expect(() => unisciAlberi([due, due])).toThrow(/ripetuta/);
    expect(() => unisciAlberi([])).toThrow();
    expect(idSenzaFascia('b5-sicilian-defense-e2e4')).toBe('b-sicilian-defense-e2e4');
  });
});

// ---- File veri ---------------------------------------------------------------------------------
const perApertura = new Map<string, RepertoireTree[]>();
for (const l of [1, 2, 3, 4, 5] as Level[]) {
  const file = JSON.parse(gunzipSync(readFileSync(resolve(__dirname, `../../../public/data/rep/${l}.json.gz`))).toString()) as { trees: RepertoireTree[] };
  for (const t of file.trees) perApertura.set(idSenzaFascia(t.id), [...(perApertura.get(idSenzaFascia(t.id)) ?? []), t]);
}
const uniti = new Map([...perApertura].map(([id, alberi]) => [id, unisciAlberi(alberi)]));

describe('unisciAlberi sui dati pubblicati', () => {
  it('tutte le aperture si uniscono senza conflitti e non perdono nessuna mia posizione', () => {
    expect(uniti.size).toBeGreaterThanOrEqual(21);
    for (const [id, alberi] of perApertura) {
      const u = uniti.get(id)!;
      const mie = new Map(u.nodes.filter((n) => n.my).map((n) => [n.key, n.my!.uci]));
      for (const a of alberi) for (const n of a.nodes) if (n.my) expect(mie.get(n.key), `${a.id} ${n.key}`).toBe(n.my.uci);
    }
  });

  // Tabella di SPEC_UNICA 1.1, aperture pubblicate in tutte le fasce (le altre cambiano con il completamento U4).
  it.each([
    ['w-italian-game', [13, 28, 72, 166, 341], 133],
    ['w-scotch-game', [13, 26, 75, 169, 352], 129],
    ['b-king-s-pawn-game-e2e4', [17, 23, 51, 113, 196], 69],
    ['b-sicilian-defense-e2e4', [14, 23, 42, 93, 171], 67],
    ['b-french-defense-e2e4', [9, 20, 30, 78, 145], 62],
    ['b-caro-kann-defense-e2e4', [15, 30, 43, 87, 183], 84],
    ['b-queen-s-pawn-game-d2d4', [4, 12, 22, 47, 103], 35],
    ['b-indian-defense-d2d4', [4, 11, 22, 41, 97], 38],
  ] as const)('%s: mie posizioni per giro e linee intere', (id, posizioni, linee) => {
    const u = uniti.get(id)!;
    expect(u, `manca ${id}: ${[...uniti.keys()].join(' ')}`).toBeDefined();
    expect(u.metrics.positions).toEqual(posizioni);
    // «Linee intere»: quelle che non sono l'inizio di un'altra. Le corte (con una `fine`) sono in più.
    const tutte = lineeDi([u]);
    const chiavi = tutte.map((l) => l.posizioni.map((p) => p.cardId).join('|'));
    expect(chiavi.filter((k) => !chiavi.some((o) => o.startsWith(`${k}|`)))).toHaveLength(linee);
    expect(tutte.length).toBeGreaterThan(linee);
  });

  it('il giro non cala mai lungo una linea e ogni `da` è la fascia più bassa che ha la risposta', () => {
    for (const [id, alberi] of perApertura) {
      const u = uniti.get(id)!;
      for (const n of u.nodes) {
        if (n.parent !== undefined) expect(n.giro).toBeGreaterThanOrEqual(u.nodes[n.parent]!.giro);
        for (const m of n.opp ?? []) {
          const prima = [...alberi].sort((a, b) => a.level - b.level)
            .find((a) => a.nodes.some((x) => x.key === n.key && x.opp?.some((o) => o.uci === m.uci)))!;
          // Per trasposizione un'altra fascia può avere la stessa risposta su un altro percorso: `da` non è mai più bassa.
          expect(m.da).toBeGreaterThanOrEqual(prima.level);
        }
      }
    }
  });
});
