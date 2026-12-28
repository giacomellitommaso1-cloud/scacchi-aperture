// Alberi FINTI di una fascia per le prove (mosse legali inventate, non contenuti).
import { applicaUci, positionKey } from '../chess';
import type { Color, Level, RepertoireTree, TreeNode } from '../model/types';
import { INITIAL_FEN } from './tree';

/** `linee`: mosse UCI dalla prima del Bianco e `reach` di ogni nodo nuovo della linea. */
export function fascia(level: Level, linee: [string, number][], nome = 'finta', color: Color = 'w'): RepertoireTree {
  const chiave = (m: string[]) => positionKey(m.reduce((f, u) => applicaUci(f, u), INITIAL_FEN));
  const nodes: TreeNode[] = [{ key: chiave([]), ply: 0, reach: 1 }];
  for (const [testo, reach] of linee) {
    const mosse = testo.split(' ');
    let cur = 0;
    mosse.forEach((uci, i) => {
      const n = nodes[cur]!;
      if (i % 2 === (color === 'w' ? 0 : 1)) n.my = { uci, rule: 'migliore' };
      else if (!n.opp?.some((o) => o.uci === uci)) n.opp = [...(n.opp ?? []), { uci, freq: reach, games: level * 100, cls: 'solida' }];
      let figlio = nodes.findIndex((x) => x.parent === cur && x.via === uci);
      if (figlio < 0) figlio = nodes.push({ key: chiave(mosse.slice(0, i + 1)), ply: i + 1, reach, parent: cur, via: uci }) - 1;
      cur = figlio;
    });
  }
  for (const [i, n] of nodes.entries()) if (!nodes.some((x) => x.parent === i)) n.leaf = 'copertura';
  return {
    id: `${color}${level}-${nome}`, color, level, key: nome, params: { maxMoves: level }, nodes,
    metrics: { solidityCp: 0, popularity: 1, theoryLoad: 0, coverage5: 0, S: 1, T: 0 },
  };
}
