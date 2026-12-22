// Sta fuori da src/core/model perché legge data/ e public/. Controlla il modulo Basi del corso (V1-053): lezioni valide, posizioni legali e ogni esempio verificato con chess.js.
// Convenzione di `expect` (UCI, DECISIONS V1-053): è l'elenco COMPLETO delle mosse giuste, cioè tutte e sole
//   scacco = le mosse legali che danno scacco; matto = quelle che danno matto; stallo = quelle che lasciano l'avversario in stallo;
//   mosse-legali = le mosse legali del pezzo che parte dalla casa d'origine comune a tutte le mosse di `expect` (almeno una);
//   materiale = le catture legali del pezzo di valore più alto (MATERIAL_VALUES).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { MATERIAL_VALUES } from '../../src/core/params';
import { registryFrom, validateCourseFile } from '../../src/core/model';
import type { DataManifest, SourceRef } from '../../src/core/model';
import { citazioni, confrontaManifest, descriviFile, elencaFile, versioneDati } from './bundle';

const RADICE = join(__dirname, '../..');
const DIR = join(RADICE, 'data/manual/corso');
const fonti = (JSON.parse(readFileSync(join(RADICE, 'public/data/sources.json'), 'utf8')) as { sources: SourceRef[] }).sources;
const ctx = { sources: registryFrom(fonti) };
const file = (n: string): unknown => JSON.parse(readFileSync(join(DIR, n), 'utf8'));
const nomi = readdirSync(DIR).filter((n) => /^basi-.*\.json$/.test(n)).sort();

type Passo = { type: string; fen?: string; expect?: string[]; check?: string; theme?: string; prompt?: string };
type Lezione = { id: string; status: string; module: string; order?: number; steps: Passo[] };
const lezioni = nomi.flatMap((n) => (file(n) as { lessons: Lezione[] }).lessons);

const uci = (m: string) => ({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
const comeUci = (m: { from: string; to: string; promotion?: string }) => m.from + m.to + (m.promotion ?? '');
const FILE_LETTERE = 'abcdefgh';

/** Problemi di legalità di una posizione (elenco vuoto = posizione legale). chess.js da solo non rifiuta un re sotto scacco quando tocca all'altro. */
function problemiPosizione(fen: string): string[] {
  const out: string[] = [];
  const [pezzi, lato, arrocchi, ep] = fen.split(' ');
  const righe = pezzi!.split('/');
  const sulla = (casa: string): string => {
    const riga = righe[8 - Number(casa[1])]!;
    let col = 0;
    for (const c of riga) {
      if (/\d/.test(c)) col += Number(c);
      else { if (col === FILE_LETTERE.indexOf(casa[0]!)) return c; col++; }
    }
    return '';
  };
  const conta = (c: string) => righe.slice().join('').split('').filter((x) => x === c).length;
  if (conta('K') !== 1 || conta('k') !== 1) out.push('serve esattamente un re per colore');
  for (const [p, q, r, b, n, colore] of [['P', 'Q', 'R', 'B', 'N', 'bianco'], ['p', 'q', 'r', 'b', 'n', 'nero']] as const) {
    if (conta(p) > 8) out.push(`più di 8 pedoni (${colore})`);
    const promossi = Math.max(0, conta(q) - 1) + Math.max(0, conta(r) - 2) + Math.max(0, conta(b) - 2) + Math.max(0, conta(n) - 2);
    if (conta(p) + promossi > 8) out.push(`pedoni più pezzi promossi oltre 8 (${colore})`);
  }
  if (righe[0]!.includes('P') || righe[0]!.includes('p') || righe[7]!.includes('P') || righe[7]!.includes('p')) out.push('pedone sulla prima o sull\'ottava traversa');
  const DIRITTI: [string, string, string, string, string][] = [
    ['K', 'K', 'R', 'e1', 'h1'], ['Q', 'K', 'R', 'e1', 'a1'], ['k', 'k', 'r', 'e8', 'h8'], ['q', 'k', 'r', 'e8', 'a8'],
  ];
  for (const [c, re, torre, casaRe, casaTorre] of DIRITTI) {
    if (arrocchi!.includes(c) && (sulla(casaRe) !== re || sulla(casaTorre) !== torre)) out.push(`diritto di arrocco ${c} senza re o torre al loro posto`);
  }
  if (ep !== '-') {
    const bianco = lato === 'w';
    const traversa = bianco ? '6' : '3';
    const arrivo = ep![0]! + (bianco ? '5' : '4');
    const partenza = ep![0]! + (bianco ? '7' : '2');
    if (ep![1] !== traversa) out.push('casa en passant sulla traversa sbagliata');
    else if (sulla(arrivo) !== (bianco ? 'p' : 'P')) out.push('en passant senza il pedone appena spinto');
    else if (sulla(ep!) !== '' || sulla(partenza) !== '') out.push('en passant con le case dietro il pedone non vuote');
  }
  let g: Chess;
  try { g = new Chess(fen); } catch { return [...out, 'FEN non valida per chess.js']; }
  const chiMuove = g.turn();
  const altro = chiMuove === 'w' ? 'b' : 'w';
  const reAltro = g.board().flat().find((x) => x && x.type === 'k' && x.color === altro);
  if (reAltro && g.isAttacked(reAltro.square, chiMuove)) out.push('il lato che non muove è sotto scacco');
  return out;
}

/** Mosse che `expect` deve contenere, secondo la convenzione di `check`. */
function attese(fen: string, check: string, origine?: string): string[] {
  const legali = new Chess(fen).moves({ verbose: true });
  const dopo = (m: (typeof legali)[number]) => { const g = new Chess(fen); g.move(m); return g; };
  switch (check) {
    case 'scacco': return legali.filter((m) => dopo(m).isCheck()).map(comeUci);
    case 'matto': return legali.filter((m) => dopo(m).isCheckmate()).map(comeUci);
    case 'stallo': return legali.filter((m) => dopo(m).isStalemate()).map(comeUci);
    case 'mosse-legali': return legali.filter((m) => m.from === origine).map(comeUci);
    case 'materiale': {
      const val = (m: (typeof legali)[number]) => MATERIAL_VALUES[m.captured as keyof typeof MATERIAL_VALUES];
      const prese = legali.filter((m) => m.captured);
      const max = Math.max(...prese.map(val));
      return prese.filter((m) => val(m) === max).map(comeUci);
    }
    default: throw new Error(`check sconosciuto: ${check}`);
  }
}
const ordina = (l: string[]) => [...l].sort();

/** Mossa speciale che un esempio di regola speciale deve contenere, per FEN. */
const SPECIALI: Record<string, { mossa: string; flag?: string; promozione?: string }[]> = {
  '8/3k4/8/8/8/8/8/R3K2R w KQ - 0 1': [{ mossa: 'e1g1', flag: 'k' }, { mossa: 'e1c1', flag: 'q' }],
  'k7/8/4p3/3pP3/8/8/8/7K w - d6 0 1': [{ mossa: 'e5d6', flag: 'e' }],
  'k7/4P3/8/8/8/8/8/7K w - - 0 1': ['q', 'r', 'b', 'n'].map((p) => ({ mossa: `e7e8${p}`, promozione: p })),
};

const esempi = (id: string): Passo[] => lezioni.find((l) => l.id === id)!.steps.filter((s) => s.type === 'esempio');
const attaccaDa = (g: Chess, da: string, casa: string, col: 'w' | 'b') => g.attackers(casa as never, col).includes(da as never);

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
  for (const c of ['g7', 'h7']) if (!attaccaDa(g, 'g6', c, 'w')) out.push(`il re in g6 non attacca ${c}`);
  if (attaccaDa(g, 'g6', 'g8', 'w')) out.push('il re in g6 attacca g8');
  const m = s.expect![0]!;
  if (m !== 'b1b8') return [...out, 'la mossa attesa non è la donna in b8'];
  g.move(uci(m));
  if (!g.isCheckmate()) out.push('Db8 non è matto');
  if (!attaccaDa(g, 'b8', 'g8', 'w')) out.push('la donna in b8 non attacca g8');
  if (!attaccaDa(g, 'b8', 'h8', 'w')) out.push('la donna in b8 non dà scacco a h8');
  return out;
}

/** Arrocco impedito: il testo cita f1 e f2, la torre nera attacca f1, l'arrocco non è tra le mosse attese né legali. */
function problemiArroccoImpedito(s: Passo): string[] {
  const out: string[] = [];
  for (const c of ['f1', 'f2']) if (!s.prompt!.includes(c)) out.push(`il testo non cita ${c}`);
  const g = new Chess(s.fen!);
  if (!attaccaDa(g, 'f2', 'f1', 'b')) out.push('la torre in f2 non attacca f1');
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
  it('ogni posizione degli esempi è legale', () => {
    for (const l of lezioni) for (const s of l.steps) if (s.type === 'esempio') expect(problemiPosizione(s.fen!), `${l.id}: ${s.fen}`).toEqual([]);
  });
  it('il controllo di legalità boccia le posizioni sbagliate della prima versione e accetta una buona', () => {
    expect(problemiPosizione('7k/8/5QK1/8/8/8/8/8 w - - 0 1')).toContain('il lato che non muove è sotto scacco');
    expect(problemiPosizione('7k/8/6K1/8/8/8/8/Q7 w - - 0 1')).toContain('il lato che non muove è sotto scacco');
    expect(problemiPosizione('k7/8/8/8/8/8/8/R3K2R w KQ - 0 1')).toContain('il lato che non muove è sotto scacco');
    expect(problemiPosizione('7k/8/5K2/8/8/8/8/6Q1 w - - 0 1')).toEqual([]);
    expect(problemiPosizione('4k3/8/8/8/8/8/8/8 w - - 0 1')).toContain('serve esattamente un re per colore');
    expect(problemiPosizione('k6P/8/8/8/8/8/8/7K w - - 0 1')).toContain("pedone sulla prima o sull'ottava traversa");
    expect(problemiPosizione('4k3/8/8/8/8/8/8/4K3 w KQ - 0 1')).not.toEqual([]);
    expect(problemiPosizione('k7/8/8/3pP3/8/8/8/7K w - d6 0 1')).toEqual([]);
    expect(problemiPosizione('k7/8/8/4P3/8/8/8/7K w - d6 0 1')).not.toEqual([]);
    // en passant: case dietro non vuote, traversa sbagliata
    expect(problemiPosizione('k7/8/3n4/3pP3/8/8/8/7K w - d6 0 1')).toContain('en passant con le case dietro il pedone non vuote');
    expect(problemiPosizione('k7/3n4/8/3pP3/8/8/8/7K w - d6 0 1')).toContain('en passant con le case dietro il pedone non vuote');
    expect(problemiPosizione('k7/8/8/3pP3/8/8/8/7K w - d3 0 1')).toContain('casa en passant sulla traversa sbagliata');
    expect(problemiPosizione('k7/8/8/3pP3/8/8/8/7K w - e6 0 1')).not.toEqual([]);
    // conteggio dei pezzi
    expect(problemiPosizione('k7/8/8/8/8/8/PPPPPPPP/K6P w - - 0 1')).toContain('più di 8 pedoni (bianco)');
    expect(problemiPosizione('k7/pppppppp/p7/8/8/8/8/7K w - - 0 1')).toContain('più di 8 pedoni (nero)');
    expect(problemiPosizione('k7/8/8/8/8/8/PPPPPPPP/QQK5 w - - 0 1')).toContain('pedoni più pezzi promossi oltre 8 (bianco)');
    expect(problemiPosizione('k7/8/8/8/8/8/PPPPPPP1/QK6 w - - 0 1')).toEqual([]);
    expect(problemiPosizione('k7/8/8/8/8/8/PPPPPP2/NNNNNK2 w - - 0 1')).toContain('pedoni più pezzi promossi oltre 8 (bianco)');
  });
  it('ogni esempio: expect è esattamente l\'insieme delle mosse legali che soddisfano il check', () => {
    let n = 0;
    for (const l of lezioni) for (const s of l.steps) {
      if (s.type !== 'esempio') continue;
      n++;
      const dove = `${l.id}: ${s.fen}`;
      expect(s.expect!.length, `${dove} expect vuoto`).toBeGreaterThan(0);
      const origine = s.check === 'mosse-legali' ? s.expect![0]!.slice(0, 2) : undefined;
      if (origine) for (const m of s.expect!) expect(m.slice(0, 2), `${dove} origine comune`).toBe(origine);
      expect(ordina(s.expect!), dove).toEqual(ordina(attese(s.fen!, s.check!, origine)));
    }
    expect(n).toBeGreaterThanOrEqual(15);
  });
  it('le regole speciali (arrocco, presa al varco, promozione) hanno la mossa speciale con il flag giusto', () => {
    const viste = new Set<string>();
    for (const l of lezioni) for (const s of l.steps) {
      const richieste = s.type === 'esempio' ? SPECIALI[s.fen!] : undefined;
      if (!richieste) continue;
      viste.add(s.fen!);
      for (const r of richieste) {
        expect(s.expect, `${s.fen} contiene ${r.mossa}`).toContain(r.mossa);
        const m = new Chess(s.fen!).move(uci(r.mossa));
        if (r.flag) expect(m.flags, r.mossa).toContain(r.flag);
        if (r.promozione) expect(m.promotion, r.mossa).toBe(r.promozione);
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
