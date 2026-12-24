// DATI DI PROVA SINTETICI: frequenze e valutazioni inventate solo per provare la pipeline (non sono dati scacchistici reali).
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../src/core/chess';
import type { Evaluation, LevelStats, SourceRef } from '../../src/core/model';
import { registryFrom } from '../../src/core/model';
import { loadLexicon } from '../../src/core/explain';
import type { TreeDataProvider } from '../../src/core/repertoire';
import { INITIAL_FEN, myMovesOf } from '../../src/core/repertoire';
import { fonteTeamText } from './bundle';
import { ClientHttp } from './http';
import type { ChiaveCandidata } from './grafo';
import {
  candidateProposte, controllaCalo, controllaUscita, richiediSupplemento, costruisciAlberiLivello, costruisciFileRepertorio, costruisciProposte, creaFornitoreLivello, criterioProposte, erroriFormato, fonteRepertori,
  mediaAlberi, pendentiAlberi, percorsoRelativo, riepilogoLivello, unisciRiepilogo, vociAlberi, valutazioniUsateDa,
} from './repertori';

const chiave = (uci: string[]): string => positionKey(uci.reduce((f, u) => applicaUci(f, u), INITIAL_FEN));
const stat = (games: number, mosse: [string, number][]): LevelStats => ({
  src: 'explorer-l2', games, white: games, draws: 0, black: 0,
  moves: mosse.map(([uci, g]) => ({ uci, games: g, white: g, draws: 0, black: 0 })), otherGames: games - mosse.reduce((a, [, g]) => a + g, 0),
});
const ev = (linee: [string, number][], depth = 30): Evaluation => ({ src: 'lichess-eval-archive', depth, multipv: linee.length, pvs: linee.map(([m, cp]) => ({ moves: [m], cp })) });

const LONDRA = ['d2d4', 'd7d5', 'c1f4'];
const COLLE = ['d2d4', 'd7d5', 'g1f3'];
const candidate: ChiaveCandidata[] = [
  { nome: 'London System', color: 'w', primaMossa: 'd2d4', linea: LONDRA },
  { nome: 'Colle System', color: 'w', primaMossa: 'd2d4', linea: COLLE },
  { nome: 'Mai Giocata', color: 'w', primaMossa: 'a2a3', linea: ['a2a3', 'a7a6', 'b2b3'] },
];

const dati = (conValutazioni = true): { stats: Map<string, LevelStats>; evals: Map<string, Evaluation> } => ({
  stats: new Map([
    [chiave([]), stat(10000, [['e2e4', 5000], ['d2d4', 3500]])],
    [chiave(['d2d4']), stat(1000, [['d7d5', 700], ['g8f6', 250]])],
    [chiave(['d2d4', 'd7d5']), stat(700, [['c1f4', 140], ['g1f3', 300]])],
    [chiave(LONDRA), stat(2000, [['g8f6', 1200]])],
    [chiave(COLLE), stat(2500, [['g8f6', 1500]])],
  ]),
  evals: new Map(conValutazioni ? [
    [chiave([]), ev([['e2e4', 30], ['d2d4', 25], ['g1f3', 0]])],
    [chiave(['d2d4']), ev([['d7d5', 25]])],
    [chiave(['d2d4', 'd7d5']), ev([['g1f3', 25], ['c1f4', 20], ['c2c4', 10]])],
    [chiave(['d2d4', 'g8f6']), ev([['g1f3', 30], ['c2c4', 28], ['c1f4', 20]])],
    [chiave(LONDRA), ev([['g8f6', 60]])],
    [chiave(COLLE), ev([['g8f6', -10]])],
    [chiave(['d2d4', 'g8f6', 'g1f3']), ev([['d7d5', 30]])],
    [chiave([...LONDRA, 'g8f6']), ev([['e2e3', 20], ['g1f3', 18], ['b1d2', 10]])],
    [chiave([...LONDRA, 'g8f6', 'e2e3']), ev([['e7e6', 15]])],
    [chiave([...COLLE, 'g8f6', 'c1f4']), ev([['e7e6', 15]])],
    [chiave([...COLLE, 'g8f6']), ev([['c1f4', 20], ['e2e3', 18], ['c2c4', 10]])],
  ] : []),
});

const fornitore = (d: ReturnType<typeof dati>): Pick<TreeDataProvider, 'stats' | 'valutazione' | 'nomi'> & { dati: TreeDataProvider; stats: TreeDataProvider['stats']; filtrata: () => boolean } => {
  const f: TreeDataProvider = { stats: (k) => d.stats.get(k) ?? stat(0, []), valutazione: (k) => d.evals.get(k), nomi: () => [] };
  return { ...f, dati: f, filtrata: () => false };
};

const lessico = loadLexicon(JSON.parse(readFileSync(join(__dirname, '..', '..', 'data', 'manual', 'lessico-giudizi.json'), 'utf8')), { sources: registryFrom([fonteTeamText()]) });

describe('alberi, proposte e criterio (fixture piccola)', () => {
  it('sceglie le chiavi prima, costruisce gli alberi con buildTree e li classifica', async () => {
    const al = await costruisciAlberiLivello({ level: 2, candidate, fenIniziale: INITIAL_FEN, fornitore: fornitore(dati()) });
    expect(al.scelte).toHaveLength(1);
    expect(al.scelte[0]!.chiavi.map((c) => c.nome)).toEqual(['Colle System', 'London System']); // popolarità decrescente
    expect(al.scelte[0]!.maiGiocate).toBe(0);
    expect(al.scelte[0]!.senzaDati).toBe(1); // 1.a3 non ha frequenze: non si inventa lo zero
    expect(al.alberi.map((a) => a.id)).toEqual(['w2-colle-system', 'w2-london-system']);
    expect(al.alberi.every((a) => a.esito.stato === 'completo')).toBe(true);
    expect(al.alberi.map((a) => a.keyGames)).toEqual([2500, 2000]); // partite nella posizione della chiave
  });

  it('file del livello: solo alberi completi, formato valido, stessi byte a ogni giro', async () => {
    const al = await costruisciAlberiLivello({ level: 2, candidate, fenIniziale: INITIAL_FEN, fornitore: fornitore(dati()) });
    const prop = costruisciProposte(al.alberi, { lessico, src: 'repertori-l2', pos: chiave([]) });
    expect(prop.proposals.length).toBeGreaterThanOrEqual(2);
    expect(candidateProposte(al.alberi)).toHaveLength(2);
    const file = costruisciFileRepertorio(2, al.alberi, prop.proposals);
    expect(file.trees.map((t) => t.id)).toEqual(['w2-colle-system', 'w2-london-system']);
    const derivata = fonteRepertori(2, { retrievedAt: '2026-12-18T00:00:00.000Z', frequenze: 'explorer-l2', valutazioni: ['lichess-eval-archive'], alberi: 2, completi: 2, parametri: {} });
    const freq: SourceRef = { id: 'explorer-l2', kind: 'lichess-explorer', url: 'https://explorer.lichess.ovh/lichess', retrievedAt: '2026-12-18T00:00:00.000Z', version: 'prova', license: 'x', params: {} };
    expect(erroriFormato(file, [derivata, freq])).toEqual([]);
    const al2 = await costruisciAlberiLivello({ level: 2, candidate: [...candidate].reverse(), fenIniziale: INITIAL_FEN, fornitore: fornitore(dati()) });
    const file2 = costruisciFileRepertorio(2, al2.alberi, costruisciProposte(al2.alberi, { lessico, src: 'repertori-l2', pos: chiave([]) }).proposals);
    expect(JSON.stringify(file2)).toBe(JSON.stringify(file));
  });

  it('criterio delle 2 proposte: il Bianco è soddisfatto; il Nero senza alberi dice il motivo', async () => {
    const al = await costruisciAlberiLivello({ level: 2, candidate, fenIniziale: INITIAL_FEN, fornitore: fornitore(dati()) });
    const prop = costruisciProposte(al.alberi, { lessico, src: 'repertori-l2', pos: chiave([]) });
    const c = criterioProposte(al.scelte, al.alberi, prop.proposals);
    expect(c.voci.find((v) => v.colore === 'w')?.soddisfatto).toBe(true);
    expect(c.soddisfatto).toBe(false);
    expect(c.motivi).toEqual(['colore b: 0 proposte, il minimo è 2']);
  });

  it('senza valutazioni gli alberi restano incompleti con il motivo e i pendenti; nessuna proposta, nessun albero nel file', async () => {
    const al = await costruisciAlberiLivello({ level: 2, candidate, fenIniziale: INITIAL_FEN, fornitore: fornitore(dati(false)) });
    expect(al.alberi.every((a) => a.esito.stato === 'incompleto')).toBe(true);
    const voci = vociAlberi(al.alberi);
    expect(voci[0]!.motivo).toMatch(/valutazioni da ottenere/);
    expect(pendentiAlberi(al.alberi).valutazioni.has(chiave([]))).toBe(true);
    const prop = costruisciProposte(al.alberi, { lessico, src: 'repertori-l2', pos: chiave([]) });
    expect(prop.proposals).toEqual([]);
    expect(costruisciFileRepertorio(2, al.alberi, prop.proposals).trees).toEqual([]);
    const c = criterioProposte(al.scelte, al.alberi, prop.proposals);
    expect(c.soddisfatto).toBe(false);
    expect(valutazioniUsateDa(al.alberi, new Map())).toEqual({});
  });

  it('una chiave migliore dell\'altra su ogni metrica: una proposta ha solo pro e l\'altra solo contro, entrambe entrano nel file senza testi inventati', async () => {
    const d = dati();
    d.evals.set(chiave(LONDRA), ev([['g8f6', -10]])); // meno solida e meno popolare del Colle
    d.evals.set(chiave(COLLE), ev([['g8f6', 60]]));
    const al = await costruisciAlberiLivello({ level: 2, candidate, fenIniziale: INITIAL_FEN, fornitore: fornitore(d) });
    const prop = costruisciProposte(al.alberi, { lessico, src: 'repertori-l2', pos: chiave([]) });
    expect(prop.senzaProOContro).toEqual([]);
    expect(prop.proposals.map((x) => [x.id, x.pros.length, x.cons.length])).toEqual([['prop:w2-colle-system', 2, 0], ['prop:w2-london-system', 0, 2]]);
    const derivata = fonteRepertori(2, { retrievedAt: '2026-12-18T00:00:00.000Z', frequenze: 'explorer-l2', valutazioni: ['lichess-eval-archive'], alberi: 2, completi: 2, parametri: {} });
    const freq: SourceRef = { id: 'explorer-l2', kind: 'lichess-explorer', url: 'https://explorer.lichess.ovh/lichess', retrievedAt: '2026-12-18T00:00:00.000Z', version: 'prova', license: 'x', params: {} };
    expect(erroriFormato(costruisciFileRepertorio(2, al.alberi, prop.proposals), [derivata, freq])).toEqual([]);
  });

  it('chiave non idonea (mossa fuori tolleranza): stato non-idonea con il motivo, fuori dai pendenti e dal file', async () => {
    const d = dati();
    d.evals.set(chiave(['d2d4', 'd7d5']), ev([['g1f3', 25], ['c2c4', 20], ['c1f4', -40]]));
    const al = await costruisciAlberiLivello({ level: 2, candidate, fenIniziale: INITIAL_FEN, fornitore: fornitore(d) });
    const londra = al.alberi.find((a) => a.nome === 'London System')!;
    expect(londra.esito.stato).toBe('non-idonea');
    expect(vociAlberi([londra])[0]!.motivo).toMatch(/mossa-fuori-tolleranza/);
    expect(pendentiAlberi([londra]).frequenze.size).toBe(0);
    expect(costruisciFileRepertorio(2, al.alberi, []).trees.map((t) => t.id)).toEqual(['w2-colle-system']);
  });

  it('riepilogo e stime: numeri veri dai soli alberi completi', async () => {
    const al = await costruisciAlberiLivello({ level: 2, candidate, fenIniziale: INITIAL_FEN, fornitore: fornitore(dati()) });
    const prop = costruisciProposte(al.alberi, { lessico, src: 'repertori-l2', pos: chiave([]) });
    const m = mediaAlberi(al.alberi.map((a) => a.esito.tree!));
    expect(m.alberi).toBe(2);
    expect(m.caricoTeoriaMedio).toBeGreaterThan(0);
    expect(mediaAlberi([])).toEqual({ alberi: 0, caricoTeoriaMedio: null, lineaPrincipaleMedia: null });
    const freq: SourceRef = { id: 'explorer-l2', kind: 'lichess-explorer', url: 'https://explorer.lichess.ovh/lichess', retrievedAt: '2026-12-18T00:00:00.000Z', version: 'prova', license: 'x', params: {} };
    const r = riepilogoLivello({
      al, prop, criterio: criterioProposte(al.scelte, al.alberi, prop.proposals), erroriFormato: [], fonteFrequenze: freq,
      fonteDerivata: fonteRepertori(2, { retrievedAt: freq.retrievedAt, frequenze: freq.id, valutazioni: [], alberi: 2, completi: 2, parametri: {} }),
      valutazioniUsate: valutazioniUsateDa(al.alberi, dati().evals), file: null,
    }) as { alberi: { totale: number; completi: number }; valutazioniUsate: Record<string, { profonditaMin: number }> };
    expect(r.alberi).toMatchObject({ totale: 2, completi: 2 });
    expect(r.valutazioniUsate['lichess-eval-archive']!.profonditaMin).toBe(30);
  });
});

describe('fornitore di un livello', () => {
  it('rifiuta un client che può fare richieste', () => {
    expect(() => creaFornitoreLivello(2, new ClientHttp(), new Map(), new Map(), '/non/esiste.json.gz')).toThrow(/solo-cache/);
  });
});

describe('uscita e riepilogo di data:repertori', () => {
  it('--uscita dentro public/ è rifiutata, fuori no', () => {
    const r = '/prog';
    expect(() => controllaUscita('/prog/public/data/rep', r)).toThrow(/public\//);
    expect(() => controllaUscita('/prog/public', r)).toThrow(/public\//);
    expect(() => controllaUscita('/prog/.cache/repertori', r)).not.toThrow();
    expect(() => controllaUscita('/prog/publicazione', r)).not.toThrow();
    expect(() => controllaUscita('/tmp/prova', r)).not.toThrow();
  });
  it('il percorso nel riepilogo è quello reale, relativo alla radice', () => {
    expect(percorsoRelativo('/prog', '/prog/.cache/prova/2.json.gz')).toBe('.cache/prova/2.json.gz');
    expect(percorsoRelativo('/prog', '/prog/public/data/rep/2.json.gz')).toBe('public/data/rep/2.json.gz');
  });
  it('con un solo livello il riepilogo unisce quelli già presenti', () => {
    const prec = { formatVersion: 1, passo: 'repertori', fonti: ['a', 'c'], dati: { livelli: { 2: { x: 1 }, 3: { x: 2 } }, livelliElaborati: [2, 3], livelliSaltati: [{ livello: 4, motivo: 'm' }, { livello: 5, motivo: 'vecchio' }] } };
    const u = unisciRiepilogo(prec, { fonti: ['b', 'a'], dati: { stato: 'nuovo', livelli: { 2: { x: 9 } }, livelliElaborati: [2], livelliSaltati: [{ livello: 5, motivo: 'nuovo' }] } });
    expect(u.fonti).toEqual(['a', 'b', 'c']);
    expect(u.dati['livelli']).toEqual({ 2: { x: 9 }, 3: { x: 2 } });
    expect(u.dati['livelliElaborati']).toEqual([2, 3]);
    expect(u.dati['livelliSaltati']).toEqual([{ livello: 4, motivo: 'm' }, { livello: 5, motivo: 'nuovo' }]);
    expect(u.dati['stato']).toBe('nuovo');
  });
  it('la fonte derivata annota che i conteggi includono gli alberi non pubblicati', () => {
    const f = fonteRepertori(2, { retrievedAt: '2026-12-18T00:00:00.000Z', frequenze: 'explorer-l2', valutazioni: [], alberi: 5, completi: 1, parametri: {} });
    expect(String(f.params?.['nota'])).toMatch(/non pubblicati/);
  });
  it('senza checkpoint il fornitore non ha una data (data:repertori salta il livello, niente orologio)', () => {
    const f = creaFornitoreLivello(2, new ClientHttp({ soloCache: true }), new Map(), new Map(), '/non/esiste.json.gz');
    expect(f.dataCheckpoint).toBeUndefined();
  });
  it('senza riepilogo precedente il risultato è quello nuovo', () => {
    const u = unisciRiepilogo(undefined, { fonti: ['a'], dati: { livelli: { 1: {} }, livelliSaltati: [] } });
    expect(u.dati['livelliElaborati']).toEqual([1]);
  });
});

describe('pendenti: data:grafo e data:repertori danno gli stessi numeri', () => {
  it('stessi alberi, stessi pendenti, con valutazioni e frequenze mancanti (mai un elenco vuoto per caso)', async () => {
    const d = dati();
    d.evals.delete(chiave(['d2d4', 'g8f6'])); // valutazione mancante dove devo muovere: gli alberi che ci passano restano incompleti
    d.stats.delete(chiave(COLLE)); // frequenza mancante (null): l'albero del Colle ha una frequenza da scaricare
    const dati2: TreeDataProvider = { stats: (k) => d.stats.get(k) ?? null, valutazione: (k) => d.evals.get(k), nomi: () => [] };
    const al = await costruisciAlberiLivello({ level: 2, candidate, fenIniziale: INITIAL_FEN, fornitore: { dati: dati2, stats: dati2.stats, filtrata: () => false } });
    expect(al.alberi.map((a) => a.esito.stato)).toEqual(['incompleto', 'incompleto']);
    // Funzione unica: la usano data:grafo (elenco da scaricare) e data:repertori (riepilogo).
    const pend = pendentiAlberi(al.alberi);
    expect(pend.frequenze.size).toBeGreaterThan(0);
    expect(pend.valutazioni.size).toBeGreaterThan(0);
    expect(pend.frequenze.has(chiave(COLLE))).toBe(true);
    expect(pend.valutazioni.has(chiave(['d2d4', 'g8f6']))).toBe(true);
    // Controllo indipendente dalla funzione: unione dei pendenti dei singoli alberi incompleti.
    const frequenze = new Set<string>(); const valutazioni = new Set<string>();
    for (const a of al.alberi) {
      for (const k of a.esito.pendenti.frequenze) frequenze.add(k);
      for (const [k] of a.esito.pendenti.valutazioni) valutazioni.add(k);
    }
    expect([...pend.frequenze].sort()).toEqual([...frequenze].sort());
    expect([...pend.valutazioni.keys()].sort()).toEqual([...valutazioni].sort());
    // Lo stesso numero finisce nel riepilogo di data:repertori.
    const prop = costruisciProposte(al.alberi, { lessico, src: 'repertori-l2', pos: chiave([]) });
    const freq: SourceRef = { id: 'explorer-l2', kind: 'lichess-explorer', url: 'https://explorer.lichess.ovh/lichess', retrievedAt: '2026-12-18T00:00:00.000Z', version: 'prova', license: 'x', params: {} };
    const r = riepilogoLivello({
      al, prop, criterio: criterioProposte(al.scelte, al.alberi, prop.proposals), erroriFormato: [], fonteFrequenze: freq,
      fonteDerivata: fonteRepertori(2, { retrievedAt: freq.retrievedAt, frequenze: freq.id, valutazioni: [], alberi: 2, completi: 0, parametri: {} }), valutazioniUsate: {}, file: null,
    }) as { pendenti: { valutazioni: number; frequenze: number } };
    expect(r.pendenti).toMatchObject({ valutazioni: pend.valutazioni.size, frequenze: pend.frequenze.size });
  });

  it('gli alberi non idonei non danno pendenti', async () => {
    const d = dati();
    d.evals.set(chiave(['d2d4', 'd7d5']), ev([['g1f3', 25], ['c2c4', 20], ['c1f4', -40]])); // Londra fuori tolleranza
    d.evals.delete(chiave(COLLE));
    const al = await costruisciAlberiLivello({ level: 2, candidate, fenIniziale: INITIAL_FEN, fornitore: fornitore(d) });
    expect(al.alberi.find((a) => a.nome === 'London System')!.esito.stato).toBe('non-idonea');
    const pend = pendentiAlberi(al.alberi);
    expect(pend.valutazioni.size).toBeGreaterThan(0); // quelle del Colle (incompleto)
    expect(pend.valutazioni.has(chiave(LONDRA))).toBe(false); // non quelle della Londra
  });

  // Protezione in più (non sostituisce i test sopra): i due script devono continuare a usare le funzioni comuni.
  it('data-grafo usa costruisciAlberiLivello e pendentiAlberi (nessun albero costruito a parte); data-repertori il riepilogo comune', () => {
    const src = readFileSync(join(__dirname, '..', 'data-grafo.ts'), 'utf8');
    expect(src).toMatch(/costruisciAlberiLivello\(/);
    expect(src).toMatch(/pendentiAlberi\(/);
    expect(src).not.toMatch(/buildTree\(/);
    const rep = readFileSync(join(__dirname, '..', 'data-repertori.ts'), 'utf8');
    expect(rep).toMatch(/costruisciAlberiLivello\(/);
    expect(rep).toMatch(/riepilogoLivello\(/);
    expect(rep).not.toMatch(/buildTree\(/);
  });
});

describe('protezione di ciò che è pubblicato', () => {
  const conCartella = (prova: (pubblicato: string, supplemento: string) => void): void => {
    const d = mkdtempSync(join(tmpdir(), 'calo-'));
    try {
      prova(join(d, '2.json.gz'), join(d, 'suppl.json.gz'));
    } finally {
      rmSync(d, { recursive: true, force: true });
    }
  };
  const file = (alberi: number, proposte: number): { trees: never[]; proposals: never[] } => ({ trees: Array(alberi).fill({}) as never[], proposals: Array(proposte).fill({}) as never[] });
  it('supplemento mancante: errore solo se il livello è già pubblicato e il calo non è accettato', () => conCartella((pubblicato, supplemento) => {
    expect(() => richiediSupplemento(2, false, pubblicato, supplemento)).not.toThrow();
    writeFileSync(pubblicato, 'x');
    expect(() => richiediSupplemento(2, false, pubblicato, supplemento)).toThrow(/frequenze-alberi-l2/);
    expect(() => richiediSupplemento(2, true, pubblicato, supplemento)).not.toThrow();
    writeFileSync(supplemento, 'x');
    expect(() => richiediSupplemento(2, false, pubblicato, supplemento)).not.toThrow();
  }));
  it('meno alberi o meno proposte del pubblicato: errore, salvo accettazione esplicita', () => conCartella((pubblicato) => {
    expect(() => controllaCalo(2, file(0, 0), false, pubblicato)).not.toThrow();
    writeFileSync(pubblicato, gzipSync(Buffer.from(JSON.stringify(file(3, 2)))));
    expect(() => controllaCalo(2, file(3, 2), false, pubblicato)).not.toThrow();
    expect(() => controllaCalo(2, file(4, 3), false, pubblicato)).not.toThrow();
    expect(() => controllaCalo(2, file(2, 2), false, pubblicato)).toThrow(/accetta-calo/);
    expect(() => controllaCalo(2, file(3, 1), false, pubblicato)).toThrow(/proposte 1 \(pubblicate 2\)/);
    expect(() => controllaCalo(2, file(0, 0), true, pubblicato)).not.toThrow();
  }));
});

// V1-073: riserve per identità. `d4 h6 Af4` ha le stesse mie mosse del Londra ed è più popolare, ma 1…h6 non entra nell'albero.
describe('riserve per identità delle mie mosse (V1-073)', () => {
  const rotta = (nome: string, mossa: string): ChiaveCandidata => ({ nome, color: 'w', primaMossa: 'd2d4', linea: ['d2d4', mossa, 'c1f4'] });
  const londra = candidate[0]!;
  const conRotte = (mosse: [string, number][], evals = true): ReturnType<typeof dati> => {
    const d = dati(evals);
    for (const [m, g] of mosse) d.stats.set(chiave(['d2d4', m]), stat(1000, [['c1f4', g]]));
    return d;
  };
  const costruisci = (c: ChiaveCandidata[], d: ReturnType<typeof dati>) => costruisciAlberiLivello({ level: 2, candidate: c, fenIniziale: INITIAL_FEN, fornitore: fornitore(d) });

  it('rappresentante non idonea: si usa la riserva, e il riepilogo la elenca', async () => {
    const al = await costruisci([londra, rotta('Rotta A', 'h7h6')], conRotte([['h7h6', 900]]));
    expect(al.scelte[0]!.chiavi.map((c) => [c.nome, c.riserve.map((r) => r.nome)])).toEqual([['Rotta A', ['London System']]]);
    expect(al.scelte[0]!.tolte).toEqual([{ nome: 'London System', invece: 'Rotta A' }]);
    expect(al.alberi.map((a) => [a.id, a.esito.stato, a.keyGames])).toEqual([['w2-london-system', 'completo', 2000]]);
    expect(al.riserve).toEqual([{
      colore: 'w', primaMossa: null, rappresentante: 'Rotta A', usata: 'London System',
      provate: [
        { nome: 'Rotta A', stato: 'non-idonea', motivo: expect.stringContaining('mossa-avversario-non-inclusa') },
        { nome: 'London System', stato: 'completo', motivo: null },
      ],
    }]);
  });

  const riepilogoDi = (al: Awaited<ReturnType<typeof costruisci>>) => {
    const prop = costruisciProposte(al.alberi, { lessico, src: 'repertori-l2', pos: chiave([]) });
    const freq: SourceRef = { id: 'explorer-l2', kind: 'lichess-explorer', url: 'https://explorer.lichess.ovh/lichess', retrievedAt: '2026-12-18T00:00:00.000Z', version: 'prova', license: 'x', params: {} };
    return riepilogoLivello({
      al, prop, criterio: criterioProposte(al.scelte, al.alberi, prop.proposals), erroriFormato: [], fonteFrequenze: freq,
      fonteDerivata: fonteRepertori(2, { retrievedAt: freq.retrievedAt, frequenze: freq.id, valutazioni: [], alberi: 1, completi: 1, parametri: {} }), valutazioniUsate: {}, file: null,
    }) as {
      chiaviScelte: { chiavi: { nome: string; popolarita: number; riservaDi?: string }[] }[];
      chiaviTolte: { gruppi: { elenco: { nome: string; invece: string }[] }[] };
      riserve: { elenco: unknown[] };
    };
  };

  it('riepilogo con riserva usata: è tra le chiavi scelte (con «riservaDi»), non tra le tolte; le altre restano tolte', async () => {
    const al = await costruisci([londra, rotta('Rotta A', 'h7h6'), rotta('Rotta B', 'a7a6')], conRotte([['h7h6', 900], ['a7a6', 1]]));
    const r = riepilogoDi(al);
    expect(r.chiaviScelte[0]!.chiavi).toEqual([{ nome: 'London System', popolarita: expect.any(Number), riservaDi: 'Rotta A' }]);
    expect(r.chiaviScelte[0]!.chiavi[0]!.popolarita).toBeCloseTo(al.scelte[0]!.chiavi[0]!.riserve[0]!.popolarita, 6);
    expect(r.chiaviTolte.gruppi[0]!.elenco).toEqual([{ nome: 'Rotta B', invece: 'Rotta A' }]);
    expect(r.riserve.elenco).toEqual(al.riserve);
  });

  it('riepilogo senza riserva utilizzabile: resta la rappresentante e le altre restano tolte', async () => {
    const al = await costruisci([rotta('Rotta A', 'h7h6'), rotta('Rotta B', 'a7a6')], conRotte([['h7h6', 900], ['a7a6', 800]]));
    const r = riepilogoDi(al);
    expect(r.chiaviScelte[0]!.chiavi).toEqual([{ nome: 'Rotta A', popolarita: expect.any(Number) }]);
    expect(r.chiaviTolte.gruppi[0]!.elenco).toEqual([{ nome: 'Rotta B', invece: 'Rotta A' }]);
  });

  it('al più 3 chiavi per identità: se nessuna è idonea resta l\'albero della rappresentante', async () => {
    const al = await costruisci(
      [londra, rotta('Rotta A', 'h7h6'), rotta('Rotta B', 'a7a6'), rotta('Rotta C', 'b7b6')],
      conRotte([['h7h6', 900], ['a7a6', 800], ['b7b6', 700]]),
    );
    expect(al.riserve[0]!.provate.map((p) => p.nome)).toEqual(['Rotta A', 'Rotta B', 'Rotta C']);
    expect(al.riserve[0]!.usata).toBeNull();
    expect(al.alberi.map((a) => [a.nome, a.esito.stato])).toEqual([['Rotta A', 'non-idonea']]);
  });

  it('rappresentante incompleta: si aspettano i dati, nessuna riserva', async () => {
    const al = await costruisci([londra, rotta('Rotta A', 'h7h6')], conRotte([['h7h6', 10]], false));
    expect(al.alberi.map((a) => [a.nome, a.esito.stato])).toEqual([['London System', 'incompleto']]);
    expect(al.riserve).toEqual([]);
  });
});

describe('le mie mosse delle candidate (dalla seconda: ply > 1)', () => {
  it('la prima mia mossa resta fuori, le successive ci sono', async () => {
    const al = await costruisciAlberiLivello({ level: 2, candidate, fenIniziale: INITIAL_FEN, fornitore: fornitore(dati()) });
    const [colle] = candidateProposte(al.alberi);
    const nodi = al.alberi[0]!.esito.tree!.nodes;
    expect(nodi.some((n) => n.ply === 0 && n.my !== undefined)).toBe(true);
    expect(colle!.myMoves!.length).toBeGreaterThan(0);
    expect(colle!.myMoves).toEqual(nodi.filter((n) => n.ply > 1 && n.my !== undefined).map((n) => ({ pos: n.key, uci: n.my!.uci, reach: n.reach })));
    expect(colle!.myMoves!.some((m) => m.pos === chiave([]))).toBe(false);
  });
  it('per il Nero la prima mossa è a ply 1 e resta fuori', () => {
    const nodo = (ply: number, key: string) => ({ key, ply, reach: 1, my: { uci: 'e7e5', rule: 'migliore' as const } });
    expect(myMovesOf([nodo(1, 'prima'), nodo(3, 'seconda')]).map((m) => m.pos)).toEqual(['seconda']);
  });
});
