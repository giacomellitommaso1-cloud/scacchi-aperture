// V7: puzzle (SPEC 6, V7). Per ogni puzzle: mosse legali dalla FEN, posizione mostrata = FEN dopo la prima mossa,
// famiglie collegate presenti in openings.json.gz. Per ogni file (f-<famiglia>, t-<tema>) dell'indice: il numero di
// puzzle, l'appartenenza di ogni puzzle al file e la difficoltà ricalcolata dal rating (SPEC 3.11) uguale a quella salvata.
// Con `--profondo`: il rowHash di ogni puzzle uguale a quello dell'archivio, dalla cache `.cache/puzzle/passata.json`.
// Nell'archivio la difficoltà non è salvata per puzzle: è salvata come conteggi per livello nell'indice.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { COURSE_THEMES, LEVELS, PUZZLE_DIFFICULTY } from '../../../src/core/params';
import { caricaFen, sequenza } from './legalita';
import { idVoce, tipoDi, vociDi } from './file-tipi';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';
import { accorcia, APERTURE_FILE } from './tipi';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

export const INDICE_PUZZLE = 'public/data/puzzles/index.json.gz';
export const CACHE_PUZZLE = '.cache/puzzle/passata.json';
const LIVELLI = ['1', '2', '3', '4', '5'] as const;

export type Difficolta = 'easy' | 'medium' | 'hard';

/** Difficoltà di un rating rispetto al centro `centro` del livello (SPEC 3.11); null se fuori dalle tre fasce. */
export function difficoltaRicalcolata(rating: number, centro: number): Difficolta | null {
  const { easyFrom, mediumFrom, hardFrom, hardTo, minRating } = PUZZLE_DIFFICULTY;
  const da = (x: number): number => Math.max(minRating, centro + x);
  if (rating >= da(easyFrom) && rating < da(mediumFrom)) return 'easy';
  if (rating >= da(mediumFrom) && rating < centro + hardFrom) return 'medium';
  if (rating >= centro + hardFrom && rating < centro + hardTo) return 'hard';
  return null;
}

/** Identificativo di file di una famiglia: stessa regola dell'archivio (minuscole, non alfanumerici in "_"). */
export function identificativoFamiglia(nome: string): string {
  return nome.replace(/['’]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '').toLowerCase();
}

/** Mosse e posizione mostrata di un puzzle: motivi del rifiuto (vuoto se va bene). */
export function motiviPuzzle(p: Obj): string[] {
  const fen = p['fen'];
  if (typeof fen !== 'string' || !caricaFen(fen)) return ['FEN non valida'];
  const mosse = lista(p['moves']);
  if (mosse.length < 2) return ['meno di 2 mosse'];
  // La FEN dell'archivio è prima della mossa dell'avversario: la posizione mostrata è quella dopo la prima mossa.
  const mostrata = sequenza(fen, [mosse[0]]);
  if (!mostrata.ok) return [`prima mossa: ${mostrata.motivo}`];
  // La soluzione parte dalla posizione mostrata: ogni mossa deve essere legale in sequenza.
  const soluzione = sequenza(mostrata.fen, mosse.slice(1));
  if (!soluzione.ok) return [`soluzione: ${soluzione.motivo}`];
  return [];
}

/** Conteggi per livello (1-5) e difficoltà ricalcolati dai rating dei puzzle del file. */
export function conteggiRicalcolati(ratings: readonly number[]): Record<string, Record<Difficolta, number>> {
  const o: Record<string, Record<Difficolta, number>> = {};
  for (const lv of LIVELLI) {
    const c: Record<Difficolta, number> = { easy: 0, medium: 0, hard: 0 };
    const centro = LEVELS[Number(lv) as 1 | 2 | 3 | 4 | 5].puzzleCenter;
    for (const r of ratings) {
      const d = difficoltaRicalcolata(r, centro);
      if (d) c[d]++;
    }
    o[lv] = c;
  }
  return o;
}

/** Puzzle salvati nella cache dell'archivio (passata completa): id -> rowHash e mosse (V1-072 le usa per la soluzione). Motivo se non si può usare. */
export function leggiCachePuzzle(ctx: Contesto): { ok: true; mappa: Map<string, { rowHash: string; moves?: string[] }> } | { ok: false; motivo: string } {
  if (ctx.ci) return { ok: false, motivo: 'in CI la cache non si usa' };
  const percorso = join(ctx.radice, CACHE_PUZZLE);
  if (!existsSync(percorso)) return { ok: false, motivo: `cache ${CACHE_PUZZLE} assente` };
  let v: unknown;
  try {
    v = JSON.parse(readFileSync(percorso, 'utf8'));
  } catch {
    return { ok: false, motivo: `cache ${CACHE_PUZZLE} non leggibile` };
  }
  if (!isObj(v) || !isObj(v['secchi'])) return { ok: false, motivo: `cache ${CACHE_PUZZLE} di formato sconosciuto` };
  if (v['prova'] === true) return { ok: false, motivo: `cache ${CACHE_PUZZLE} è di prova (--prova), non dell'archivio completo` };
  const mappa = new Map<string, { rowHash: string; moves?: string[] }>();
  for (const secchio of Object.values(v['secchi'])) {
    for (const p of lista(secchio)) {
      if (isObj(p) && typeof p['id'] === 'string' && typeof p['rowHash'] === 'string') {
        const moves = Array.isArray(p['moves']) && p['moves'].every((m) => typeof m === 'string') ? (p['moves'] as string[]) : undefined;
        mappa.set(p['id'], { rowHash: p['rowHash'], ...(moves ? { moves } : {}) });
      }
    }
  }
  return { ok: true, mappa };
}

/** Id -> rowHash della cache dell'archivio (vedi `leggiCachePuzzle`). */
export function leggiRowHashCache(ctx: Contesto): { ok: true; mappa: Map<string, string> } | { ok: false; motivo: string } {
  const c = leggiCachePuzzle(ctx);
  if (!c.ok) return c;
  return { ok: true, mappa: new Map([...c.mappa].map(([id, v]) => [id, v.rowHash])) };
}

interface VoceIndice {
  tipo: 'family' | 'theme';
  nome: string;
  file: string;
  count: number;
  difficulty: Obj;
  id?: string;
}

/** Voci dell'indice (famiglie e temi) lette con prudenza: le forme sbagliate le segnala V1. */
function vociIndice(valore: unknown): VoceIndice[] {
  const out: VoceIndice[] = [];
  if (!isObj(valore)) return out;
  for (const v of lista(valore['families'])) {
    if (isObj(v) && typeof v['family'] === 'string' && typeof v['file'] === 'string' && typeof v['count'] === 'number' && isObj(v['difficulty'])) {
      out.push({ tipo: 'family', nome: v['family'], file: v['file'], count: v['count'], difficulty: v['difficulty'], id: typeof v['id'] === 'string' ? v['id'] : undefined });
    }
  }
  for (const v of lista(valore['themes'])) {
    if (isObj(v) && typeof v['theme'] === 'string' && typeof v['file'] === 'string' && typeof v['count'] === 'number' && isObj(v['difficulty'])) {
      out.push({ tipo: 'theme', nome: v['theme'], file: v['file'], count: v['count'], difficulty: v['difficulty'] });
    }
  }
  return out;
}

/** Confronto tra i conteggi dell'indice e quelli ricalcolati dai puzzle del file. */
function confrontaDifficolta(salvata: Obj, ricalcolata: Record<string, Record<Difficolta, number>>): string[] {
  const motivi: string[] = [];
  for (const lv of LIVELLI) {
    const s = salvata[lv];
    const r = ricalcolata[lv]!;
    for (const d of ['easy', 'medium', 'hard'] as const) {
      const val = isObj(s) ? s[d] : undefined;
      if (val !== r[d]) motivi.push(`livello ${lv} ${d}: indice ${String(val)}, ricalcolato ${r[d]}`);
    }
  }
  return motivi;
}

export const v7Puzzle: Controllo = {
  id: 'V7',
  nome: 'Puzzle',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    const scarto = (file: string, id: string, tipo: string, motivo: string): void => {
      scarti.push({ file, id, tipo, motivo });
    };
    let controllati = 0;

    // Famiglie esistenti in openings.json.gz (se il file non si legge, si segnala e si salta questo controllo).
    let famiglie: Set<string> | undefined;
    const lAperture = ctx.leggiJson(APERTURE_FILE);
    if (lAperture.ok && isObj(lAperture.valore) && Array.isArray(lAperture.valore['openings'])) {
      famiglie = new Set(lista(lAperture.valore['openings']).flatMap((o) => (isObj(o) && typeof o['family'] === 'string' ? [o['family']] : [])));
    } else if (!ctx.locale) {
      // Modalità severa: senza l'indice delle aperture le famiglie dei puzzle non si verificano, quindi è uno scarto.
      scarto(APERTURE_FILE, 'openings', 'puzzle', `openings.json.gz ${lAperture.ok ? 'senza elenco delle aperture' : `illeggibile o assente (${lAperture.motivo})`}: famiglie dei puzzle non verificabili`);
    } else {
      avvisi.push('openings.json.gz non leggibile: controllo delle famiglie dei puzzle saltato (solo --locale)');
    }

    // Puzzle di ogni file: mosse, posizione mostrata, famiglie. Si tengono per i controlli dell'indice.
    const perFile = new Map<string, Obj[]>();
    for (const rel of ctx.file) {
      const tipo = tipoDi(rel);
      if (tipo?.nome !== 'puzzle') continue;
      const l = ctx.leggiJson(rel);
      if (!l.ok) continue; // già segnalato da V1
      const voci = vociDi(tipo, l.valore).filter(isObj);
      perFile.set(rel, voci);
      voci.forEach((voce, i) => {
        controllati++;
        const id = idVoce(voce, i);
        if (typeof voce['rating'] !== 'number' || !Number.isFinite(voce['rating'])) scarto(rel, id, 'puzzle', 'rating mancante o non numerico');
        const motiviMosse = motiviPuzzle(voce);
        if (motiviMosse.length > 0) scarto(rel, id, 'legalita', motiviMosse.join('; '));
        const fam = lista(voce['families']);
        if (famiglie) {
          const assenti = fam.filter((f): f is string => typeof f === 'string' && !famiglie!.has(f));
          if (assenti.length > 0) scarto(rel, id, 'puzzle', `famiglia "${accorcia(assenti[0], 40)}" assente da openings.json.gz`);
        }
      });
    }

    // Indice: ogni voce punta a un file esistente, con il numero di puzzle e la difficoltà giusti.
    // Senza un indice leggibile i file di puzzle non si confrontano con le sue voci: in modalità severa è uno scarto.
    const lIndice = ctx.leggiJson(INDICE_PUZZLE);
    const indiceLetto = lIndice.ok && isObj(lIndice.valore);
    if (!indiceLetto && perFile.size > 0) {
      const motivo = lIndice.ok ? 'senza un oggetto valido' : `illeggibile o assente (${lIndice.motivo})`;
      if (ctx.locale) avvisi.push(`indice dei puzzle ${motivo}: confronto con le voci saltato (solo --locale)`);
      else scarto(INDICE_PUZZLE, 'indice', 'puzzle', `indice dei puzzle ${motivo}: i file di puzzle non si possono confrontare con le sue voci`);
    }
    // Né indice né file di puzzle, ma il manifest dichiara puzzle: l'archivio è incompleto (V1 segnala i file del manifest
    // assenti; questo scarto dice che i puzzle dichiarati non ci sono affatto). In `--locale` è un avviso.
    if (!indiceLetto && perFile.size === 0) {
      const manifest = ctx.leggiJson('public/data/manifest.json');
      const dichiarati = manifest.ok && isObj(manifest.valore) ? lista(manifest.valore['files']).filter(isObj).map((f) => f['path']).filter((p) => typeof p === 'string' && p.startsWith('puzzles/')) : [];
      if (dichiarati.length > 0) {
        const motivo = `il manifest dichiara ${dichiarati.length} file di puzzle, ma l'indice e i file non ci sono`;
        if (ctx.locale) avvisi.push(`${motivo} (solo --locale)`);
        else scarto(INDICE_PUZZLE, 'indice', 'puzzle', motivo);
      }
    }
    const riferiti = new Set<string>();
    if (indiceLetto) {
      for (const v of vociIndice(lIndice.valore)) {
        const rel = `public/data/puzzles/${v.file}.json.gz`;
        riferiti.add(rel);
        const puzzle = perFile.get(rel);
        if (!puzzle) {
          scarto(INDICE_PUZZLE, v.file, 'puzzle', `file indicato dall'indice assente (${rel})`);
          continue;
        }
        if (v.tipo === 'family') {
          if (v.id !== undefined && v.id !== identificativoFamiglia(v.nome)) scarto(INDICE_PUZZLE, v.file, 'puzzle', `identificativo "${v.id}" non corrisponde alla famiglia "${accorcia(v.nome, 40)}"`);
          if (famiglie && !famiglie.has(v.nome)) scarto(INDICE_PUZZLE, v.file, 'puzzle', `famiglia "${accorcia(v.nome, 40)}" assente da openings.json.gz`);
        } else if (!(COURSE_THEMES as readonly string[]).includes(v.nome)) {
          scarto(INDICE_PUZZLE, v.file, 'puzzle', `tema "${accorcia(v.nome, 40)}" non è un tema del corso`);
        }
        if (puzzle.length !== v.count) scarto(INDICE_PUZZLE, v.file, 'puzzle', `conteggio nell'indice ${v.count}, puzzle nel file ${puzzle.length}`);
        const appartiene = (p: Obj): boolean => (v.tipo === 'family' ? lista(p['families']).includes(v.nome) : lista(p['themes']).includes(v.nome));
        for (const [i, p] of puzzle.entries()) {
          if (!appartiene(p)) scarto(rel, idVoce(p, i), 'puzzle', v.tipo === 'family' ? `il puzzle non è collegato alla famiglia "${accorcia(v.nome, 40)}"` : `il puzzle non ha il tema "${v.nome}"`);
        }
        const ricalcolata = conteggiRicalcolati(puzzle.map((p) => Number(p['rating'])));
        const motivi = confrontaDifficolta(v.difficulty, ricalcolata);
        if (motivi.length > 0) scarto(INDICE_PUZZLE, v.file, 'puzzle', `difficoltà non uguale al rating (${motivi.slice(0, 3).join('; ')}${motivi.length > 3 ? `; e altri ${motivi.length - 3}` : ''})`);
      }
    }
    for (const rel of perFile.keys()) {
      if (indiceLetto && !riferiti.has(rel)) scarto(rel, rel.split('/').pop()!.replace(/\.json\.gz$/, ''), 'puzzle', 'file di puzzle non elencato nell\'indice');
    }

    // Rowhash contro l'archivio (solo con --profondo).
    if (ctx.profondo) {
      const cache = leggiRowHashCache(ctx);
      if (!cache.ok && !ctx.locale) {
        scarto(CACHE_PUZZLE, 'cache', 'archivio', `--profondo in modalità severa: ${cache.motivo}; confronto dei rowHash con l'archivio impossibile`);
      } else if (!cache.ok) {
        avvisi.push(`--profondo: ${cache.motivo}; confronto dei rowHash con l'archivio saltato (solo --locale)`);
      } else {
        let confrontati = 0;
        for (const [rel, voci] of perFile) {
          voci.forEach((voce, i) => {
            const id = idVoce(voce, i);
            const attesa = cache.mappa.get(id);
            if (attesa === undefined) scarto(rel, id, 'archivio', 'puzzle non presente nella cache dell\'archivio: rowHash non confrontabile');
            else if (attesa !== voce['rowHash']) scarto(rel, id, 'archivio', 'rowHash diverso da quello dell\'archivio');
            confrontati++;
          });
        }
        avvisi.push(`--profondo: ${confrontati} puzzle confrontati con l'archivio`);
      }
    }

    return { id: 'V7', nome: 'Puzzle', controllati, scarti, avvisi };
  },
};
