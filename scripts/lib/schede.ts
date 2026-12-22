// data:schede (V1-023, SPEC 3.8 e 4.2): schede dei fatti per il coach-writer, una per proposta. Solo dati già pubblicati: valutazioni e
// linee del motore, frequenze della fascia, fatti verificati e testo automatico. Nessuna frase nuova. Funzioni pure (stessi dati, stessi byte).
import { applicaUci, uciToSan } from '../../src/core/chess';
import type { Evaluation, Explanation, PlanRecord, PositionRecord, Proposal, RepertoireTree, SourceRef, TreeNode } from '../../src/core/model';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const fenDi = (key: string): string => `${key} 0 1`;

/** Mosse UCI in SAN con i numeri di mossa, a partire da `fen` (semimossa `ply` dalla posizione iniziale). */
export function linea(fen: string, uci: readonly string[], ply?: number): string {
  let f = fen;
  return uci.map((u, i) => {
    const san = uciToSan(f, u);
    f = applicaUci(f, u);
    if (ply === undefined) return san;
    const n = Math.floor((ply + i) / 2) + 1;
    return (ply + i) % 2 === 0 ? `${n}. ${san}` : i === 0 ? `${n}... ${san}` : san;
  }).join(' ');
}

const punteggio = (pv: { cp?: number; mate?: number }): string =>
  pv.mate !== undefined ? `matto ${pv.mate > 0 ? 'per il Bianco' : 'per il Nero'} in ${Math.abs(pv.mate)}` : `${pv.cp! > 0 ? '+' : ''}${(pv.cp! / 100).toFixed(2)}`;

const righeValutazione = (key: string, e: Evaluation | undefined): string[] => (e === undefined
  ? ['- Valutazione: analisi non disponibile']
  : [`- Valutazione (dal Bianco), profondità ${e.depth}, fonte \`${e.src}\`:`,
    ...e.pvs.map((pv) => `  - ${punteggio(pv)}: ${linea(fenDi(key), pv.moves)}`)]);

const fatti = (x: Explanation): string => `  - Fatti: ${x.facts.map((f, i) => `[${i + 1}] ${JSON.stringify(f)}`).join(' ')}`;

function righeSpiegazione(x: Explanation | undefined): string[] {
  if (x === undefined) return ['  - Testo automatico: analisi non disponibile'];
  return [`  - Base (${x.type}): ${x.base}`, `  - Approfondita: ${x.deep}`, fatti(x)];
}

function percorso(t: RepertoireTree, i: number): string[] {
  const out: string[] = [];
  for (let n: TreeNode = t.nodes[i]!; n.parent !== undefined; n = t.nodes[n.parent]!) out.unshift(n.via!);
  return out;
}

export interface DatiScheda {
  proposta: Proposal;
  albero: RepertoireTree;
  posizioni: ReadonlyMap<string, PositionRecord>;
  piano?: PlanRecord;
  fonti: ReadonlyMap<string, SourceRef>;
}

export const nomeFileScheda = (p: Pick<Proposal, 'id'>): string => `${p.id.replace(/[^a-z0-9-]+/g, '-')}.md`;

export function scheda(d: DatiScheda): string {
  const { albero: t, proposta: p } = d;
  const m = t.metrics;
  const usate = new Set<string>(['chess-openings']); // il nome dell'albero viene da lì
  for (const x of [...p.pros, ...p.cons]) for (const s of x.src) usate.add(s);
  const corpo: string[] = [];
  for (const [i, n] of t.nodes.entries()) {
    const rec = d.posizioni.get(n.key);
    if (rec?.eval) usate.add(rec.eval.src);
    const st = rec?.stats?.[t.level];
    if (st) usate.add(st.src);
    const mosse = percorso(t, i);
    corpo.push('', `## Posizione ${i}: ${mosse.length > 0 ? linea(INIZIALE, mosse, 0) : 'posizione iniziale'}`, '', `- FEN: \`${n.key}\``);
    corpo.push(...righeValutazione(n.key, rec?.eval));
    if (st) {
      const q = (x: number): string => `${((x / st.games) * 100).toFixed(1)}%`;
      corpo.push(`- Fascia: ${st.games} partite; vince il Bianco ${q(st.white)}, patta ${q(st.draws)}, vince il Nero ${q(st.black)}`);
      corpo.push(`- Mosse più giocate: ${st.moves.slice(0, 5).map((x) => `${uciToSan(fenDi(n.key), x.uci)} ${q(x.games)}`).join(', ')}`);
    }
    if (n.my) {
      corpo.push(`- La tua mossa: **${uciToSan(fenDi(n.key), n.my.uci)}** (regola: ${n.my.rule})`, ...righeSpiegazione(rec?.explanations?.[n.my.uci]));
    }
    for (const o of n.opp ?? []) {
      corpo.push(`- Avversario: **${uciToSan(fenDi(n.key), o.uci)}** (${(o.freq * 100).toFixed(1)}%, ${o.games} partite, ${o.cls}${o.why ? `: ${o.why.join(', ')}` : ''})`,
        ...righeSpiegazione(rec?.explanations?.[o.uci]));
    }
    if (n.leaf) corpo.push(`- Fine della linea: ${n.leaf}`);
  }
  const testa = [
    `# Scheda dei fatti: ${t.key} (${t.color === 'w' ? 'Bianco' : 'Nero'}, livello ${t.level})`, '',
    'Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.', '',
    `- Proposta: \`${p.id}\` (${p.category}), albero \`${t.id}\``,
    `- Metriche: solidità ${m.solidityCp} cp, popolarità ${(m.popularity * 100).toFixed(1)}%, posizioni da imparare ${m.theoryLoad}, copertura alla mossa 5 ${(m.coverage5 * 100).toFixed(1)}%, S ${m.S.toFixed(2)}, T ${m.T.toFixed(2)}`,
    ...p.pros.flatMap((x) => [`- Pro: ${x.base}`, fatti(x)]), ...p.cons.flatMap((x) => [`- Contro: ${x.base}`, fatti(x)]),
  ];
  if (d.piano) {
    for (const s of [d.piano.evalKey.src, d.piano.evalEnd.src, ...d.piano.src]) usate.add(s);
    testa.push('', '## Obiettivo e piani', '', `- Linea più giocata dai Maestri: ${linea(fenDi(d.piano.key), d.piano.mainLine)}`,
      `- Spinte di pedone: ${d.piano.pawnPushes.slice(0, 6).map((x) => `${x.uci} ${(x.weight * 100).toFixed(0)}%`).join(', ') || 'nessuna'}`,
      `- Arrocco corto o lungo entro 12 semimosse: Bianco ${(d.piano.castling.w * 100).toFixed(0)}%, Nero ${(d.piano.castling.b * 100).toFixed(0)}%`,
      `- Case dei pezzi leggeri: ${d.piano.pieceSquares.slice(0, 6).map((x) => `${x.piece}${x.square} ${(x.weight * 100).toFixed(0)}%`).join(', ') || 'nessuna'}`,
      `- Struttura alla fine della linea: ${JSON.stringify(d.piano.structure)}`, ...righeSpiegazione(d.piano.explanation));
  } else testa.push('', '## Obiettivo e piani', '', 'Scheda non ancora disponibile per questa apertura.');
  const fonti = [...usate].sort().map((id) => {
    const f = d.fonti.get(id);
    return f ? `- \`${id}\`: ${f.url}, scaricata il ${f.retrievedAt}, versione ${f.version}` : `- \`${id}\``;
  });
  return `${[...testa, '', '## Fonti', '', ...fonti, ...corpo].join('\n')}\n`;
}
