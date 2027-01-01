// Tabella dei tipi di file: quale validatore di `src/core/model` usa ogni file, quale elenco contiene i contenuti,
// quale controllo di legalità (V3) si applica alle sue voci. Nuovi tipi (V1-021, V1-051, V1-056) si aggiungono qui.
import { CLASSI_VALUTA, DIFFICOLTA_VALUTA, FORMAT_VERSION, hasSource } from '../../../src/core/model';
import {
  validateManifest,
  validateOpeningsFile,
  validatePlansFile,
  validatePositionBucket,
  validatePrinciplesFile,
  validatePuzzleIndex,
  validatePuzzlesFile,
  validateRefutationBucket,
  validateRepertoireFile,
  validateRepIndex,
  validateUnitedTreeFile,
  validateCourseFile,
  validateGuessGamesFile,
  validateGuessIndexFile,
  validateExplanation,
  validateLexiconFile,
  validateSourcesFile,
} from '../../../src/core/model';
import type { Errors, SourceCtx, VoceValuta } from '../../../src/core/model';
import { controllaGradiValuta } from '../../../src/core/valuta';
import { validaPrimiPassi } from './primi-passi';

const validateCoachFile = (v: unknown, ctx: SourceCtx, p: string): Errors => {
  const o = v as { formatVersion?: unknown; explanations?: unknown } | null;
  if (typeof o !== 'object' || o === null || o.formatVersion !== FORMAT_VERSION || !Array.isArray(o.explanations)) return [{ path: p, reason: 'servono formatVersion e l\'elenco explanations' }];
  return o.explanations.flatMap((x, i) => validateExplanation(x, ctx, `${p}.explanations[${i}]`));
};

// «Indovina l'Elo» (H10): qui solo la forma del file e la sua fonte; il controllo del contenuto è V16 (H11).
const validaElo = (v: unknown, ctx: SourceCtx, p: string): Errors => {
  const o = v as { formatVersion?: unknown; src?: unknown; partite?: unknown } | null;
  if (typeof o !== 'object' || o === null || o.formatVersion !== FORMAT_VERSION || !Array.isArray(o.partite)) return [{ path: p, reason: 'servono formatVersion e l\'elenco partite' }];
  return typeof o.src === 'string' && hasSource(ctx, o.src) ? [] : [{ path: `${p}.src`, reason: 'fonte assente dal registro' }];
};

// «Valuta la posizione» (H08): forma, fonte di ogni voce e gradi; il confronto con `pos/` e i filtri sono V16 (H11).
const validaValuta = (v: unknown, ctx: SourceCtx, p: string): Errors => {
  const o = v as { formatVersion?: unknown; posizioni?: unknown } | null;
  if (typeof o !== 'object' || o === null || o.formatVersion !== FORMAT_VERSION || !Array.isArray(o.posizioni)) return [{ path: p, reason: 'servono formatVersion e l\'elenco posizioni' }];
  const errori: Errors = [];
  const buone: VoceValuta[] = [];
  o.posizioni.forEach((x: Partial<VoceValuta> | null, i) => {
    const forma = typeof x === 'object' && x !== null && typeof x.key === 'string' && Number.isInteger(x.cp) && Number.isInteger(x.depth)
      && (CLASSI_VALUTA as readonly unknown[]).includes(x.classe) && (DIFFICOLTA_VALUTA as readonly unknown[]).includes(x.difficolta);
    if (!forma) errori.push({ path: `${p}.posizioni[${i}]`, reason: 'servono key, cp e depth interi, classe e difficoltà' });
    else if (typeof x.src !== 'string' || !hasSource(ctx, x.src)) errori.push({ path: `${p}.posizioni[${i}].src`, reason: 'fonte assente dal registro' });
    else buone.push(x as VoceValuta);
  });
  return [...errori, ...controllaGradiValuta(buone).slice(0, 10).map((reason) => ({ path: `${p}.posizioni`, reason }))];
};

// Sfida del giorno (H09): forma del file, puzzle e fonti; regole ed edizione congelata sono V16 (H11).
const validaGiorno = (v: unknown, ctx: SourceCtx, p: string): Errors => {
  const o = v as { formatVersion?: unknown; edizione?: unknown; dal?: unknown; giorni?: unknown } | null;
  if (typeof o !== 'object' || o === null || o.formatVersion !== FORMAT_VERSION || typeof o.edizione !== 'string' || typeof o.dal !== 'string' || !Array.isArray(o.giorni)) {
    return [{ path: p, reason: 'servono formatVersion, edizione, dal e l\'elenco giorni' }];
  }
  const errori: Errors = [];
  const puzzle: unknown[] = [];
  o.giorni.forEach((g: unknown, i) => {
    if (!Array.isArray(g)) return void errori.push({ path: `${p}.giorni[${i}]`, reason: 'serve l\'elenco delle domande' });
    g.forEach((d: { tipo?: unknown; puzzle?: unknown; posizione?: Partial<VoceValuta> & { linea?: unknown } } | null, j) => {
      const dove = `${p}.giorni[${i}][${j}]`;
      if (d?.tipo === 'puzzle') return void puzzle.push(d.puzzle);
      const x = d?.tipo === 'valuta' ? d.posizione : undefined;
      if (!x || typeof x.key !== 'string' || !Number.isInteger(x.cp) || !Number.isInteger(x.depth) || !Array.isArray(x.linea)) errori.push({ path: dove, reason: 'domanda non riconosciuta o incompleta' });
      else if (typeof x.src !== 'string' || !hasSource(ctx, x.src)) errori.push({ path: `${dove}.posizione.src`, reason: 'fonte assente dal registro' });
    });
  });
  return [...errori.slice(0, 10), ...validatePuzzlesFile({ formatVersion: FORMAT_VERSION, puzzles: puzzle }, ctx, p).slice(0, 10)];
};

const validaAperture = (v: unknown, ctx: SourceCtx, p: string): Errors => {
  const o = v as { openings?: unknown } | null;
  if (typeof o !== 'object' || o === null || !Array.isArray(o.openings)) return validateOpeningsFile(v, ctx, p);
  const errori: Errors = [];
  const openings = o.openings.map((a: unknown, i) => {
    if (typeof a !== 'object' || a === null || !('popTot' in a)) return a;
    const { popTot, ...resto } = a as Record<string, unknown>;
    if (!Number.isInteger(popTot) || (popTot as number) < 0) errori.push({ path: `${p}.openings[${i}].popTot`, reason: 'intero non negativo' });
    return resto;
  });
  return [...validateOpeningsFile({ ...o, openings }, ctx, p), ...errori];
};

/** Quale controllo di legalità si applica alle voci di un file (V3). */
export type TipoVoce = 'apertura' | 'posizione' | 'confutazione' | 'piano' | 'puzzle' | 'lezione' | 'albero';

export interface TipoFile {
  nome: string;
  riconosci(rel: string): boolean;
  /** Validatore di schema di `src/core/model` (il percorso radice dei messaggi è `file`). */
  valida(valore: unknown, ctx: SourceCtx, p: string): Errors;
  /** Chiave dell'elenco che contiene i contenuti (es. `openings`): da qui si attribuiscono gli scarti. */
  collezione?: string;
  /** Per i secchi `pos/` e `conf/`: il campo `bucket` deve coincidere con il nome del file. */
  secchio?: boolean;
  voci?: TipoVoce;
  /** File di testo (non JSON): non si legge come JSON; lo controlla un altro controllo (es. V10 per il glossario). */
  testo?: true;
}

const RE_SECCHIO = /^public\/data\/(pos|conf)\/[0-9a-f]{2}\.json\.gz$/;

export const TIPI_FILE: readonly TipoFile[] = [
  { nome: 'primi-passi', riconosci: (r) => r === 'data/manual/primi-passi.json', valida: validaPrimiPassi },
  {
    nome: 'aperture',
    riconosci: (r) => r === 'public/data/openings.json.gz',
    // `popTot` non è ancora nel modello di `core` (lo legge l'app da U10): si controlla qui e si toglie prima dello schema.
    valida: (v, ctx, p) => validaAperture(v, ctx, p),
    collezione: 'openings',
    voci: 'apertura',
  },
  {
    nome: 'fonti',
    riconosci: (r) => r === 'public/data/sources.json',
    valida: (v, _ctx, p) => validateSourcesFile(v, p),
    collezione: 'sources',
  },
  {
    nome: 'manifest',
    riconosci: (r) => r === 'public/data/manifest.json',
    valida: (v, _ctx, p) => validateManifest(v, p),
    collezione: 'files',
  },
  {
    nome: 'posizioni',
    riconosci: (r) => RE_SECCHIO.exec(r)?.[1] === 'pos',
    valida: (v, ctx, p) => validatePositionBucket(v, ctx, p),
    collezione: 'records',
    secchio: true,
    voci: 'posizione',
  },
  {
    nome: 'confutazioni',
    riconosci: (r) => RE_SECCHIO.exec(r)?.[1] === 'conf',
    valida: (v, ctx, p) => validateRefutationBucket(v, ctx, p),
    collezione: 'sets',
    secchio: true,
    voci: 'confutazione',
  },
  {
    // File per fascia: l'app li legge fino a U8, poi si tolgono (con loro anche questa voce e la parte per fascia di V5).
    nome: 'repertorio',
    riconosci: (r) => /^public\/data\/rep\/[1-5]\.json\.gz$/.test(r),
    valida: (v, ctx, p) => validateRepertoireFile(v, ctx, p),
    collezione: 'trees',
    voci: 'albero',
  },
  {
    nome: 'repertorio-indice',
    riconosci: (r) => r === 'public/data/rep/index.json.gz',
    valida: (v, _ctx, p) => validateRepIndex(v, p),
    collezione: 'trees',
  },
  {
    nome: 'repertorio-albero',
    riconosci: (r) => /^public\/data\/rep\/[wb]-[a-z0-9-]+\.json\.gz$/.test(r),
    valida: (v, _ctx, p) => validateUnitedTreeFile(v, p),
    collezione: 'tree', // un solo albero, non un elenco
    voci: 'albero',
  },
  {
    nome: 'piani',
    riconosci: (r) => r === 'public/data/piani.json.gz',
    valida: (v, ctx, p) => validatePlansFile(v, ctx, p),
    collezione: 'plans',
    voci: 'piano',
  },
  {
    nome: 'corso',
    riconosci: (r) => r === 'public/data/corso.json.gz',
    valida: (v, ctx, p) => validateCourseFile(v, ctx, p),
    collezione: 'lessons',
    voci: 'lezione',
  },
  {
    // Lezioni di lavoro (bozze e approvate): V1 lo schema, V9 il contenuto (senza `voci`, per non scartarle due volte con V3).
    nome: 'corso-manuale',
    riconosci: (r) => /^data\/manual\/corso\/[^/]+\.json$/.test(r),
    valida: (v, ctx, p) => validateCourseFile(v, ctx, p),
    collezione: 'lessons',
  },
  {
    // Testi del coach (SPEC 3.8): V1 lo schema, V6 il contenuto. Entrano in `pos/` solo se passano (`data:spiegazioni`).
    nome: 'spiegazioni-coach',
    riconosci: (r) => /^data\/manual\/spiegazioni\/[^/]+\.json$/.test(r),
    valida: (v, ctx, p) => validateCoachFile(v, ctx, p),
    collezione: 'explanations',
  },
  {
    nome: 'puzzle-indice',
    riconosci: (r) => r === 'public/data/puzzles/index.json.gz',
    valida: (v, ctx, p) => validatePuzzleIndex(v, ctx, p),
  },
  {
    nome: 'puzzle',
    riconosci: (r) => /^public\/data\/puzzles\/(?!index\.json\.gz$)[^/]+\.json\.gz$/.test(r),
    valida: (v, ctx, p) => validatePuzzlesFile(v, ctx, p),
    collezione: 'puzzles',
    voci: 'puzzle',
  },
  {
    nome: 'maestri-indice',
    riconosci: (r) => r === 'public/data/maestri/index.json.gz',
    valida: (v, _ctx, p) => validateGuessIndexFile(v, p),
    collezione: 'games',
  },
  {
    nome: 'maestri-partite',
    riconosci: (r) => /^public\/data\/maestri\/g-[0-9]+\.json\.gz$/.test(r),
    valida: (v, ctx, p) => validateGuessGamesFile(v, ctx, p),
    collezione: 'games',
  },
  {
    nome: 'giochi-elo',
    riconosci: (r) => r === 'public/data/giochi/elo.json.gz',
    valida: (v, ctx, p) => validaElo(v, ctx, p),
    collezione: 'partite',
  },
  {
    nome: 'giochi-valuta',
    riconosci: (r) => r === 'public/data/giochi/valuta.json.gz',
    valida: validaValuta,
    collezione: 'posizioni',
  },
  {
    nome: 'giochi-giorno',
    riconosci: (r) => /^public\/data\/giochi\/giorno-[a-z]\.json\.gz$/.test(r),
    valida: validaGiorno,
    collezione: 'giorni',
  },
  {
    nome: 'lessico',
    riconosci: (r) => r === 'data/manual/lessico-giudizi.json',
    valida: (v, ctx, p) => validateLexiconFile(v, ctx, p),
    collezione: 'roots',
  },
  {
    nome: 'nomi-it',
    riconosci: (r) => r === 'data/manual/nomi-it.tsv',
    valida: () => [],
    testo: true,
  },
  {
    // Lo schema lo controlla V12 (voci con nome, licenza e link https; dipendenze coperte).
    nome: 'crediti',
    riconosci: (r) => r === 'data/manual/crediti.json',
    valida: () => [],
  },
  {
    nome: 'principi',
    riconosci: (r) => r === 'data/manual/principi.json',
    valida: (v, ctx, p) => validatePrinciplesFile(v, ctx, p),
    collezione: 'principles',
  },
];

/** Tipo del file, o `undefined` se nessun validatore lo riconosce. */
export function tipoDi(rel: string): TipoFile | undefined {
  return TIPI_FILE.find((t) => t.riconosci(rel));
}

/** Elenco delle voci di un file (vuoto se il file non ha elenco). */
export function vociDi(tipo: TipoFile, valore: unknown): unknown[] {
  if (!tipo.collezione || typeof valore !== 'object' || valore === null) return [];
  const e = (valore as Record<string, unknown>)[tipo.collezione];
  return Array.isArray(e) ? e : typeof e === 'object' && e !== null ? [e] : [];
}

/** Identificativo di una voce: id, key o path, altrimenti la posizione nell'elenco. */
export function idVoce(v: unknown, i: number): string {
  if (typeof v === 'object' && v !== null) {
    const o = v as Record<string, unknown>;
    for (const k of ['id', 'key', 'path']) if (typeof o[k] === 'string') return o[k] as string;
  }
  return `#${i}`;
}
