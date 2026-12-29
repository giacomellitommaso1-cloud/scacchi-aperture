// V15: «Indovina la mossa» (SPEC_V2 6 e 9). Ricontrolla partite, criteri, domande e indice di `public/data/maestri`.
// Titolo GM e orologio non sono nei file pubblicati: con `--profondo` si confrontano con il PGN in `.cache/maestri`.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { applicaUci, arroccoUciStandard, caricaPosizione } from '../../../src/core/chess';
import { giudicaIndovina, ricercheContraddittorie } from '../../../src/core/maestri';
import type { AlberoUnito, Evaluation, GuessGame, GuessIndexEntry, GuessQuestion, Opening } from '../../../src/core/model';
import { GUESS, MIN_EVAL_DEPTH } from '../../../src/core/params';
import { usableEval } from '../../../src/core/repertoire/score';
import {
  aperturePerChiave, conteggiVuoti, famigliaDiChiave, fensDi, filtra, gruppoDi, mosseDelVincitore, mossaSolida, punteggioDi,
  semimosseDaChiedere, ultimaApertura, vantaggioChiaro,
} from '../maestri';
import { APERTURE_FILE, accorcia } from './tipi';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';

const CARTELLA = 'public/data/maestri/';
const INDICE = `${CARTELLA}index.json.gz`;
const MANIFEST = 'public/data/manifest.json';
const RE_PARTITE = /^public\/data\/maestri\/(g-[0-9]+)\.json\.gz$/;

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const elencoDi = (ctx: Contesto, rel: string, campo: string): Obj[] => {
  const l = ctx.leggiJson(rel);
  const a = l.ok && isObj(l.valore) ? l.valore[campo] : undefined;
  return Array.isArray(a) ? a.filter(isObj) : [];
};

/** Vero se ogni mossa della linea è legale e scritta in UCI standard. */
function lineaLegale(fen: string, moves: readonly string[]): boolean {
  let f = fen;
  try {
    for (const m of moves) {
      if (arroccoUciStandard(f, m) !== m) return false;
      f = applicaUci(f, m);
    }
  } catch {
    return false;
  }
  return true;
}

function controllaEval(e: Evaluation | undefined, fen: string, ammesse: readonly number[], nome: string, out: string[]): boolean {
  if (!usableEval(e, MIN_EVAL_DEPTH)) {
    out.push(`${nome}: valutazione assente o sotto profondità ${MIN_EVAL_DEPTH}`);
    return false;
  }
  const legali = caricaPosizione(fen).moves().length;
  // `multipv` salvato è quello davvero possibile: con poche mosse legali è il loro numero.
  if (!ammesse.some((a) => Math.min(a, legali) === e.multipv) || e.pvs.length !== e.multipv) out.push(`${nome}: numero di linee sbagliato (${e.pvs.length}, dichiarate ${e.multipv}, mosse legali ${legali})`);
  if (e.pvs.some((p) => p.moves.length === 0 || !lineaLegale(fen, p.moves))) {
    out.push(`${nome}: linea con una mossa illegale`);
    return false;
  }
  if (new Set(e.pvs.map((p) => p.moves[0])).size !== e.pvs.length) out.push(`${nome}: due linee con la stessa prima mossa`);
  const lato = fen.split(' ')[1] as 'w' | 'b';
  if (e.pvs.some((p, i) => i > 0 && punteggioDi(p, lato) > punteggioDi(e.pvs[i - 1]!, lato))) out.push(`${nome}: linee non ordinate dalla migliore`);
  return true;
}

function controllaDomanda(g: GuessGame, q: GuessQuestion, fen: string, out: string[]): void {
  const mossa = g.moves[q.ply]!;
  const prima = `mossa ${Math.floor(q.ply / 2) + 1}`;
  if (fen.split(' ')[1] !== g.winner) return void out.push(`${prima}: il tratto non è del vincitore`);
  if (!controllaEval(q.eval, fen, [GUESS.multipv, GUESS.multipvWide], prima, out)) return;
  const dentro = q.eval.pvs.some((p) => p.moves[0] === mossa);
  if (dentro === (q.played !== undefined)) out.push(`${prima}: \`played\` ${dentro ? 'presente ma non serve' : 'mancante'}`);
  if (q.played !== undefined && !controllaEval(q.played, applicaUci(fen, mossa), [1], `${prima} (mossa della partita)`, out)) return;
  if (ricercheContraddittorie({ fen, partita: mossa, domanda: q })) return void out.push(`${prima}: le due ricerche del motore si contraddicono, la domanda va esclusa`);
  if (!mossaSolida(fen, mossa, q)) out.push(`${prima}: la mossa della partita perde troppo secondo il motore (o non è valutata)`);
  if (giudicaIndovina({ fen, uci: mossa, partita: mossa, domanda: q }).risultato !== 'giusta') out.push(`${prima}: la mossa della partita non risulta giusta`);
}

interface Riferimenti { perChiave: Map<string, Opening>; famiglie: Set<string> }

/** Motivi di scarto di una partita (vuoto = ok). */
export function controllaPartita(g: GuessGame, r: Riferimenti): string[] {
  const out: string[] = [];
  let fens: string[];
  try {
    fens = fensDi(g.moves);
  } catch (e) {
    return [`partita con una mossa illegale: ${accorcia((e as Error).message)}`];
  }
  if (!lineaLegale(fens[0]!, g.moves)) out.push('mosse non in UCI standard');
  if (!g.url.endsWith(`/${g.id}`)) out.push('id diverso dall\'ultimo segmento di url');
  if (!(g.whiteElo >= GUESS.minElo && g.blackElo >= GUESS.minElo)) out.push(`Elo sotto ${GUESS.minElo}`);
  const mie = mosseDelVincitore(g.moves.length, g.winner);
  if (mie < GUESS.minWinnerMoves || mie > GUESS.maxWinnerMoves) out.push(`${mie} mosse del vincitore, fuori da ${GUESS.minWinnerMoves}-${GUESS.maxWinnerMoves}`);

  const ultima = caricaPosizione(fens[fens.length - 1]!);
  if (ultima.isCheckmate()) {
    if (ultima.turn() === g.winner) out.push('il vincitore dichiarato è quello che subisce il matto');
    if (g.finalEval !== undefined) out.push('finalEval presente in una partita finita con matto');
  } else if (controllaEval(g.finalEval, fens[fens.length - 1]!, [1], 'posizione finale', out) && !vantaggioChiaro(g.finalEval, g.winner)) {
    out.push(`il vantaggio finale del vincitore è sotto ${GUESS.finalAdvantageCp} centipedoni`);
  }

  const u = ultimaApertura(fens, r.perChiave);
  if (!u) return [...out, 'nessuna posizione con nome'];
  if (u.apertura.id !== g.opening) out.push('apertura diversa da quella ricalcolata');
  if (!r.famiglie.has(u.apertura.family)) out.push(`la famiglia "${accorcia(u.apertura.family, 40)}" non è tra quelle dei repertori`);

  const finestra = new Set(semimosseDaChiedere(g.moves.length, g.winner, u.semimosse));
  if (g.questions.some((q, i) => i > 0 && q.ply <= g.questions[i - 1]!.ply)) out.push('domande non in ordine o ripetute');
  for (const q of g.questions) {
    if (!finestra.has(q.ply)) out.push(`domanda fuori dalla finestra (semimossa ${q.ply})`);
    else controllaDomanda(g, q, fens[q.ply]!, out);
  }
  return out;
}

/** Confronto con il PGN salvato da `data:maestri`: titolo, orologio, risultato, mosse, Elo e i dati di attribuzione. */
function controllaPgn(ctx: Contesto, g: GuessGame, cache: Map<string, Record<string, string>>): string[] {
  const mese = g.src.replace('broadcast-', '');
  let pgn = cache.get(mese);
  if (!pgn) {
    const file = join(ctx.radice, '.cache', 'maestri', 'mesi', `${mese}.json.gz`);
    pgn = existsSync(file) ? (JSON.parse(gunzipSync(readFileSync(file)).toString('utf8')) as { pgn: Record<string, string> }).pgn : {};
    cache.set(mese, pgn);
  }
  const testo = pgn[g.id];
  if (testo === undefined) return ['PGN non presente in .cache/maestri: rilancia data:maestri'];
  const c = filtra(testo, conteggiVuoti());
  if (!c) return ['il PGN non passa i criteri (risultato, Elo, titolo, orologio o durata)'];
  const campi = ['winner', 'whiteElo', 'blackElo', 'white', 'black', 'event', 'date', 'round', 'url'] as const;
  const diversi: string[] = campi.filter((k) => c[k] !== g[k]);
  if (c.moves.join(' ') !== g.moves.join(' ')) diversi.push('moves');
  return diversi.length === 0 ? [] : [`dati diversi dal PGN: ${diversi.join(', ')}`];
}

export const v15Maestri: Controllo = {
  id: 'V15',
  nome: 'Indovina la mossa',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const scarto = (file: string, id: string, motivo: string): void => void scarti.push({ file, id, tipo: 'maestri', motivo });
    const nostri = ctx.file.filter((f) => f.startsWith(CARTELLA));
    const esito = (controllati: number): EsitoControllo => ({ id: 'V15', nome: 'Indovina la mossa', controllati, scarti, avvisi: [] });
    // Se il manifest prevede le partite, devono esserci davvero.
    const previsti = elencoDi(ctx, MANIFEST, 'files').map((x) => `public/data/${String(x['path'])}`).filter((p) => p.startsWith(CARTELLA));
    for (const p of previsti) if (!nostri.includes(p)) scarto(p, p.slice(CARTELLA.length), 'file previsto dal manifest ma assente');
    if (nostri.length === 0) return esito(0);
    if (!nostri.includes(INDICE)) scarto(INDICE, 'indice', 'indice mancante');

    const famiglie = new Set<string>();
    for (const rel of ctx.file) {
      if (!/^public\/data\/rep\/[wb]-[^/]+\.json\.gz$/.test(rel)) continue;
      const l = ctx.leggiJson(rel);
      const t = l.ok && isObj(l.valore) ? (l.valore['tree'] as AlberoUnito | undefined) : undefined;
      if (t?.key) famiglie.add(famigliaDiChiave(t.key));
    }
    const rif: Riferimenti = { perChiave: aperturePerChiave(elencoDi(ctx, APERTURE_FILE, 'openings') as unknown as Opening[]), famiglie };

    const partite: { g: GuessGame; file: string; family: string }[] = [];
    const ids = new Set<string>(), mosse = new Set<string>();
    const cache = new Map<string, Record<string, string>>();
    const perGruppo = new Map<string, number>();
    for (const rel of nostri) {
      const nome = RE_PARTITE.exec(rel)?.[1];
      if (!nome) continue;
      const elenco = elencoDi(ctx, rel, 'games') as unknown as GuessGame[];
      if (elenco.length > GUESS.gamesPerFile) scarto(rel, rel, `più di ${GUESS.gamesPerFile} partite nel file`);
      for (const g of elenco) {
        if (!Array.isArray(g.moves) || !Array.isArray(g.questions) || typeof g.url !== 'string') {
          scarto(rel, accorcia(g.id, 20), 'partita senza mosse, domande o indirizzo');
          continue;
        }
        const motivi = controllaPartita(g, rif);
        const testo = g.moves.join(' ');
        if (ids.has(g.id) || mosse.has(testo)) motivi.push('partita doppia');
        ids.add(g.id);
        mosse.add(testo);
        if (ctx.profondo) motivi.push(...controllaPgn(ctx, g, cache));
        if (motivi.length > 0) scarto(rel, g.id, motivi.slice(0, 3).join('; ') + (motivi.length > 3 ? `; e altri ${motivi.length - 3}` : ''));
        const family = ultimaFamiglia(g, rif);
        if (family !== undefined) {
          const k = gruppoDi({ family, winner: g.winner });
          perGruppo.set(k, (perGruppo.get(k) ?? 0) + 1);
        }
        partite.push({ g, file: nome, family: family ?? '' });
      }
    }
    if (partite.length === 0 && previsti.length > 0) scarto(INDICE, 'indice', 'il manifest prevede le partite ma non ce n\'è nessuna');
    if (partite.length > GUESS.maxGames) scarto(INDICE, 'indice', `${partite.length} partite: il massimo è ${GUESS.maxGames}`);
    for (const [k, n] of perGruppo) if (n > GUESS.maxPerGroup) scarto(INDICE, k, `${n} partite per la stessa famiglia e colore: il massimo è ${GUESS.maxPerGroup}`);

    const voci = elencoDi(ctx, INDICE, 'games') as unknown as GuessIndexEntry[];
    const perId = new Map(voci.map((v) => [v.id, v]));
    if (voci.length !== partite.length) scarto(INDICE, 'indice', `${voci.length} voci nell'indice e ${partite.length} partite nei file`);
    for (const { g, file, family } of partite) {
      const v = perId.get(g.id);
      if (!v) {
        scarto(INDICE, g.id, 'partita assente dall\'indice');
        continue;
      }
      const attesa: Obj = { id: g.id, url: g.url, white: g.white, black: g.black, whiteElo: g.whiteElo, blackElo: g.blackElo, event: g.event, date: g.date, round: g.round, opening: g.opening, winner: g.winner, file, family, questions: g.questions.length, plies: g.questions.map((q) => q.ply) };
      const diversi = Object.keys(attesa).filter((k) => JSON.stringify(attesa[k]) !== JSON.stringify((v as unknown as Obj)[k]));
      if (diversi.length > 0) scarto(INDICE, g.id, `l'indice non coincide con la partita: ${diversi.join(', ')}`);
    }
    return esito(partite.length);
  },
};

function ultimaFamiglia(g: GuessGame, r: Riferimenti): string | undefined {
  try {
    return ultimaApertura(fensDi(g.moves), r.perChiave)?.apertura.family;
  } catch {
    return undefined;
  }
}
