// Sta fuori da src/core/model perché legge data/ e public/. Prove dei dati del modulo Basi del corso (V1-053).
// I controlli veri (legalità, expect esatto, flag speciali, fonti, esercizi) stanno in `corso-controlli.ts` e sono usati anche da V9:
// qui si verifica che le lezioni Basi li passino, più le prove specifiche di questo modulo.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { registryFrom, validateCourseFile } from '../../src/core/model';
import type { DataManifest, SourceRef } from '../../src/core/model';
import { citazioni, confrontaManifest, descriviFile, elencaFile, versioneDati } from './bundle';
import { mossaSpeciale, problemiEsempio, problemiLezione, problemiPosizione, uciDi } from './corso-controlli';
import type { ContestoCorso, Problema } from './corso-controlli';

const RADICE = join(__dirname, '../..');
const DIR = join(RADICE, 'data/manual/corso');
const fonti = (JSON.parse(readFileSync(join(RADICE, 'public/data/sources.json'), 'utf8')) as { sources: SourceRef[] }).sources;
const ctx = { sources: registryFrom(fonti) };
const file = (n: string): unknown => JSON.parse(readFileSync(join(DIR, n), 'utf8'));
const nomi = readdirSync(DIR).filter((n) => /^basi-.*\.json$/.test(n)).sort();

type Passo = { type: string; fen?: string; expect?: string[]; check?: string; theme?: string; prompt?: string };
type Lezione = { id: string; status: string; module: string; order?: number; steps: Passo[] };
const lezioni = nomi.flatMap((n) => (file(n) as { lessons: Lezione[] }).lessons);

/** Contesto reale: fonti pubblicate, file dei temi in public/data/puzzles (nessun puzzle per id: il Basi non ne usa). */
const contestoBasi: ContestoCorso = {
  fonti: new Set(fonti.map((f) => f.id)),
  puzzleDelTema(tema) {
    const p = join(RADICE, `public/data/puzzles/t-${tema}.json.gz`);
    if (!existsSync(p)) return undefined;
    return (JSON.parse(gunzipSync(readFileSync(p)).toString('utf8')) as { puzzles: unknown[] }).puzzles.length;
  },
  puzzle: () => undefined,
};
const problemiDi = (l: Lezione, tipo: Problema['tipo']): string[] => problemiLezione(l, contestoBasi).filter((p) => p.tipo === tipo).map((p) => p.motivo);

const esempi = (id: string): Passo[] => lezioni.find((l) => l.id === id)!.steps.filter((s) => s.type === 'esempio');

/** Errori sul pezzo che sta sulla casa d'origine degli esempi «mosse-legali», rispetto a quello dichiarato dalla lezione. */
function pezziSbagliati(ls: Lezione[], mappa: Record<string, string[]>): string[] {
  const out: string[] = [];
  for (const l of ls) {
    const ml = l.steps.filter((s) => s.type === 'esempio' && s.check === 'mosse-legali');
    if (ml.length === 0) continue;
    const attesi = mappa[l.id];
    if (!attesi || attesi.length !== ml.length) { out.push(`${l.id}: pezzi dichiarati mancanti o in numero diverso`); continue; }
    ml.forEach((s, i) => {
      const p = new Chess(s.fen!).get(s.expect![0]!.slice(0, 2) as never);
      if (!p || p.type !== attesi[i] || p.color !== 'w') out.push(`${l.id} esempio ${i + 1}: sulla casa d'origine non c'è ${attesi[i]}`);
    });
  }
  return out;
}

/** Matto esempio 2: testo e posizione devono concordare sulle case g7, h7, g8, h8. */
function problemiCase(s: Passo): string[] {
  const out: string[] = [];
  for (const c of ['g7', 'h7', 'g8']) if (!s.prompt!.includes(c)) out.push(`il testo non cita ${c}`);
  const g = new Chess(s.fen!);
  const attacca = (da: string, casa: string, col: 'w' | 'b'): boolean => g.attackers(casa as never, col).includes(da as never);
  for (const c of ['g7', 'h7']) if (!attacca('g6', c, 'w')) out.push(`il re in g6 non attacca ${c}`);
  if (attacca('g6', 'g8', 'w')) out.push('il re in g6 attacca g8');
  const m = s.expect![0]!;
  if (m !== 'b1b8') return [...out, 'la mossa attesa non è la donna in b8'];
  g.move(uciDi(m));
  if (!g.isCheckmate()) out.push('Db8 non è matto');
  if (!attacca('b8', 'g8', 'w')) out.push('la donna in b8 non attacca g8');
  if (!attacca('b8', 'h8', 'w')) out.push('la donna in b8 non dà scacco a h8');
  return out;
}

/** Arrocco impedito: il testo cita f1 e f2, la torre nera attacca f1, l'arrocco non è tra le mosse attese né legali. */
function problemiArroccoImpedito(s: Passo): string[] {
  const out: string[] = [];
  for (const c of ['f1', 'f2']) if (!s.prompt!.includes(c)) out.push(`il testo non cita ${c}`);
  const g = new Chess(s.fen!);
  if (!g.attackers('f1', 'b').includes('f2')) out.push('la torre in f2 non attacca f1');
  if (s.expect!.includes('e1g1') || g.moves({ verbose: true }).some((m) => m.from + m.to === 'e1g1')) out.push('l\'arrocco risulta possibile');
  return out;
}

function problemiOrdine(ls: Lezione[]): string[] {
  const o = ls.map((l) => l.order).sort((a, b) => (a ?? 0) - (b ?? 0));
  return JSON.stringify(o) === JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]) ? [] : [`order non è 1..11 senza doppioni: ${o.join(',')}`];
}

function versioneNonCoincide(fs: SourceRef[], installata: string): string | null {
  const f = fs.find((x) => x.id === 'team-chessjs');
  const v = (f?.params as { versioneInstallata?: string } | undefined)?.versioneInstallata;
  return v === installata ? null : `versioneInstallata ${v} ≠ ${installata}`;
}

function jsonIn(cartella: string): string[] {
  return readdirSync(cartella, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? jsonIn(join(cartella, e.name)) : e.name.endsWith('.json') ? [join(cartella, e.name)] : []);
}

/** Stessa verifica di scripts/lib/bundle.ts più il ricalcolo di versioneDati, sia dal manifest sia dal disco. */
function problemiManifest(m: DataManifest, cartella: string): string[] {
  const out: string[] = [];
  // come in scripts/data-bundle.ts: sources.json è nel manifest ma non nell'elenco di elencaFile
  const c = confrontaManifest(m, cartella);
  c.mancanti = c.mancanti.filter((p) => p !== 'sources.json');
  if (!m.files.some((f) => f.path === 'sources.json')) out.push('sources.json non è nel manifest');
  if (m.files.filter((f) => f.path === 'sources.json').some((f) => descriviFile(cartella, ['sources.json'])[0]!.sha256 !== f.sha256)) c.diversi.push('sources.json');
  for (const [k, v] of Object.entries(c)) if (v.length > 0) out.push(`${k}: ${v.join(', ')}`);
  if (versioneDati(m.files) !== m.dataVersion) out.push('dataVersion non coincide con i file elencati');
  if (versioneDati(descriviFile(cartella, [...elencaFile(cartella), 'sources.json'])) !== m.dataVersion) out.push('dataVersion non coincide con il disco');
  return out;
}

describe('modulo Basi del corso', () => {
  it('ci sono i file e passano validateCourseFile', () => {
    expect(nomi.length).toBeGreaterThanOrEqual(8);
    for (const n of nomi) expect(validateCourseFile(file(n), ctx), n).toEqual([]);
  });
  it('tutte bozze del modulo basi, id unici', () => {
    expect(lezioni.every((l) => l.status === 'bozza' && l.module === 'basi')).toBe(true);
    expect(new Set(lezioni.map((l) => l.id)).size).toBe(lezioni.length);
  });
  it('ogni posizione degli esempi è legale (controllo condiviso)', () => {
    for (const l of lezioni) for (const s of l.steps) if (s.type === 'esempio') expect(problemiPosizione(s.fen!), `${l.id}: ${s.fen}`).toEqual([]);
  });
  it('ogni esempio passa il controllo condiviso: expect esatto per il check, fonte nel registro', () => {
    let n = 0;
    for (const l of lezioni) for (const s of l.steps) if (s.type === 'esempio') {
      n++;
      expect(problemiEsempio(s as unknown as Record<string, unknown>, contestoBasi), `${l.id}: ${s.fen}`).toEqual([]);
    }
    expect(n).toBeGreaterThanOrEqual(15);
    expect(problemiDi(lezioni.find((l) => l.id === 'basi-matto')!, 'expect')).toEqual([]);
  });
  it('gli esercizi del modulo usano temi con puzzle e count non più alto', () => {
    for (const l of lezioni) expect(problemiDi(l, 'esercizi'), l.id).toEqual([]);
  });
  it('le regole speciali (arrocco, presa al varco, promozione) hanno la mossa speciale con il flag giusto', () => {
    // mossa speciale attesa per FEN: arrocco (flag k/q), presa al varco (flag e), promozione (pezzo indicato)
    const SPECIALI: Record<string, { mossa: string; flag?: string; promozione?: string }[]> = {
      '8/3k4/8/8/8/8/8/R3K2R w KQ - 0 1': [{ mossa: 'e1g1', flag: 'k' }, { mossa: 'e1c1', flag: 'q' }],
      'k7/8/4p3/3pP3/8/8/8/7K w - d6 0 1': [{ mossa: 'e5d6', flag: 'e' }],
      'k7/4P3/8/8/8/8/8/7K w - - 0 1': ['q', 'r', 'b', 'n'].map((p) => ({ mossa: `e7e8${p}`, promozione: p })),
    };
    const viste = new Set<string>();
    for (const l of lezioni) for (const s of l.steps) {
      const richieste = s.type === 'esempio' ? SPECIALI[s.fen!] : undefined;
      if (!richieste) continue;
      viste.add(s.fen!);
      for (const r of richieste) {
        expect(s.expect, `${s.fen} contiene ${r.mossa}`).toContain(r.mossa);
        const m = mossaSpeciale(s.fen!, r.mossa);
        expect(m, r.mossa).toBeDefined();
        if (r.flag) expect(m!.flags, r.mossa).toContain(r.flag);
        if (r.promozione) expect(m!.promotion, r.mossa).toBe(r.promozione);
      }
    }
    expect([...viste].sort()).toEqual(Object.keys(SPECIALI).sort());
  });
  it('«mosse-legali»: sulla casa d\'origine c\'è il pezzo che la lezione dichiara', () => {
    // pezzo (bianco) atteso per ogni esempio «mosse-legali», nell'ordine in cui compaiono nella lezione
    const PEZZI: Record<string, string[]> = {
      'basi-torre-alfiere': ['r', 'b'], 'basi-donna-re': ['q', 'k'], 'basi-cavallo': ['n'], 'basi-pedone': ['p', 'p'],
      'basi-arrocco': ['k', 'k'], 'basi-presa-al-varco': ['p'], 'basi-promozione': ['p'],
    };
    expect(pezziSbagliati(lezioni, PEZZI)).toEqual([]);
    expect(Object.keys(PEZZI).length).toBe(7);
    // prova con dati rotti: la torre dichiarata diventa cavallo, o la lezione non è in mappa
    expect(pezziSbagliati(lezioni, { ...PEZZI, 'basi-torre-alfiere': ['n', 'b'] })).not.toEqual([]);
    const { 'basi-cavallo': _tolta, ...senza } = PEZZI;
    expect(pezziSbagliati(lezioni, senza)).not.toEqual([]);
    const rotta = JSON.parse(JSON.stringify(lezioni)) as Lezione[];
    rotta.find((l) => l.id === 'basi-pedone')!.steps.find((s) => s.type === 'esempio')!.fen = 'k7/8/8/8/8/8/8/4K2R w - - 0 1';
    expect(pezziSbagliati(rotta, PEZZI)).not.toEqual([]);
  });
  it('matto, esempio 2: le case citate nel testo sono davvero controllate (g7, h7 dal re in g6; g8 dalla donna in b8, non dal re)', () => {
    const passo = esempi('basi-matto')[1]!;
    for (const c of ['g6', 'g7', 'h7', 'g8', 'b8', 'h8']) expect(passo.prompt, `il testo cita ${c}`).toContain(c);
    expect(problemiCase(passo)).toEqual([]);
    // dati rotti: re in f6 (non controlla h7), testo che non cita g8
    expect(problemiCase({ ...passo, fen: '7k/8/5K2/8/8/8/8/1Q6 w - - 0 1' })).not.toEqual([]);
    expect(problemiCase({ ...passo, prompt: passo.prompt!.replace('g8', 'f8') })).not.toEqual([]);
    expect(problemiCase({ ...passo, expect: ['b1a1'] })).not.toEqual([]);
  });
  it('arrocco impedito, esempio 2: il testo cita f1 e la torre che la attacca; con f1 attaccata non c\'è l\'arrocco', () => {
    const passo = esempi('basi-arrocco')[1]!;
    expect(problemiArroccoImpedito(passo)).toEqual([]);
    // dati rotti: torre nera lontana da f1, testo senza f1, expect con l'arrocco
    expect(problemiArroccoImpedito({ ...passo, fen: '4k3/8/8/8/7b/8/7r/4K2R w K - 0 1' })).not.toEqual([]);
    expect(problemiArroccoImpedito({ ...passo, prompt: passo.prompt!.replace('f1', 'f3') })).not.toEqual([]);
    expect(problemiArroccoImpedito({ ...passo, expect: ['e1d1', 'e1g1'] })).not.toEqual([]);
  });
  it('order è unico e va da 1 a 11', () => {
    expect(problemiOrdine(lezioni)).toEqual([]);
    expect(problemiOrdine(lezioni.map((l, i) => (i === 3 ? { ...l, order: 3 } : l)))).not.toEqual([]);
    expect(problemiOrdine(lezioni.map((l, i) => (i === 10 ? { ...l, order: 12 } : l)))).not.toEqual([]);
    expect(problemiOrdine(lezioni.slice(1))).not.toEqual([]);
  });
  it('versioneInstallata di team-chessjs coincide con node_modules/chess.js', () => {
    const installata = (JSON.parse(readFileSync(join(RADICE, 'node_modules/chess.js/package.json'), 'utf8')) as { version: string }).version;
    expect(fonti.find((f) => f.id === 'team-chessjs'), 'fonte team-chessjs').toBeDefined();
    expect(versioneNonCoincide(fonti, installata)).toBeNull();
    expect(versioneNonCoincide(fonti, '9.9.9')).not.toBeNull();
    expect(versioneNonCoincide(fonti.filter((f) => f.id !== 'team-chessjs'), installata)).not.toBeNull();
  });
  it('ogni src citato in data/manual (corso compreso) esiste in public/data/sources.json', () => {
    const ids = new Set(fonti.map((f) => f.id));
    const citati = new Set<string>();
    for (const p of jsonIn(join(RADICE, 'data/manual'))) citazioni(JSON.parse(readFileSync(p, 'utf8')), citati);
    expect(citati.has('team-chessjs') && citati.has('team-text')).toBe(true);
    expect([...citati].filter((c) => !ids.has(c))).toEqual([]);
    // dati rotti: un id che non è nel registro
    expect([...citazioni({ a: [{ src: 'inventata' }] })].filter((c) => !ids.has(c))).toEqual(['inventata']);
  });
  it('manifest di public/data: file, byte, SHA-256 e versioneDati coincidono con il disco', () => {
    const cartella = join(RADICE, 'public/data');
    const m = JSON.parse(readFileSync(join(cartella, 'manifest.json'), 'utf8')) as DataManifest;
    expect(problemiManifest(m, cartella)).toEqual([]);
    // dati rotti, in memoria: versione sbagliata, hash cambiato, file in meno
    expect(problemiManifest({ ...m, dataVersion: '0000000000000000' }, cartella)).not.toEqual([]);
    expect(problemiManifest({ ...m, files: m.files.map((f, i) => (i === 0 ? { ...f, sha256: 'a'.repeat(64) } : f)) }, cartella)).not.toEqual([]);
    expect(problemiManifest({ ...m, files: m.files.slice(1) }, cartella)).not.toEqual([]);
  });
  it('gli esercizi usano solo temi con il file dei puzzle', () => {
    const temi = lezioni.flatMap((l) => l.steps.filter((s) => s.type === 'esercizi').map((s) => s.theme!));
    expect(temi.length).toBeGreaterThan(0);
    for (const t of temi) expect(() => readFileSync(join(RADICE, `public/data/puzzles/t-${t}.json.gz`)), t).not.toThrow();
  });
});
