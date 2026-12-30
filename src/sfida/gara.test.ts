import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it, vi } from 'vitest';
import { casuale32, intero, mescola, pesato } from '../core/caso';
import { validateRun } from '../core/model';
import type { AlberoUnito, IndiceRepertori } from '../core/model/types';
import { GARE } from '../core/params';
import { createFsrsScheduler } from '../core/srs';
import { openStorage } from '../storage';
import type { Storage } from '../storage';
import { CAMPIONE_CASO, CAMPIONE_SEQUENZA, ITALIANA, SCOZZESE, sigla, unico } from './campione';
import { aperturePredefinite, avviaGara, BATTITO_MS, bozzaIn, categoria, FERMA_DOPO_MS, preparaGara, recuperaGara, stessoDuello } from './gara';
import type { OpzioniGara } from './gara';
import { codiceApertura, domandeDisponibili, sequenza } from './sequenza';
import { browserFinto } from './schede-finte';
import type { Sfida } from './sfida';
import { creaBotta } from './turni';

const tutte = (alberi: AlberoUnito[], seme: string) => [...sequenza(alberi, seme)];
/** A ogni domanda il giro non supera quello permesso, se ne restavano di permessi nella stessa apertura. */
function giriInOrdine(alberi: AlberoUnito[], seme: string): void {
  const carte = tutte(alberi, seme);
  carte.forEach((c, i) => {
    const G = Math.min(GARE.giroMax, 1 + Math.floor(i / GARE.domandePerGiro));
    if (c.giro <= G) return;
    const fatte = new Set(carte.slice(0, i).map((x) => x.cardId));
    const albero = alberi.find((a) => a.id === c.alberoId)!;
    const min = Math.min(...albero.nodes
      .filter((n) => n.my && Math.floor(n.ply / 2) + 1 > GARE.mosseApp && !fatte.has(`${albero.color}:${n.key}`))
      .map((n) => n.giro));
    expect(c.giro, `domanda ${i} di ${seme}`).toBe(min);
  });
}

describe('caso', () => {
  it('stesso seme, stessi numeri (campione salvato); estrazioni nei limiti', () => {
    const g = casuale32(1);
    expect([g(), g(), g()]).toEqual(CAMPIONE_CASO);
    const h = casuale32(7);
    for (let i = 0; i < 200; i++) expect(intero(h, 3)).toBeLessThan(3);
    for (let i = 0; i < 200; i++) expect(pesato([1, 1_000_000], h)).toBeGreaterThanOrEqual(0);
    expect(mescola([1, 2, 3, 4], casuale32(5)).sort()).toEqual([1, 2, 3, 4]);
  });
});

// Nell'ambiente c'è un solo motore di browser (Chromium, prova e2e): l'uguaglianza altrove si affida alle regole di qui.
describe('solo operazioni uguali su ogni motore', () => {
  it.each(['../core/caso.ts', 'sequenza.ts'])('%s: niente localeCompare, ordinamenti impliciti o funzioni approssimate', (file) => {
    const codice = readFileSync(join(__dirname, file), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
    expect(codice).not.toMatch(/localeCompare|\bIntl\b|\bDate\b|parseFloat|\*\*/);
    // Di `Math` solo ciò che dà lo stesso risultato ovunque.
    expect(codice).not.toMatch(/Math\.(?!(imul|floor|round|min|max)\b)/);
    expect(codice).not.toMatch(/\.(sort|toSorted)\(\s*\)/);
    expect(codice).not.toMatch(/(?<![\w.])\d*\.\d+/);
    // Ogni divisione è chiusa in un arrotondamento all'intero.
    for (const riga of codice.split('\n')) if (/[\w)\]] \/ [\w(]/.test(riga)) expect(riga).toContain('Math.floor(');
  });
});

describe('sequenza', () => {
  it('stesso seme, stessa sequenza (campione salvato); l\'ordine delle aperture non conta', () => {
    const a = tutte([ITALIANA, SCOZZESE], 'campione').map(sigla);
    expect(tutte([SCOZZESE, ITALIANA], 'campione').map(sigla)).toEqual(a);
    expect(a).toEqual(CAMPIONE_SEQUENZA);
    expect(new Set(Array.from({ length: 30 }, (_, i) => tutte([ITALIANA, SCOZZESE], `s${i}`).map(sigla).join()) ).size).toBeGreaterThan(1);
  });
  it('tutte le domande una volta sola, mai le mie prime due mosse, giri in ordine', () => {
    for (let s = 0; s < 50; s++) {
      const carte = tutte([ITALIANA, SCOZZESE], `s${s}`);
      expect(carte).toHaveLength(domandeDisponibili([ITALIANA, SCOZZESE]));
      expect(new Set(carte.map((c) => c.cardId)).size).toBe(carte.length);
      expect(carte.every((c) => c.mosse.length >= 4)).toBe(true);
      giriInOrdine([ITALIANA, SCOZZESE], `s${s}`);
    }
  });
  it('la posizione comune a due aperture si chiede una volta e accetta entrambe le mosse', () => {
    const comune = tutte([ITALIANA, SCOZZESE], 'x').filter((c) => c.mosse.join(' ') === 'e2e4 e7e5 g1f3 b8c6');
    expect(comune).toHaveLength(1);
    expect([...comune[0]!.accettate].sort()).toEqual(['d2d4', 'f1c4']);
  });
  it('nero: stessa regola; niente aperture = niente domande', () => {
    const nero = unico('n', [[1, 'e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5']], 'b');
    expect(tutte([nero], 's').map((c) => c.uci)).toEqual(['d5e4', 'c8f5']);
    expect(tutte([], 's')).toEqual([]);
  });
});

// Sui dati pubblicati, qualunque versione: solo proprietà che valgono sempre.
describe('dati pubblicati', () => {
  const leggi = <T>(nome: string): T => JSON.parse(gunzipSync(readFileSync(join(__dirname, '../../public/data/rep', nome))).toString('utf8')) as T;
  const indice = leggi<IndiceRepertori>('index.json.gz');
  const alberi = indice.trees.map((t) => leggi<{ tree: AlberoUnito }>(`${t.id}.json.gz`).tree);
  it('codici delle aperture tutti diversi', () => {
    expect(new Set(alberi.map((a) => codiceApertura(a.id))).size).toBe(alberi.length);
  });
  it('per ogni «Per cominciare» e per tutte: nessun doppione, tutte le domande, giri in ordine, mosse dalla radice', () => {
    const prime = aperturePredefinite(indice).map((id) => alberi.find((a) => a.id === id)!);
    expect(prime.length).toBeGreaterThan(0);
    for (const scelte of [...prime.map((a) => [a]), prime, alberi]) {
      const carte = tutte(scelte, 'dati');
      expect(carte).toHaveLength(domandeDisponibili(scelte));
      expect(new Set(carte.map((c) => c.cardId)).size).toBe(carte.length);
      if (scelte.length <= 3) giriInOrdine(scelte, 'dati');
    }
  }, 60_000);
});

// ---- Gare --------------------------------------------------------------------------------------
let n = 0;
const ora = new Date('2026-05-30T12:00:00Z');
async function archivio(): Promise<Storage> {
  const s = await openStorage({ factory: new IDBFactory(), name: `g${n++}`, now: () => ora });
  const f = createFsrsScheduler();
  const c = tutte([ITALIANA], 'x')[0]!;
  const { card, log } = f.review(f.newCard(c.cardId, c.uci, ora), 'good', ora);
  await s.recordReview(card, { cardId: c.cardId, ts: ora.toISOString(), rating: 3, answerUci: c.uci, correct: true, hintUsed: false, ms: 1, log });
  await s.puzzleAttempts.put({ id: crypto.randomUUID(), puzzleId: 'p', ts: ora.toISOString(), solved: true, firstTry: true, ms: 1 });
  return s;
}
const foto = async (s: Storage) => JSON.stringify([await s.cards.list({ includeDeleted: true }), await s.reviews.list(), await s.puzzleAttempts.list({ includeDeleted: true }), await s.profile.get()]);
const deposito = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};
/** Senza dati (`dati`) e con un'analisi finta (`conAnalisi`): `h2h3` a 30 dalla migliore (buona), `a2a3` a 330 (errore). */
const dati = { posizione: async () => null, confutazioni: async () => null };
const conAnalisi = {
  posizione: async () => ({ eval: { src: 's', depth: 20, multipv: 3, pvs: [{ moves: ['h7h6'], cp: 30 }, { moves: ['h2h3'], cp: 0 }, { moves: ['a2a3'], cp: -300 }] } }) as never,
  confutazioni: async () => null,
};
let t = 0;
const gara = (s: Storage, extra: Partial<OpzioniGara> = {}) => {
  t = 0;
  return avviaGara({
    regola: 'errore', minuti: 3, pronta: { alberi: [ITALIANA, SCOZZESE], seq: 'abc123' }, run: crypto.randomUUID(), seme: 'seme',
    storage: s, dati: conAnalisi, orologio: () => t, now: () => ora, ...extra,
  });
};
const domanda = (c: Sfida) => {
  const x = c.stato();
  if (x.fase !== 'domanda' || x.domanda.carta.tipo !== 'repertorio') throw new Error(x.fase);
  return x.domanda.carta;
};
const rispondi = async (c: Sfida, uci?: string) => {
  await c.rispondi(uci ?? domanda(c).uci);
  c.avanti();
};

describe('fino all\'errore', () => {
  it('la mossa buona fuori repertorio vale; il primo errore chiude; un Run; niente ripassi né puzzle toccati', async () => {
    const s = await archivio();
    const prima = await foto(s);
    const c = gara(s);
    await rispondi(c);
    await c.rispondi('h2h3');
    expect(c.stato()).toMatchObject({ fase: 'esito', esito: { risultato: 'equivalente' } });
    c.avanti();
    t = 4000;
    c.scatto();
    await Promise.all([c.rispondi('a2a3'), c.rispondi('a2a3')]);
    expect(c.stato()).toMatchObject({ fase: 'esito', ultima: true, esito: { risultato: 'sbagliata' } });
    // Salvato subito: chiudere l'app sulla spiegazione non perde il risultato.
    expect(await s.runs.count()).toBe(1);
    c.avanti();
    c.avanti();
    c.chiudi();
    await c.salvata();
    const x = c.stato();
    expect(x.fase === 'finita' && x.riepilogo).toMatchObject({ risposte: 3, giuste: 2, motivo: 'errore' });
    expect(x.restanteMs).toBeNull();
    const [run, ...altri] = await s.runs.list();
    expect(altri).toEqual([]);
    expect(run).toMatchObject({ game: 'errore', cat: categoria('errore', 0, ['aa', 'bb']), score: 2, total: 3, end: 'errore', seed: 'seme', seq: 'abc123', ms: 2000 });
    expect(validateRun(run)).toEqual([]);
    // Stesso istante per tutte: l'ordine di lettura non conta.
    expect((await s.answers.list({ kind: 'gara' })).map((a) => a.result).sort()).toEqual(['equivalente', 'giusta', 'sbagliata']);
    expect(await foto(s)).toBe(prima);
  });
  it('senza analisi: chiude la linea senza penalità; alla terza la gara finisce senza errori', async () => {
    const s = await archivio();
    const prima = await foto(s);
    const c = gara(s, { dati });
    const linee: number[] = [];
    for (let i = 0; i < GARE.maxSenzaAnalisi; i++) {
      linee.push(domanda(c).linea!);
      await c.rispondi('a2a3');
      expect(c.stato()).toMatchObject({ fase: 'esito', esito: { risultato: 'senza-analisi' } });
      c.avanti();
    }
    expect(new Set(linee).size).toBe(3);
    await c.salvata();
    const x = c.stato();
    expect(x.fase === 'finita' && x.riepilogo).toMatchObject({ risposte: 0, giuste: 0, errori: [], motivo: 'senza-analisi' });
    expect(await s.runs.list()).toMatchObject([{ score: 0, total: 0, end: 'chiusa' }]);
    expect(await foto(s)).toBe(prima);
  });
  it('tutte giuste: finisce a domande finite, anche con la mossa dell\'altra apertura', async () => {
    const s = await archivio();
    const c = gara(s);
    while (c.stato().fase !== 'finita') {
      const carta = domanda(c);
      await rispondi(c, carta.accettate!.at(-1));
    }
    await c.salvata();
    const quante = domandeDisponibili([ITALIANA, SCOZZESE]);
    expect(await s.runs.list()).toMatchObject([{ score: quante, total: quante, end: 'contenuti' }]);
  });
  it('uscita mentre si giudica: un Run solo, con anche quella risposta; senza risposte nessun Run', async () => {
    const s = await archivio();
    const c = gara(s);
    await rispondi(c);
    const p = c.rispondi('h2h3');
    c.chiudi();
    c.chiudi();
    await p;
    await c.salvata();
    expect(await s.runs.list()).toMatchObject([{ score: 2, total: 2, end: 'chiusa' }]);
    const vuota = gara(s);
    vuota.chiudi();
    await vuota.salvata();
    expect(await s.runs.count()).toBe(1);
  });
  it('app chiusa a metà: il Run si recupera dalla bozza, una volta sola', async () => {
    const s = await archivio();
    const scheda = browserFinto()();
    const bozza = bozzaIn(deposito(), { locks: scheda.locks });
    const run = crypto.randomUUID();
    const c = gara(s, { bozza, run });
    await rispondi(c);
    await rispondi(c);
    c.pausa();
    scheda.chiudi(); // l'app viene chiusa
    expect(await s.runs.count()).toBe(0);
    const copia = bozza.leggi()!;
    expect(await recuperaGara(s, bozza)).toMatchObject({ id: run, score: 2, total: 2, end: 'chiusa' });
    expect(await recuperaGara(s, bozza)).toBeNull();
    // Bozza rimasta dopo una scrittura già fatta: non se ne fa un altro.
    bozza.salva(copia);
    expect(await recuperaGara(s, bozza)).toBeNull();
    expect(await s.runs.count()).toBe(1);
    expect(bozza.leggi()).toBeNull();
  });
  it('a fine gara la bozza si toglie', async () => {
    const s = await archivio();
    const bozza = bozzaIn(deposito());
    const c = gara(s, { bozza });
    await rispondi(c, 'a2a3');
    await c.salvata();
    expect(bozza.leggi()).toBeNull();
    expect(await s.runs.count()).toBe(1);
  });
});

describe('gara in corso in un’altra scheda', () => {
  const finale = async (s: Storage) => (await s.runs.list()).map((r) => [r.score, r.total, r.end]);

  it('con `navigator.locks`: la bozza non si tocca e il punteggio finale resta', async () => {
    const s = await archivio();
    const dep = deposito(), scheda = browserFinto();
    const a = bozzaIn(dep, { locks: scheda().locks }), b = bozzaIn(dep, { locks: scheda().locks });
    const c = gara(s, { bozza: a, regola: 'tempo', minuti: 3 });
    await rispondi(c);
    expect(await recuperaGara(s, b)).toBeNull();
    expect(await s.runs.count()).toBe(0);
    expect(b.tutte()).toHaveLength(1);
    await rispondi(c);
    c.chiudi();
    await c.salvata();
    expect(await finale(s)).toEqual([[2, 2, 'chiusa']]);
    expect(b.leggi()).toBeNull();
  });
  it('senza `navigator.locks`: la salva il segno di attività; dopo il silenzio si recupera', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    try {
      const s = await archivio();
      const dep = deposito();
      let ora = 1_000_000;
      const scheda = () => bozzaIn(dep, { locks: null, now: () => ora });
      const c = gara(s, { bozza: scheda(), regola: 'tempo', minuti: 3 });
      await rispondi(c);
      // Gara lunga: il segno si rinnova da sé.
      for (let i = 0; i < 100; i++) { ora += BATTITO_MS; vi.advanceTimersByTime(BATTITO_MS); }
      expect(await recuperaGara(s, scheda())).toBeNull();
      expect(await s.runs.count()).toBe(0);
      // La scheda muore: niente più battiti.
      vi.clearAllTimers();
      ora += FERMA_DOPO_MS;
      expect(await recuperaGara(s, scheda())).toMatchObject({ score: 1 });
      expect(await finale(s)).toEqual([[1, 1, 'chiusa']]);
    } finally {
      vi.useRealTimers();
    }
  });
  it('dopo una scrittura fallita la gara non è più in corso: un’altra scheda la recupera', async () => {
    const s = await archivio();
    const dep = deposito(), scheda = browserFinto();
    const storage = { answers: s.answers, runs: { add: async (): Promise<never> => { throw new Error('disco pieno'); } } };
    const c = gara(s, { bozza: bozzaIn(dep, { locks: scheda().locks }), storage });
    await rispondi(c);
    c.chiudi();
    await c.salvata();
    expect(await recuperaGara(s, bozzaIn(dep, { locks: scheda().locks }))).toMatchObject({ score: 1 });
  });
});

describe('stesso invito', () => {
  it('con dati diversi non è la stessa gara', () => {
    const a = { game: 'duello' as const, cat: 'errore:x', seed: 's', seq: '111111' };
    expect(stessoDuello(a, { ...a })).toBe(true);
    expect(stessoDuello(a, { ...a, seq: '222222' })).toBe(false);
  });
});

describe('salvataggio della gara fallito', () => {
  const rotto = (s: Storage) => ({ answers: s.answers, runs: { add: async (): Promise<never> => { throw new Error('disco pieno'); } } });
  it('l’avviso arriva anche sullo stato finale, con un nuovo giro agli iscritti', async () => {
    const s = await archivio();
    const c = gara(s, { storage: rotto(s) });
    await rispondi(c);
    const visti: unknown[] = [];
    c.iscrivi((x) => visti.push(x.fase === 'finita' ? x.avviso : x.fase));
    c.chiudi();
    expect(visti).toEqual([undefined]);
    await c.salvata();
    expect(visti).toEqual([undefined, 'Risultato non salvato.']);
    expect(c.stato()).toMatchObject({ fase: 'finita', avviso: 'Risultato non salvato.' });
  });
  it('la gara dopo non sovrascrive la bozza non salvata: si recuperano entrambe', async () => {
    const s = await archivio();
    const bozza = bozzaIn(deposito());
    const [prima, seconda] = [crypto.randomUUID(), crypto.randomUUID()];
    for (const run of [prima, seconda]) {
      const c = gara(s, { bozza, run, storage: rotto(s) });
      await rispondi(c);
      c.chiudi();
      await c.salvata();
    }
    expect(bozza.tutte().map((r) => r.id)).toEqual([prima, seconda]);
    // Anche una gara salvata bene toglie solo la sua.
    const c = gara(s, { bozza });
    await rispondi(c, 'a2a3');
    await c.salvata();
    expect(bozza.tutte().map((r) => r.id)).toEqual([prima, seconda]);
    await recuperaGara(s, bozza);
    expect((await s.runs.list()).map((r) => r.id)).toEqual(expect.arrayContaining([prima, seconda]));
    expect(await s.runs.count()).toBe(3);
    expect(bozza.leggi()).toBeNull();
  });
});

describe('a tempo', () => {
  it('l\'errore non chiude; alla fine del tempo un Run', async () => {
    const s = await archivio();
    const prima = await foto(s);
    const c = gara(s, { regola: 'tempo', minuti: 1 });
    await rispondi(c, 'a2a3');
    await rispondi(c);
    for (let i = 0; i < 60_000; i += 1000) { t += 1000; c.scatto(); }
    await rispondi(c);
    await c.salvata();
    const x = c.stato();
    expect(x.fase === 'finita' && x.riepilogo).toMatchObject({ risposte: 3, giuste: 2, motivo: 'tempo' });
    expect(await s.runs.list()).toMatchObject([{ game: 'tempo', cat: categoria('tempo', 1, ['bb', 'aa']), score: 2, total: 3, end: 'tempo' }]);
    expect(await foto(s)).toBe(prima);
  });
});

describe('preparazione', () => {
  const indice = {
    formatVersion: 1, seq: '0a1b2c', trees: [],
    proposals: [{ treeId: 'bb', order: 1 }, { treeId: 'zz', order: 2 }, { treeId: 'aa', order: 1 }],
  } as unknown as IndiceRepertori;
  it('senza scelta prende «Per cominciare»; l\'apertura che manca si salta; senza indice = null', async () => {
    const d = { indiceRepertori: async () => indice, albero: async (id: string) => [ITALIANA, SCOZZESE].find((a) => a.id === id) ?? null };
    expect(await preparaGara(d)).toMatchObject({ seq: '0a1b2c', domande: domandeDisponibili([ITALIANA, SCOZZESE]) });
    expect((await preparaGara(d, ['aa', 'manca']))!.alberi).toEqual([ITALIANA]);
    expect(await preparaGara({ ...d, indiceRepertori: async () => null })).toBeNull();
  });
  it('categorie corte, anche con molte aperture', () => {
    expect(categoria('tempo', 3, 'puzzle')).toBe('tempo:3:puzzle');
    expect(categoria('errore', 0, ['aa', 'bb']).split('-')).toHaveLength(2);
    expect(categoria('errore', 0, Array.from({ length: 40 }, (_, i) => `apertura-${i}`)).length).toBeLessThan(30);
  });
});

describe('botta e risposta', () => {
  const botta = (d: typeof dati | typeof conAnalisi = conAnalisi) => creaBotta({ carte: sequenza([ITALIANA, SCOZZESE], 'seme'), dati: d });
  const gioca = async (b: ReturnType<typeof botta>, bene: boolean) => {
    const x = b.stato();
    if (x.fase !== 'domanda') throw new Error(x.fase);
    expect(await b.rispondi(bene ? x.carta.uci : 'a2a3')).toBe(true);
    b.avanti();
  };
  it('sbaglia il primo: il secondo risponde ancora e, se è giusto, vince', async () => {
    const b = botta();
    await gioca(b, false);
    expect(b.stato()).toMatchObject({ fase: 'domanda', turno: 1 });
    await gioca(b, true);
    expect(b.stato()).toEqual({ fase: 'finita', punti: [0, 1], vincitore: 1, motivo: 'errore' });
  });
  it('sbagliano tutti e due: si continua; poi sbaglia solo il secondo', async () => {
    const b = botta();
    await gioca(b, false);
    await gioca(b, false);
    expect(b.stato()).toMatchObject({ fase: 'domanda', turno: 0 });
    await gioca(b, true);
    await gioca(b, false);
    expect(b.stato()).toMatchObject({ fase: 'finita', vincitore: 0, punti: [1, 0] });
  });
  it('senza analisi: stesso giocatore, altra linea; alla terza nessun vincitore', async () => {
    const b = botta(dati);
    const linee: number[] = [];
    for (let i = 0; i < 3; i++) {
      const x = b.stato();
      if (x.fase !== 'domanda') throw new Error(x.fase);
      expect(x.turno).toBe(0);
      linee.push(x.carta.linea!);
      await gioca(b, false);
    }
    expect(new Set(linee).size).toBe(3);
    expect(b.stato()).toMatchObject({ fase: 'finita', vincitore: null, motivo: 'senza-analisi' });
  });
  it('doppio tocco e illegale ignorati; uscita', async () => {
    const b = botta();
    expect(await b.rispondi('a1a8')).toBe(false);
    const x = b.stato();
    if (x.fase !== 'domanda') throw new Error(x.fase);
    expect(await Promise.all([b.rispondi(x.carta.uci), b.rispondi(x.carta.uci)])).toEqual([true, false]);
    b.chiudi();
    expect(b.stato()).toMatchObject({ fase: 'finita', punti: [1, 0], vincitore: null, motivo: 'chiusa' });
  });
});
