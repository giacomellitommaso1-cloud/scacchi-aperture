// Solo per i test: alberi FINTI (mosse legali inventate per la prova, non contenuti).
import { applicaUci, positionKey } from '../chess';
import type { RepertoireTree, TreeNode } from '../model/types';
import { INITIAL_FEN } from '../repertoire';

export const fenFinta = (m: readonly string[]): string => m.reduce((f, u) => applicaUci(f, u), INITIAL_FEN);
export const idFinto = (color: 'w' | 'b', ...m: string[]): string => `${color}:${positionKey(fenFinta(m))}`;

/** Un albero da un elenco di linee (mosse UCI separate da spazi, dalla prima del Bianco). */
export function alberoFinto(nome: string, linee: readonly string[], color: 'w' | 'b' = 'w'): RepertoireTree {
  const radice = positionKey(INITIAL_FEN);
  const nodes: TreeNode[] = [{ key: radice, ply: 0, reach: 1 }];
  for (const testo of linee) {
    const mosse = testo.split(' ');
    let cur = 0;
    mosse.forEach((uci, i) => {
      if (i % 2 === (color === 'w' ? 0 : 1)) nodes[cur]!.my = { uci, rule: 'migliore' };
      let figlio = nodes.findIndex((n) => n.parent === cur && n.via === uci);
      if (figlio < 0) figlio = nodes.push({ key: positionKey(fenFinta(mosse.slice(0, i + 1))), ply: i + 1, reach: 1, parent: cur, via: uci }) - 1;
      cur = figlio;
    });
  }
  return { id: nome, color, level: 2, key: nome, params: {}, nodes, metrics: { solidityCp: 0, popularity: 1, theoryLoad: 4, coverage5: 0, S: 1, T: 0 } };
}
