// data:schede (V1-023, SPEC 3.8 e 4.2): schede dei fatti per il coach-writer, una per proposta. Solo dati già pubblicati: valutazioni e
// linee del motore, frequenze della fascia, fatti verificati e testo automatico. Nessuna frase nuova. Funzioni pure (stessi dati, stessi byte).
import { applicaUci, uciToSan } from '../../src/core/chess';
import { PLANS } from '../../src/core/params';
import type { Evaluation, Explanation, Opening, PlanRecord, RepertoireFile, PositionRecord, Proposal, RepertoireTree, SourceRef, TreeNode } from '../../src/core/model';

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

/**
 * La linea principale di un albero (BACKLOG, criteri di V1-046): si segue sempre la mossa dell'avversario con `reach` più alto,
 * fino alla foglia. `mosse` («posizione|uci») sono quelle da spiegare: la linea più gli errori utili lungo di essa. `nodi` sono
 * le posizioni della linea e, per contesto, quelle subito dopo un errore.
 */
export function lineaPrincipale(t: RepertoireTree): { nodi: Set<number>; mosse: Set<string> } {
  const nodi = new Set<number>();
  const mosse = new Set<string>();
  const figli = (i: number): [TreeNode, number][] => t.nodes.map((n, j) => [n, j] as [TreeNode, number]).filter(([n]) => n.parent === i);
  for (let i: number | undefined = 0; i !== undefined;) {
    const n: TreeNode = t.nodes[i]!;
    nodi.add(i);
    const sotto = figli(i).sort(([a, x], [b, y]) => b.reach - a.reach || x - y);
    if (n.my) mosse.add(`${n.key}|${n.my.uci}`);
    const seguito: [TreeNode, number] | undefined = sotto[0];
    if (n.opp && seguito) mosse.add(`${n.key}|${seguito[0].via}`);
    for (const o of n.opp ?? []) {
      if (o.cls !== 'errore-utile') continue;
      mosse.add(`${n.key}|${o.uci}`);
      for (const [m, j] of sotto) if (m.via === o.uci) nodi.add(j);
    }
    i = seguito?.[1];
  }
  return { nodi, mosse };
}

export interface DatiScheda {
  /** Assente per le famiglie non proposte (V1-049). */
  proposta?: Proposal;
  ridotta?: boolean;
  albero: RepertoireTree;
  posizioni: ReadonlyMap<string, PositionRecord>;
  piano?: PlanRecord;
  fonti: ReadonlyMap<string, SourceRef>;
}

export const nomeFileScheda = (p: { id: string }): string => `${p.id.replace(/[^a-z0-9-]+/g, '-')}.md`;

export function scheda(d: DatiScheda): string {
  const { albero: t, proposta: p } = d;
  const m = t.metrics;
  const usate = new Set<string>(['chess-openings']); // il nome dell'albero viene da lì
  const giudizi = { pros: p?.pros ?? [], cons: p?.cons ?? [] };
  for (const x of [...giudizi.pros, ...giudizi.cons]) for (const s of x.src) usate.add(s);
  const corpo: string[] = [];
  const ridotta = d.ridotta === true;
  const lineaP = ridotta ? lineaPrincipale(t) : undefined;
  for (const [i, n] of t.nodes.entries()) {
    if (lineaP && !lineaP.nodi.has(i)) continue;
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
    // Versione ridotta: nelle posizioni raggiunte solo con un errore dell'avversario c'è la risposta, senza altro.
    if (n.my) {
      corpo.push(`- La tua mossa: **${uciToSan(fenDi(n.key), n.my.uci)}** (regola: ${n.my.rule})${lineaP ? (lineaP.mosse.has(`${n.key}|${n.my.uci}`) ? ' — DA SPIEGARE' : ' (contesto)') : ''}`,
        ...righeSpiegazione(rec?.explanations?.[n.my.uci]));
    }
    for (const o of n.opp ?? []) {
      if (lineaP && !lineaP.mosse.has(`${n.key}|${o.uci}`)) continue;
      corpo.push(`- Avversario: **${uciToSan(fenDi(n.key), o.uci)}** (${(o.freq * 100).toFixed(1)}%, ${o.games} partite, ${o.cls}${o.why ? `: ${o.why.join(', ')}` : ''})${lineaP ? ' — DA SPIEGARE' : ''}`,
        ...righeSpiegazione(rec?.explanations?.[o.uci]));
    }
    if (n.leaf) corpo.push(`- Fine della linea: ${n.leaf}`);
  }
  const testa = [
    `# Scheda dei fatti${ridotta ? ' (ridotta: linea principale ed errori utili)' : ''}: ${t.key} (${t.color === 'w' ? 'Bianco' : 'Nero'}, livello ${t.level})`, '',
    'Generata da `npm run data:schede`: non si modifica a mano. Il testo per il coach usa solo i fatti di questa scheda.', '',
    p ? `- Proposta: \`${p.id}\` (${p.category}), albero \`${t.id}\`` : `- Famiglia non proposta, albero \`${t.id}\``,
    ...(lineaP ? [`- Mosse da spiegare (segnate DA SPIEGARE): ${lineaP.mosse.size}`] : []),
    `- Metriche: solidità ${m.solidityCp} cp, popolarità ${(m.popularity * 100).toFixed(1)}%, posizioni da imparare ${m.theoryLoad}, copertura alla mossa 5 ${(m.coverage5 * 100).toFixed(1)}%, S ${m.S.toFixed(2)}, T ${m.T.toFixed(2)}`,
    ...giudizi.pros.flatMap((x) => [`- Pro: ${x.base}`, fatti(x)]), ...giudizi.cons.flatMap((x) => [`- Contro: ${x.base}`, fatti(x)]),
  ];
  if (d.piano) {
    for (const s of [d.piano.evalKey.src, d.piano.evalEnd.src, ...d.piano.src]) usate.add(s);
    testa.push('', '## Obiettivo e piani', '', `- Linea più giocata dai Maestri: ${linea(fenDi(d.piano.key), d.piano.mainLine)}`,
      `- Spinte di pedone (i pesi sono limiti inferiori, non percentuali esatte): ${d.piano.pawnPushes.slice(0, 6).map((x) => `${x.uci} ${(x.weight * 100).toFixed(0)}%`).join(', ') || 'nessuna'}`,
      d.piano.castling === null ? '- Arrocco: dato non disponibile'
        : `- Arrocco corto o lungo a ${PLANS.maxPlies} semimosse dalla chiave, sui rami con reach >= ${PLANS.pawnPushMinReach * 100}% che ci arrivano (reach totale ${d.piano.castlingReach}): Bianco ${(d.piano.castling.w * 100).toFixed(0)}%, Nero ${(d.piano.castling.b * 100).toFixed(0)}%`,
      `- Case dei pezzi leggeri (i pesi sono limiti inferiori, non percentuali esatte): ${d.piano.pieceSquares.slice(0, 6).map((x) => `${x.color === 'w' ? 'Bianco' : 'Nero'} ${x.piece}${x.square} ${(x.weight * 100).toFixed(0)}%`).join(', ') || 'nessuna'}`,
      `- Struttura alla fine della linea: ${JSON.stringify(d.piano.structure)}`, ...righeSpiegazione(d.piano.explanation));
  } else testa.push('', '## Obiettivo e piani', '', 'Scheda non ancora disponibile per questa apertura.');
  const fonti = [...usate].sort().map((id) => {
    const f = d.fonti.get(id);
    return f ? `- \`${id}\`: ${f.url}, scaricata il ${f.retrievedAt}, versione ${f.version}` : `- \`${id}\``;
  });
  return `${[...testa, '', '## Fonti', '', ...fonti, ...corpo].join('\n')}\n`;
}

export interface Famiglia { chiave: string; colore: 'w' | 'b'; pop: number; alberi: RepertoireTree[] }

/**
 * Le famiglie più giocate ai livelli dati tra quelle che hanno un albero e non sono proposte (stesso nome e colore) a nessuno di
 * quei livelli. Popolarità: somma di `Opening.pop` dell'apertura con quel nome (V1-049). DA RIVEDERE in DECISIONS.
 */
export function famiglieDaSpiegare(file: readonly RepertoireFile[], aperture: readonly Opening[], livelli: readonly number[], quante: number): Famiglia[] {
  const scelti = file.filter((f) => livelli.includes(f.level));
  const id = (t: RepertoireTree): string => `${t.color}|${t.key}`;
  const proposte = new Set(scelti.flatMap((f) => f.proposals.map((p) => id(f.trees.find((t) => t.id === p.treeId)!))));
  const per = new Map<string, RepertoireTree[]>();
  for (const f of scelti) for (const t of f.trees) if (t.key !== undefined && !proposte.has(id(t))) per.set(id(t), [...(per.get(id(t)) ?? []), t]);
  return [...per].map(([k, alberi]) => {
    const chiave = alberi[0]!.key!;
    const pop = Math.max(0, ...aperture.filter((a) => a.name === chiave).map((a) => livelli.reduce((n, l) => n + (a.pop?.[l - 1] ?? 0), 0)));
    return { id: k, chiave, colore: alberi[0]!.color, pop, alberi: [...alberi].sort((a, b) => a.level - b.level) };
  }).sort((a, b) => b.pop - a.pop || (a.id < b.id ? -1 : 1)).slice(0, quante).map(({ id: _id, ...f }) => f);
}
