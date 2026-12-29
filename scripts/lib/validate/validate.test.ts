// Test di `npm run validate`: un albero di dati valido in una cartella temporanea, poi un file rotto alla volta.
// I file rotti stanno solo qui (mai in public/data). I token di prova sono composti a runtime: il sorgente non li contiene.
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { positionKey } from '../../../src/core/chess';
import { FORMAT_VERSION, bucketOf } from '../../../src/core/model';
import { BUDGET } from '../../../src/core/params';
import { caricaContesto } from './contesto';
import { eseguiValidazione } from './esegui';
import { v3Posizioni } from './v3-posizioni';
import { controllaBudget } from './v11-segreti-budget';
import type { Contesto, Scarto } from './tipi';

/** Token di prova che sembra vero (nessun token finto): deve sempre essere scartato. */
const TOKEN_PROVA = ['lip', 'ABCDEFGHIJKL'].join('_');
/** Token finto dei test, nella forma stretta (prefisso lip_ seguito da FINTO): nei `*.test.ts` si neutralizza. */
const TOKEN_FINTO = ['lip', 'FINTO', 'A1'].join('_');
/** Finto con minuscole: non è nella forma stretta, quindi resta un token vero e va scartato. */
const TOKEN_FINTO_MINUSCOLE = ['lip', 'FINTOabc'].join('_');
const SHA_ZERO = '0'.repeat(64);

let radice: string;
beforeEach(() => {
  radice = mkdtempSync(join(tmpdir(), 'validate-test-'));
});
afterEach(() => {
  rmSync(radice, { recursive: true, force: true });
});

function scrivi(rel: string, contenuto: Buffer | string): void {
  const p = join(radice, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, contenuto);
}
const json = (v: unknown): string => JSON.stringify(v);
const gz = (v: unknown): Buffer => gzipSync(Buffer.from(json(v)));
const sha = (b: Buffer): string => createHash('sha256').update(b).digest('hex');

const ISO = '2026-12-18T01:00:00Z';
const FONTI = {
  formatVersion: FORMAT_VERSION,
  sources: [
    { id: 'S1', kind: 'chess-openings', url: 'https://github.com/lichess-org/chess-openings', retrievedAt: ISO, version: 'abc123', license: 'CC0-1.0', params: { commit: 'abc123', files: ['a.tsv'], righe: 1 } },
    { id: 'S2', kind: 'lichess-explorer', url: 'https://explorer.lichess.ovh/masters', retrievedAt: ISO, version: 'api', license: 'non dichiarata', params: { ratings: '1000,1200', speeds: 'rapid,classical', since: '2025-12', until: '2026-11' } },
    { id: 'S3', kind: 'stockfish-pipeline', url: 'https://github.com/nmrugg/stockfish.js', retrievedAt: ISO, version: '19.0.2', license: 'GPL-3.0-or-later', params: { engine: 'stockfish 19.0.2 full single', nodes: 2000000, multipv: 3, hash: 64 } },
    { id: 'T1', kind: 'team-text', url: 'https://example.invalid/team-text', retrievedAt: ISO, version: 'test', license: 'interno', params: { author: 'test' } },
  ],
};

const partita = new Chess();
const KEY_INIZIALE = positionKey(partita.fen());
partita.move('e4');
const KEY_E4 = positionKey(partita.fen());
partita.move('e5');
const KEY_E5 = positionKey(partita.fen());
const ID_APERTURA = createHash('sha1').update('C20|Test Opening|1. e4 e5').digest('hex').slice(0, 10);

/** Albero valido: un'apertura (1.e4 e5) e una posizione con statistiche e valutazione. */
function alberoValido(): { openings: unknown; record: unknown } {
  const openings = {
    formatVersion: FORMAT_VERSION,
    openings: [{ id: ID_APERTURA, eco: 'C20', name: 'Test Opening', family: 'Test Opening', uci: ['e2e4', 'e7e5'], key: KEY_E5, firstMove: 'e2e4', src: 'S1' }],
  };
  const record = {
    key: KEY_E4,
    openings: [ID_APERTURA],
    stats: {
      2: {
        src: 'S2', games: 100, white: 40, draws: 30, black: 30, otherGames: 0,
        moves: [{ uci: 'e7e5', games: 60, white: 25, draws: 15, black: 20 }],
      },
    },
    eval: { src: 'S3', depth: 20, multipv: 1, pvs: [{ moves: ['e7e5', 'g1f3'], cp: 20 }] },
  };
  return { openings, record };
}

/** Scrive il manifest con byte e SHA-256 dei file scritti (come fa `data:bundle`). */
function scriviManifest(file: Record<string, Buffer>): void {
  const files = Object.entries(file).map(([path, b]) => ({ path, bytes: b.length, sha256: sha(b) }));
  scrivi('public/data/manifest.json', json({ formatVersion: FORMAT_VERSION, dataVersion: 'test', params: {}, files }));
}

/** Scrive l'albero valido (con manifest coerente), con le modifiche indicate. */
function scriviAlbero(mod: { openings?: unknown; record?: unknown; fonti?: unknown; extra?: Record<string, Buffer> } = {}): void {
  // Glossario dei nomi italiani di prova (V10): il nome inglese deve esistere nell'archivio di prova.
  scrivi('data/manual/nomi-it.tsv', 'Test Opening\tTest italiano\tfamiglia\n');
  // File dei principi di prova (V10, obbligatorio): un principio con un controllo esistente.
  scrivi('data/manual/principi.json', json({ formatVersion: FORMAT_VERSION, principles: [{ id: 'sviluppo', check: 'sviluppo', text: 'Testo di prova.', status: 'bozza', src: 'T1' }] }));
  // Crediti di prova (V12, obbligatorio): una voce per ogni gruppo; `package.json` non c'è nella cartella di prova.
  const voce = { id: 'x', nome: 'Prova', licenza: 'MIT', link: 'https://example.invalid/x' };
  scrivi('data/manual/crediti.json', json({ formatVersion: FORMAT_VERSION, progetto: { nome: 'Prova', licenza: 'GPL-3.0-or-later', link: 'https://example.invalid/p' }, fonti: [voce], librerie: [{ ...voce, id: 'y' }] }));
  const base = alberoValido();
  const openings = mod.openings ?? base.openings;
  const record = mod.record ?? base.record;
  const bucket = bucketOf(KEY_E4);
  const file: Record<string, Buffer> = {
    'sources.json': Buffer.from(json(mod.fonti ?? FONTI)),
    'openings.json.gz': gz(openings),
    [`pos/${bucket}.json.gz`]: gz({ formatVersion: FORMAT_VERSION, bucket, records: [record] }),
    ...(mod.extra ?? {}),
  };
  for (const [rel, b] of Object.entries(file)) scrivi(`public/data/${rel}`, b);
  scriviManifest(file);
}

async function esegui(env: NodeJS.ProcessEnv = {}, locale = false) {
  return eseguiValidazione(caricaContesto({ radice, env: { ...env }, locale }));
}
const scartiDi = (scarti: Scarto[], tipo: string): Scarto[] => scarti.filter((s) => s.tipo === tipo);

describe('npm run validate: albero valido', () => {
  it('supera la validazione senza scarti', async () => {
    scriviAlbero();
    const r = (await esegui());
    expect(r.scarti).toEqual([]);
    expect(r.esito).toBe('superata');
    expect(r.contenuti).toBe(10); // 1 apertura, 1 posizione, 4 fonti, 1 manifest, 1 glossario, 1 principi, 1 crediti
    expect(r.percentuale).toBe(100);
  });

  it('senza dati non supera (nessun contenuto da validare)', async () => {
    const r = (await esegui());
    expect(r.esito).toBe('non-superata');
    expect(r.contenuti).toBe(0);
  });
});

describe('npm run validate: file rotti', () => {
  it('mossa illegale nell\'apertura: scarto di legalità con l\'identificativo', async () => {
    const base = alberoValido() as { openings: { openings: Record<string, unknown>[] } };
    base.openings.openings[0]!['uci'] = ['e2e4', 'e2e5'];
    scriviAlbero({ openings: base.openings });
    const r = (await esegui());
    const s = scartiDi(r.scarti, 'legalita');
    expect(s).toHaveLength(1);
    expect(s[0]!.id).toBe(ID_APERTURA);
    expect(s[0]!.motivo).toContain('mossa 2');
    expect(r.esito).toBe('non-superata');
  });

  it('fonte mancante: scarto di tipo fonte che nomina la fonte', async () => {
    const base = alberoValido() as { openings: { openings: Record<string, unknown>[] } };
    base.openings.openings[0]!['src'] = 'S9';
    scriviAlbero({ openings: base.openings });
    const s = scartiDi((await esegui()).scarti, 'fonte');
    expect(s.some((x) => x.id === ID_APERTURA && x.motivo.includes('S9'))).toBe(true);
  });

  it('profondità sotto 18: scarto di fonte con la profondità trovata', async () => {
    const base = alberoValido() as { record: { eval: { depth: number } } };
    base.record.eval.depth = 12;
    scriviAlbero({ record: base.record });
    const s = scartiDi((await esegui()).scarti, 'fonte');
    expect(s.some((x) => x.motivo.includes('profondità 12'))).toBe(true);
  });

  it('statistiche con fasce diverse da params.ts: scarto di fonte', async () => {
    const fonti = { ...FONTI, sources: FONTI.sources.map((f) => (f.id === 'S2' ? { ...f, params: { ...f.params, ratings: '1600' } } : f)) };
    scriviAlbero({ fonti });
    const s = scartiDi((await esegui()).scarti, 'fonte');
    expect(s.some((x) => x.motivo.includes('fasce'))).toBe(true);
  });

  it('chiave con en passant non legale: scarto di legalità sulla posizione', async () => {
    const base = alberoValido() as { record: { key: string } };
    base.record.key = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3';
    scriviAlbero({ record: base.record });
    const s = scartiDi((await esegui()).scarti, 'legalita');
    expect(s.some((x) => x.motivo.includes('normalizzata'))).toBe(true);
  });

  it('mossa dell\'avversario illegale nella posizione: scarto di legalità', async () => {
    const base = alberoValido() as { record: { stats: { 2: { moves: { uci: string }[] } } } };
    base.record.stats[2].moves[0]!.uci = 'e4e5';
    scriviAlbero({ record: base.record });
    expect(scartiDi((await esegui()).scarti, 'legalita').length).toBeGreaterThan(0);
  });

  it('valore di LICHESS_TOKEN nel progetto: scarto di segreto, valore mai mostrato', async () => {
    scriviAlbero();
    const valore = 'valore-segreto-di-prova-123';
    scrivi('scripts/prova.ts', `const x = "${valore}";`);
    const r = (await esegui({ LICHESS_TOKEN: valore }));
    expect(scartiDi(r.scarti, 'segreto').map((s) => s.file)).toContain('scripts/prova.ts');
    expect(JSON.stringify(r)).not.toContain(valore);
  });

  it('file sconosciuto in public/data: scarto di tipo file', async () => {
    scriviAlbero();
    scrivi('public/data/extra.json', '{}');
    expect(scartiDi((await esegui()).scarti, 'file').map((s) => s.file)).toContain('public/data/extra.json');
  });

  it('manifest con SHA-256 sbagliato e file non elencato: scarti di manifest', async () => {
    scriviAlbero();
    const bytes = gz(alberoValido().openings);
    scrivi('public/data/manifest.json', json({ formatVersion: FORMAT_VERSION, dataVersion: 'test', params: {}, files: [{ path: 'openings.json.gz', bytes: bytes.length, sha256: SHA_ZERO }] }));
    const r = (await esegui());
    expect(scartiDi(r.scarti, 'manifest').map((s) => s.motivo).join(' ')).toMatch(/SHA-256/);
    expect(scartiDi(r.scarti, 'manifest').map((s) => s.file)).toContain('public/data/sources.json');
  });

  it('registro delle fonti assente in CI: non usa .cache e segnala il registro', async () => {
    scriviAlbero({ fonti: undefined });
    rmSync(join(radice, 'public/data/sources.json'));
    scrivi('.cache/fonti/sources.json', json(FONTI));
    const r = (await esegui({ CI: 'true' }));
    expect(r.registroFonti.origine).toBe('assente');
    expect(scartiDi(r.scarti, 'fonte').some((s) => s.id === 'registro')).toBe(true);
  });
});

describe('modalità severa e --locale', () => {
  it('senza --locale il registro in .cache non è usato: scarto che lo dice', async () => {
    rmSync(join(radice, 'public'), { recursive: true, force: true });
    scrivi('.cache/fonti/sources.json', json(FONTI));
    scrivi('data/manual/nota.txt', 'testo');
    const r = (await esegui({}));
    expect(r.severo).toBe(true);
    expect(r.registroFonti.origine).toBe('assente');
    expect(scartiDi(r.scarti, 'fonte').some((s) => s.id === 'registro' && s.motivo.includes('.cache'))).toBe(true);
  });

  it('con --locale il registro di lavoro in .cache è usato, con avviso e rapporto non severo', async () => {
    rmSync(join(radice, 'public'), { recursive: true, force: true });
    scrivi('.cache/fonti/sources.json', json(FONTI));
    scrivi('data/manual/nota.txt', 'testo');
    const r = (await esegui({}, true));
    expect(r.registroFonti.origine).toBe('cache');
    expect(r.severo).toBe(false);
    expect(r.avvisi.some((a) => a.includes('.cache') && a.includes('--locale'))).toBe(true);
  });

  it('in CI --locale non usa mai .cache', async () => {
    rmSync(join(radice, 'public'), { recursive: true, force: true });
    scrivi('.cache/fonti/sources.json', json(FONTI));
    const r = (await esegui({ CI: 'true' }, true));
    expect(r.registroFonti.origine).toBe('assente');
  });
});

describe('manifest (V1)', () => {
  it('file in public/data senza manifest: scarto di tipo manifest', async () => {
    scriviAlbero();
    rmSync(join(radice, 'public/data/manifest.json'));
    const s = scartiDi((await esegui()).scarti, 'manifest');
    expect(s).toHaveLength(1);
    expect(s[0]!.motivo).toContain('manifest assente');
  });

  it('cartella public/data vuota senza manifest: solo un avviso, nessuno scarto', async () => {
    const r = (await esegui());
    expect(scartiDi(r.scarti, 'manifest')).toEqual([]);
    expect(r.avvisi.some((a) => a.includes('manifest assente'))).toBe(true);
  });

  it('in CI il manifest è obbligatorio anche con la cartella vuota', async () => {
    expect(scartiDi((await esegui({ CI: 'true' })).scarti, 'manifest')).toHaveLength(1);
  });
});

describe('segreti (V11): token di prova e finti', () => {
  it('token vero in un file di test che contiene anche un finto: scartato', async () => {
    scriviAlbero();
    scrivi('scripts/prova.test.ts', `const a = "${TOKEN_FINTO}"; const b = "${TOKEN_PROVA}";`);
    const s = scartiDi((await esegui()).scarti, 'segreto');
    expect(s.map((x) => x.file)).toEqual(['scripts/prova.test.ts']);
    expect(JSON.stringify((await esegui()))).not.toContain(TOKEN_PROVA);
  });

  it('token finto in forma stretta in un file di test: non scartato', async () => {
    scriviAlbero();
    scrivi('scripts/prova.test.ts', `const a = "${TOKEN_FINTO}";`);
    expect(scartiDi((await esegui()).scarti, 'segreto')).toEqual([]);
  });

  it('token finto con minuscole in un file di test: scartato', async () => {
    scriviAlbero();
    scrivi('scripts/prova.test.ts', `const a = "${TOKEN_FINTO_MINUSCOLE}";`);
    expect(scartiDi((await esegui()).scarti, 'segreto').map((x) => x.file)).toEqual(['scripts/prova.test.ts']);
  });

  it('token in un file di documentazione: scarto di segreto senza stamparlo', async () => {
    scriviAlbero();
    scrivi('docs/nota.md', `Esempio: ${TOKEN_PROVA}`);
    const r = (await esegui());
    expect(scartiDi(r.scarti, 'segreto')).toEqual([expect.objectContaining({ file: 'docs/nota.md' })]);
    expect(JSON.stringify(r)).not.toContain(TOKEN_PROVA);
  });

  it('token nel file di configurazione alla radice del repository: scartato', async () => {
    scriviAlbero();
    scrivi('package.json', `{"x": "${TOKEN_PROVA}"}`);
    expect(scartiDi((await esegui()).scarti, 'segreto').map((x) => x.file)).toContain('package.json');
  });

  it('token in .github: scartato', async () => {
    scriviAlbero();
    scrivi('.github/workflows/ci.yml', `token: ${TOKEN_PROVA}`);
    expect(scartiDi((await esegui()).scarti, 'segreto').map((x) => x.file)).toContain('.github/workflows/ci.yml');
  });

  it('token in .cache e in .env: non scansionati', async () => {
    scriviAlbero();
    scrivi('.cache/x.json', TOKEN_PROVA);
    scrivi('.env', `LICHESS_TOKEN=${TOKEN_PROVA}`);
    expect(scartiDi((await esegui()).scarti, 'segreto')).toEqual([]);
  });
});

describe('repertori (V3)', () => {
  // Solo V3: la fixture di questo blocco non è un albero completo (V5 lo rifiuterebbe per chiave e metriche).
  const esegui = () => eseguiValidazione(caricaContesto({ radice, env: {} }), [v3Posizioni]);
  // Albero di prova: bianco (colore w). Radice: posizione iniziale, mia mossa 1.e4. Dopo 1.e4: risposta 1...e5
  // dell'avversario. Dopo 1...e5 foglia.
  function alberoRep(): Record<string, unknown> {
    return {
      id: 'T1', color: 'w', level: 2, params: {},
      nodes: [
        { key: KEY_INIZIALE, ply: 0, reach: 1, my: { uci: 'e2e4', rule: 'migliore' } },
        { key: KEY_E4, ply: 1, reach: 1, parent: 0, via: 'e2e4', opp: [{ uci: 'e7e5', freq: 1, games: 100, cls: 'solida' }] },
        { key: KEY_E5, ply: 2, reach: 1, parent: 1, via: 'e7e5', leaf: 'copertura' },
      ],
      metrics: { solidityCp: 0, popularity: 1, theoryLoad: 1, coverage5: 1, S: 0.5, T: 0.5 },
    };
  }
  /** Scrive l'albero valido con il file dei repertori, poi la modifica indicata all'albero. */
  function scriviRep(modifica?: (t: Record<string, any>) => void): void {
    const t = alberoRep();
    modifica?.(t);
    scriviAlbero({ extra: { 'rep/2.json.gz': gz({ formatVersion: FORMAT_VERSION, level: 2, trees: [t], proposals: [] }) } });
  }

  it('albero legale: nessuno scarto', async () => {
    scriviRep();
    expect((await esegui()).scarti).toEqual([]);
  });

  it('la key dell\'albero è il nome di un\'apertura, non una posizione: nessuno scarto di legalità (V1-068)', async () => {
    scriviRep((t) => { t['key'] = "King's Pawn"; });
    expect((await esegui()).scarti.filter((x) => x.tipo === 'legalita')).toEqual([]);
  });

  it('mia mossa giocata dal lato sbagliato: scarto di legalità', async () => {
    scriviRep((t) => {
      (t['nodes'] as Record<string, any>[])[1] = { key: KEY_E4, ply: 1, reach: 1, parent: 0, via: 'e2e4', my: { uci: 'e7e5', rule: 'migliore' } };
    });
    const s = scartiDi((await esegui()).scarti, 'legalita');
    expect(s.map((x) => x.id)).toContain('T1');
    expect(s.some((x) => x.motivo.includes('lato giusto'))).toBe(true);
  });

  it('mossa "via" che non porta alla chiave del nodo: scarto di legalità', async () => {
    scriviRep((t) => {
      (t['nodes'] as Record<string, any>[])[2]!['via'] = 'e7e6';
    });
    expect(scartiDi((await esegui()).scarti, 'legalita').some((x) => x.motivo.includes('non porta alla chiave'))).toBe(true);
  });

  it('mossa dell\'avversario illegale nel nodo: scarto di legalità', async () => {
    scriviRep((t) => {
      (t['nodes'] as Record<string, any>[])[1]!['opp'][0]['uci'] = 'e2e3';
    });
    expect(scartiDi((await esegui()).scarti, 'legalita').length).toBeGreaterThan(0);
  });

  it('chiave del nodo non normalizzata: scarto di legalità', async () => {
    scriviRep((t) => {
      (t['nodes'] as Record<string, any>[])[1]!['key'] = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3';
    });
    expect(scartiDi((await esegui()).scarti, 'legalita').some((x) => x.motivo.includes('normalizzata'))).toBe(true);
  });
});

describe('corso (V3): mosse dei passi', () => {
  function corso(attese: string[]): Buffer {
    return gz({
      formatVersion: FORMAT_VERSION,
      lessons: [{
        id: 'L1', module: 'basi', order: 1, title: 'Prova', status: 'bozza',
        steps: [{ type: 'esempio', fen: new Chess().fen(), prompt: 'Prova', expect: attese, check: 'mosse-legali', src: 'S1' }],
      }],
    });
  }

  it('mosse attese legali (UCI o SAN): nessuno scarto di legalità', async () => {
    scriviAlbero({ extra: { 'corso.json.gz': corso(['e2e4', 'e7e5']) } });
    expect(scartiDi((await esegui()).scarti, 'legalita')).toEqual([]);
    scriviAlbero({ extra: { 'corso.json.gz': corso(['e4', 'e5']) } });
    expect(scartiDi((await esegui()).scarti, 'legalita')).toEqual([]);
  });

  it('mossa attesa illegale nel passo: scarto di legalità sulla lezione', async () => {
    scriviAlbero({ extra: { 'corso.json.gz': corso(['e2e4', 'e2e4']) } });
    const s = scartiDi((await esegui()).scarti, 'legalita');
    expect(s.map((x) => x.id)).toEqual(['L1']);
    expect(s[0]!.motivo).toContain('mossa 2');
  });
});

describe('budget di dimensione (SPEC 5)', () => {
  it('segnala un secchio oltre 80 KB e un file oltre il limite', async () => {
    const grandi = new Map<string, number>([
      ['public/data/pos/00.json.gz', BUDGET.bucketBytes + 1],
      ['public/data/openings.json.gz', BUDGET.openingsIndexBytes + 1],
    ]);
    const ctx = { radice, file: [...grandi.keys()], byte: (r: string) => grandi.get(r) ?? 0 } as unknown as Contesto;
    const s = controllaBudget(ctx);
    expect(s.map((x) => x.file)).toEqual(expect.arrayContaining(['public/data/pos/00.json.gz', 'public/data/openings.json.gz']));
    expect(s.every((x) => x.tipo === 'budget')).toBe(true);
  });
});

describe('V3: linee doppie nelle valutazioni (V2-017)', () => {
  const v = (mosse: string[]): Record<string, unknown> => ({ pvs: mosse.map((m) => ({ moves: [m], cp: 10 })) });
  const scarti = async (mosse: string[]): Promise<string> => {
    scriviAlbero({ extra: { 'pos/00.json.gz': gz({ records: [{ key: KEY_INIZIALE, eval: v(mosse) }] }) } });
    return (await eseguiValidazione(caricaContesto({ radice, env: {} }), [v3Posizioni])).scarti.map((s) => s.motivo).join(' | ');
  };

  it('due linee con la stessa prima mossa: scartate; linee distinte: no', async () => {
    expect(await scarti(['e2e4', 'd2d4', 'e2e4'])).toContain('due linee con la stessa prima mossa');
    expect(await scarti(['e2e4', 'd2d4'])).not.toContain('due linee');
  });
});
