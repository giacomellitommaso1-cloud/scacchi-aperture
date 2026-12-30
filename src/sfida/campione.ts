// Alberi FINTI (inventati per le prove, non contenuti) e campioni salvati della sfida: la stessa prova gira in Node
// (`gara.test.ts`) e in Chromium vero (`tests/e2e/sequenza.spec.ts`). Non lo importa l'app.
import type { AlberoUnito, Level } from '../core/model/types';
import { alberoFinto } from '../core/srs/alberi-finti';

/** Albero unico finto: il giro di un nodo è quello della prima linea che ci passa. */
export function unico(nome: string, linee: readonly (readonly [Level, string])[], color: 'w' | 'b' = 'w'): AlberoUnito {
  const t = alberoFinto(nome, linee.map((l) => l[1]), color);
  const giro = t.nodes.map(() => 5 as Level);
  for (const [g, testo] of linee) {
    let cur = 0;
    giro[0] = Math.min(giro[0]!, g) as Level;
    for (const uci of testo.split(' ')) {
      cur = t.nodes.findIndex((n) => n.parent === cur && n.via === uci);
      giro[cur] = Math.min(giro[cur]!, g) as Level;
    }
  }
  return {
    id: nome, color, bands: [1], params: {}, metrics: { solidityCp: 0, popularity: 1, positions: [] },
    nodes: t.nodes.map((n, i) => ({ ...n, giro: giro[i]!, fasce: [giro[i]!] })),
  } as unknown as AlberoUnito;
}

export const ITALIANA = unico('aa', [
  [1, 'e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d3 f8c5 c2c3 d7d6 b1d2'],
  [1, 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4'],
  [2, 'e2e4 e7e5 g1f3 d7d6 d2d4 e5d4 f3d4 g8f6 b1c3'],
  [3, 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4'],
]);
/** Stessa posizione dopo 2...Cc6 con un'altra mossa. */
export const SCOZZESE = unico('bb', [[1, 'e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f3d4']]);

export const sigla = (c: { linea: number; giro: number; alberoId: string; mosse: string[]; uci: string }) =>
  `${c.linea} ${c.alberoId} g${c.giro} ${c.mosse.join(' ')} > ${c.uci}`;

/** I primi tre numeri di `casuale32(1)`. */
export const CAMPIONE_CASO = [2693262067, 11749833, 2265367787];
/** `sequenza([ITALIANA, SCOZZESE], 'campione')`. */
export const CAMPIONE_SEQUENZA = [
  '1 bb g1 e2e4 e7e5 g1f3 b8c6 > d2d4',
  '1 bb g1 e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 > f3d4',
  '2 aa g1 e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 > c2c3',
  '2 aa g1 e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 > d2d4',
  '3 aa g1 e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 > d2d3',
  '3 aa g1 e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d3 f8c5 > c2c3',
  '3 aa g1 e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d3 f8c5 c2c3 d7d6 > b1d2',
  '4 aa g2 e2e4 e7e5 g1f3 d7d6 > d2d4',
  '4 aa g2 e2e4 e7e5 g1f3 d7d6 d2d4 e5d4 > f3d4',
  '4 aa g2 e2e4 e7e5 g1f3 d7d6 d2d4 e5d4 f3d4 g8f6 > b1c3',
  '5 aa g3 e2e4 c7c5 g1f3 d7d6 > d2d4',
  '5 aa g3 e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 > f3d4',
];
