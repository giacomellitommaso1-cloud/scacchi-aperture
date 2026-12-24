// @vitest-environment node
// DATI DI PROVA SINTETICI: le risposte di /masters sono finte e inventate solo per provare la pipeline; nessuna richiesta di rete
// (il client riceve una `fetch` finta). I giocatori e le partite finte servono a provare che non si salva nessuna partita.
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../src/core/chess';
import { loadLexicon } from '../../src/core/explain';
import type { Evaluation, SourceRef } from '../../src/core/model';
import { registryFrom } from '../../src/core/model';
import { calcolaFattiPiano } from '../../src/core/plans';
import { INITIAL_FEN } from '../../src/core/repertoire';
import { fonteTeamText } from './bundle';
import { ErroreLimite } from './frequenze';
import type { ChiaveCandidata } from './grafo';
import { ClientHttp } from './http';
import {
  FonteMasters, SCHEDA_NON_DISPONIBILE, calcolaChiave, chiaviPerPiani, controllaFileMasters, costruisciFileMasters, costruisciFilePiani, costruisciScheda,
  attesaInterrompibile, codiceUscitaErrore, decidiPubblicazione, erroriFormatoPiani, posizioniDeiPiani, escludiIdDoppi, fonteMasters, posizioniDelCorso, fornitoreDaFile, leggiFileMasters, posizioneDaRisposta, scriviMastersGz, urlMasters, vociDaValutare,
} from './piani';
import type { ChiavePiano } from './piani';
import type { EsitoChiave } from './repertori';
import { jsonStabile, scriviSicuro } from './segreti';
import { ErroreTokenMancante, richiediToken } from './token';
import { ErroreTokenRifiutato } from './http';
import type { PlanRecord } from '../../src/core/model';

const TOKEN = 'lip_FINTO_PIANI_9Z';
const chiave = (uci: string[]): string => positionKey(uci.reduce((f, u) => applicaUci(f, u), INITIAL_FEN));

// Mondo finto: poche posizioni, tutto il resto = nessuna partita.
const MONDO: Record<string, { white: number; draws: number; black: number; moves: [string, number][] }> = {
  [chiave([])]: { white: 50, draws: 30, black: 20, moves: [['e2e4', 60], ['d2d4', 30]] },
  [chiave(['e2e4'])]: { white: 30, draws: 20, black: 10, moves: [['e7e5', 40], ['c7c5', 10]] },
};
const corpo = (m: { white: number; draws: number; black: number; moves: [string, number][] }): string => JSON.stringify({
  white: m.white, draws: m.draws, black: m.black,
  moves: m.moves.map(([uci, g]) => ({ uci, san: 'XX', averageRating: 2700, white: g, draws: 0, black: 0, game: null })),
  // Partite e giocatori finti: non devono finire in nessun file nostro.
  topGames: [{ id: 'PARTITAFINTA', white: { name: 'GiocatoreFinto', rating: 2800 }, black: { name: 'AltroFinto', rating: 2790 }, winner: 'white', year: 1999 }],
  opening: { eco: 'C20', name: 'NomeApertura' },
});

let dir = '';
let chiamate: { url: string; auth: string | null }[] = [];
let inVolo = 0;
let voloMax = 0;
let risposte429: number;
let attese: number[] = [];

const fetchFinta = ((input: string, init?: RequestInit): Promise<Response> => {
  inVolo++;
  voloMax = Math.max(voloMax, inVolo);
  const u = new URL(input);
  chiamate.push({ url: input, auth: new Headers(init?.headers).get('authorization') });
  return new Promise<Response>((ok) => {
    setTimeout(() => {
      inVolo--;
      if (risposte429 > 0) { risposte429--; ok(new Response('troppe', { status: 429 })); return; }
      const fen = u.searchParams.get('fen')!;
      const k = fen.split(' ').slice(0, 4).join(' ');
      ok(new Response(corpo(MONDO[k] ?? { white: 0, draws: 0, black: 0, moves: [] }), { status: 200 }));
    }, 1);
  });
}) as unknown as typeof fetch;

const client = (o: { soloCache?: boolean } = {}): ClientHttp => new ClientHttp({
  cartellaCache: dir, pausaMs: 0, token: () => TOKEN, fetchFn: fetchFinta, attendi: async (ms) => { attese.push(ms); }, soloCache: o.soloCache ?? false,
});

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'piani-'));
  chiamate = []; inVolo = 0; voloMax = 0; risposte429 = 0; attese = [];
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

const CHIAVE: ChiavePiano = { key: chiave([]), fen: INITIAL_FEN, nomi: ['Posizione di prova'], livelli: [2] };

describe('richiesta a /masters', () => {
  it('indirizzo: /masters con moves=20 e topGames=0, senza token', () => {
    const u = new URL(urlMasters(chiave([])));
    expect(u.origin + u.pathname).toBe('https://explorer.lichess.ovh/masters');
    expect(u.searchParams.get('moves')).toBe('20');
    expect(u.searchParams.get('topGames')).toBe('0');
    expect(u.searchParams.get('fen')).toBe(`${chiave([])} 0 1`);
    expect(urlMasters(chiave([]))).not.toMatch(/token|lip_/i);
  });

  it('risposta → solo conteggi; mossa illegale = errore', () => {
    expect(posizioneDaRisposta(corpo(MONDO[chiave([])]!), chiave([]))).toEqual({ games: 100, moves: [{ uci: 'e2e4', games: 60 }, { uci: 'd2d4', games: 30 }] });
    expect(() => posizioneDaRisposta(corpo({ white: 5, draws: 0, black: 0, moves: [['e2e5', 5]] }), chiave([]))).toThrow(/illegale/);
  });

  it('una richiesta alla volta, il token solo nell\'intestazione, ogni posizione una volta sola', async () => {
    const fonte = new FonteMasters({ client: client() });
    const r = await calcolaChiave(CHIAVE, fonte.stats);
    expect(r.esito.stato).toBe('completo');
    expect(voloMax).toBe(1);
    // radice, dopo e4, dopo e4 e5, dopo e4 c5, dopo d4
    expect(chiamate.map((c) => new URL(c.url).searchParams.get('fen')).sort()).toEqual([
      chiave([]), chiave(['d2d4']), chiave(['e2e4']), chiave(['e2e4', 'c7c5']), chiave(['e2e4', 'e7e5']),
    ].map((k) => `${k} 0 1`).sort());
    expect(new Set(chiamate.map((c) => c.url)).size).toBe(chiamate.length);
    expect(chiamate.every((c) => c.auth === `Bearer ${TOKEN}`)).toBe(true);
    expect(chiamate.every((c) => !c.url.includes(TOKEN))).toBe(true);
    expect(fonte.contatori).toMatchObject({ rete: 5, cache: 0, assenti: 0 });
  });

  it('ripresa dalla cache: la seconda corsa non fa richieste e dà gli stessi fatti', async () => {
    const a = await calcolaChiave(CHIAVE, new FonteMasters({ client: client() }).stats);
    const prima = chiamate.length;
    const f2 = new FonteMasters({ client: client() });
    const b = await calcolaChiave(CHIAVE, f2.stats);
    expect(chiamate.length).toBe(prima);
    expect(f2.contatori).toMatchObject({ rete: 0, cache: 5 });
    expect(JSON.stringify(b)).toBe(JSON.stringify(a));
    // Anche con --solo-cache (nessuna rete) il risultato è lo stesso.
    const f3 = new FonteMasters({ client: client({ soloCache: true }) });
    expect(JSON.stringify(await calcolaChiave(CHIAVE, f3.stats))).toBe(JSON.stringify(a));
    expect(f3.retrievedAt).toBe(f2.retrievedAt);
  });

  it('--solo-cache con la cache vuota: nessuna richiesta, dato non disponibile (incompleto), posizione tra le assenti', async () => {
    const fonte = new FonteMasters({ client: client({ soloCache: true }) });
    const r = await calcolaChiave(CHIAVE, fonte.stats);
    expect(r.esito).toEqual({ stato: 'incompleto', mancanti: [chiave([])] });
    expect(chiamate).toHaveLength(0);
    expect([...fonte.assenti]).toEqual([chiave([])]);
    expect(fonte.vista(chiave([]))).toBeUndefined();
  });

  it('cache a metà: i conteggi noti si usano, le mancanti sono elencate e non si chiedono in solo-cache', async () => {
    const f1 = new FonteMasters({ client: client(), limiteRete: 2 });
    await expect(calcolaChiave(CHIAVE, f1.stats)).rejects.toBeInstanceOf(ErroreLimite);
    expect(chiamate).toHaveLength(2);
    const f2 = new FonteMasters({ client: client({ soloCache: true }) });
    const r = await calcolaChiave(CHIAVE, f2.stats);
    expect(r.esito.stato).toBe('incompleto');
    expect(chiamate).toHaveLength(2);
    expect(f2.assenti.size).toBeGreaterThan(0);
  });

  it('su 429 attende almeno un minuto e poi riprova', async () => {
    risposte429 = 1;
    const fonte = new FonteMasters({ client: client() });
    await fonte.stats(chiave([]));
    expect(attese.some((ms) => ms >= 60_000)).toBe(true);
    expect(chiamate).toHaveLength(2);
    expect(fonte.contatori.rete).toBe(1);
  });

  it('il limite di richieste e l\'interruzione fermano prima della richiesta', async () => {
    const f = new FonteMasters({ client: client(), fermare: () => true });
    await expect(f.stats(chiave([]))).rejects.toMatchObject({ motivo: 'interrotto' });
    expect(chiamate).toHaveLength(0);
  });

  it('il token non è mai scritto: né in cache né nei file dei conteggi', async () => {
    const fonte = new FonteMasters({ client: client() });
    const r = await calcolaChiave(CHIAVE, fonte.stats);
    if (r.esito.stato !== 'completo') throw new Error('atteso completo');
    const posizioni = new Map(r.esito.fatti.posizioni.map((k) => [k, fonte.vista(k)!] as const));
    const { testo, buf } = scriviMastersGz(costruisciFileMasters({ chiavi: [{ key: CHIAVE.key, nomi: CHIAVE.nomi, esito: 'completo' }], posizioni, retrievedAt: fonte.retrievedAt! }));
    expect(testo).not.toContain(TOKEN);
    expect(gunzipSync(buf).toString('utf8')).not.toContain(TOKEN);
    const nelCache = readdirSync(join(dir, 'explorer.lichess.ovh')).map((n) => readFileSync(join(dir, 'explorer.lichess.ovh', n), 'utf8')).join('\n');
    expect(nelCache).not.toContain(TOKEN);
    expect(nelCache).toContain('/masters?fen='); // l'indirizzo senza token è nella cache
    // Se per errore il token finisse nel testo, la scrittura si rifiuta.
    expect(() => scriviSicuro(join(dir, 'x.json'), `{"a":"${TOKEN}"}`, { token: TOKEN })).toThrow();
  });
});

describe('file dei conteggi: solo conteggi, mai partite', () => {
  async function fileProva() {
    const fonte = new FonteMasters({ client: client() });
    const r = await calcolaChiave(CHIAVE, fonte.stats);
    if (r.esito.stato !== 'completo') throw new Error('atteso completo');
    const posizioni = new Map(r.esito.fatti.posizioni.map((k) => [k, fonte.vista(k)!] as const));
    return { fonte, r, file: costruisciFileMasters({ chiavi: [{ key: CHIAVE.key, nomi: CHIAVE.nomi, esito: 'completo' }], posizioni, retrievedAt: fonte.retrievedAt! }) };
  }

  it('nessuna partita, nessun giocatore, nessun nome: solo chiavi, partite per posizione e per mossa', async () => {
    const { file } = await fileProva();
    const testo = JSON.stringify(file);
    for (const vietato of ['PARTITAFINTA', 'GiocatoreFinto', 'AltroFinto', '"topGames":[', 'NomeApertura', 'averageRating', '"san"', '"game"', 'winner']) expect(testo).not.toContain(vietato);
    expect(Object.keys(file)).toEqual(['formatVersion', 'tipo', 'fonte', 'chiavi', 'posizioni']);
    expect(file.posizioni[chiave([])]).toEqual([100, [['e2e4', 60], ['d2d4', 30]]]);
    expect(file.posizioni[chiave(['d2d4'])]).toEqual([0, []]); // posizione vuota: dato noto, non assente
    expect(controllaFileMasters(file)).toEqual([]);
  });

  it('metadati di fonte: lichess-masters, data dello scaricamento, parametri; valida per il registro', async () => {
    const { file, fonte } = await fileProva();
    expect(file.fonte).toEqual(fonteMasters(fonte.retrievedAt!));
    expect(file.fonte).toMatchObject({ id: 'lichess-masters', kind: 'lichess-masters', url: 'https://explorer.lichess.ovh/masters', params: { moves: 20, topGames: 0 } });
    expect(file.fonte.retrievedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it('stessi dati, stessi byte; scrittura e rilettura; i fatti dal file sono quelli calcolati dalla cache', async () => {
    const { file, r } = await fileProva();
    const a = scriviMastersGz(file);
    const b = scriviMastersGz({ ...file, posizioni: Object.fromEntries(Object.entries(file.posizioni).reverse()) });
    expect(Buffer.compare(a.buf, b.buf)).toBe(0);
    const p = join(dir, 'masters.json.gz');
    writeFileSync(p, a.buf);
    const letto = leggiFileMasters(p);
    expect(jsonStabile(letto)).toBe(jsonStabile(file));
    const daFile = await calcolaFattiPiano(CHIAVE.fen, fornitoreDaFile(letto));
    expect(JSON.stringify(daFile)).toBe(JSON.stringify(r.esito));
  });

  it('unione con un file precedente: le chiavi vecchie restano, la data è la più vecchia', async () => {
    const { file } = await fileProva();
    const altra = costruisciFileMasters({ chiavi: [{ key: 'K2', nomi: ['Altra'], esito: 'poche-partite' }], posizioni: new Map([['K2', null]]), retrievedAt: '2020-01-01T00:00:00.000Z' }, file);
    expect(altra.chiavi.map((c) => c.key)).toEqual(['K2', CHIAVE.key].sort());
    expect(altra.posizioni['K2']).toEqual([0, []]);
    expect(altra.posizioni[chiave([])]).toEqual(file.posizioni[chiave([])]);
    expect(altra.fonte.retrievedAt).toBe(file.fonte.retrievedAt < '2020-01-01T00:00:00.000Z' ? file.fonte.retrievedAt : '2020-01-01T00:00:00.000Z');
  });

  it('un file rotto si rifiuta: somma delle mosse, mossa non valida, fonte sbagliata, gzip rovinato', async () => {
    const { file } = await fileProva();
    const rotto = JSON.parse(JSON.stringify(file)) as typeof file;
    rotto.posizioni[chiave([])] = [10, [['e2e4', 60]]];
    expect(controllaFileMasters(rotto).join(' ')).toMatch(/supera le partite/);
    rotto.posizioni[chiave([])] = [10, [['zz', 1]]];
    expect(controllaFileMasters(rotto).join(' ')).toMatch(/mossa non valida/);
    expect(controllaFileMasters({ ...file, fonte: { ...file.fonte, kind: 'lichess-explorer' } }).join(' ')).toMatch(/lichess-masters/);
    expect(controllaFileMasters({ ...file, tipo: 'altro' }).join(' ')).toMatch(/non è un file/);
    const p = join(dir, 'rovinato.json.gz');
    writeFileSync(p, Buffer.from('non gzip'));
    expect(() => leggiFileMasters(p)).toThrow(/rovinato/);
  });
});

// ---- Chiavi ------------------------------------------------------------------------------------------------------------------
describe('chiavi per i piani', () => {
  const cand: ChiaveCandidata[] = [
    { nome: 'London System', color: 'w', primaMossa: 'd2d4', linea: ['d2d4', 'd7d5', 'c1f4'] },
    { nome: 'Queen\'s Pawn Game: London', color: 'w', primaMossa: 'd2d4', linea: ['d2d4', 'd7d5', 'c1f4'] }, // stessa posizione
    { nome: 'Colle System', color: 'w', primaMossa: 'd2d4', linea: ['d2d4', 'd7d5', 'g1f3'] },
    { nome: 'Rara', color: 'w', primaMossa: 'a2a3', linea: ['a2a3', 'a7a6', 'b2b3'] },
    { nome: 'Famiglia', color: 'w', primaMossa: 'c2c4', linea: ['c2c4', 'e7e5', 'b1c3'] },
  ];
  const albero = (nome: string, stato: string): EsitoChiave => ({ id: nome, gruppo: { color: 'w', level: 2 }, nome, popolarita: 0.1, linea: [], esito: { stato } as EsitoChiave['esito'] });
  const alberi = new Map([[2 as const, [albero('London System', 'incompleto'), albero('Queen\'s Pawn Game: London', 'completo'), albero('Colle System', 'completo'), albero('Rara', 'non-idonea'), albero('Famiglia', 'non-calcolabile')]]]);

  it('esclude non idonei e non calcolabili; unisce i nomi della stessa posizione; ordine stabile', () => {
    const c = chiaviPerPiani({ alberi, candidate: cand, fenIniziale: INITIAL_FEN });
    expect(c.map((x) => x.nomi)).toEqual([...[['London System', 'Queen\'s Pawn Game: London'], ['Colle System']].sort((a, b) => (chiave2(a[0]!) < chiave2(b[0]!) ? -1 : 1))]);
    expect(c.every((x) => x.livelli.join() === '2')).toBe(true);
    expect(c[0]!.key).toBe(positionKey(c[0]!.fen));
  });
  const chiave2 = (nome: string): string => { const l = cand.find((x) => x.nome === nome)!.linea; return chiave(l); };

  it('le posizioni del corso citate dai Maestri restano anche se nessuna proposta le porta', () => {
    const fen = ['d2d4', 'g8f6'].reduce((f, u) => applicaUci(f, u), INITIAL_FEN);
    const lezione = (src: string) => ({ lessons: [{ id: 'l', steps: [{ type: 'concetto' }, { type: 'esempio', fen, src }] }] });
    const nomi = new Map([[positionKey(fen), ['Indian Defense']]]);
    const corso = posizioniDelCorso([lezione('lichess-masters'), lezione('team-chessjs')], nomi);
    expect(corso).toEqual([{ fen, nomi: ['Indian Defense'] }]);
    const c = chiaviPerPiani({ alberi, candidate: cand, fenIniziale: INITIAL_FEN, corso });
    expect(c.find((x) => x.key === positionKey(fen))).toMatchObject({ nomi: ['Indian Defense'], livelli: [] });
    expect(() => posizioniDelCorso([lezione('lichess-masters')], new Map())).toThrow(/senza|non ha un nome/);
  });

  it('solo-completi toglie gli alberi incompleti; la linea più corta di ogni chiave dà la posizione', () => {
    const c = chiaviPerPiani({ alberi, candidate: cand, fenIniziale: INITIAL_FEN, soloCompleti: true });
    expect(c.map((x) => x.key).sort()).toEqual([chiave(['d2d4', 'd7d5', 'c1f4']), chiave(['d2d4', 'd7d5', 'g1f3'])].sort());
  });

  it('con le famiglie aggiunge le chiavi candidate che sono famiglie, anche senza albero', () => {
    const c = chiaviPerPiani({ alberi, candidate: cand, fenIniziale: INITIAL_FEN, famiglie: new Set(['Famiglia']) });
    expect(c.some((x) => x.nomi.includes('Famiglia') && x.livelli.length === 0)).toBe(true);
  });

  it('una chiave senza linea nelle candidate è un errore', () => {
    expect(() => chiaviPerPiani({ alberi: new Map([[2 as const, [albero('Sconosciuta', 'completo')]]]), candidate: cand, fenIniziale: INITIAL_FEN })).toThrow(/senza linea/);
  });
});

// ---- Schede ------------------------------------------------------------------------------------------------------------------
describe('schede per l\'app: «Scheda non ancora disponibile» dove mancano i dati', () => {
  const MA = (uci: string[]): string => chiave(uci);
  const ev = (cp: number, depth = 30): Evaluation => ({ src: 'lichess-eval-archive', depth, multipv: 1, pvs: [{ moves: ['e2e4'], cp }] });
  const lessico = loadLexicon(JSON.parse(readFileSync(join(__dirname, '..', '..', 'data', 'manual', 'lessico-giudizi.json'), 'utf8')), { sources: registryFrom([fonteTeamText()]) });
  const fontiEval: SourceRef = { id: 'lichess-eval-archive', kind: 'lichess-eval-archive', url: 'https://database.lichess.org/', retrievedAt: '2026-12-18T00:00:00.000Z', version: 'prova', license: 'CC0', params: {} };

  // Catena lunga: 12 semimosse con >= 5% (il nodo a 12 semimosse esiste) e almeno 50 partite a ogni passo.
  const RUY = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5', 'a7a6', 'b5a4', 'g8f6', 'e1g1', 'f8e7', 'f1e1', 'b7b5'];
  const mondoLungo = (): Map<string, { games: number; moves: { uci: string; games: number }[] }> => {
    const m = new Map<string, { games: number; moves: { uci: string; games: number }[] }>();
    RUY.forEach((u, i) => m.set(MA(RUY.slice(0, i)), { games: 1000 - i, moves: [{ uci: u, games: 990 - i }] }));
    return m;
  };
  const fenRuy = RUY.reduce((f, u) => applicaUci(f, u), INITIAL_FEN);
  const CH: ChiavePiano = { key: MA([]), fen: INITIAL_FEN, nomi: ['Linea di prova'], livelli: [2] };

  async function fatti() {
    const m = mondoLungo();
    const r = await calcolaFattiPiano(INITIAL_FEN, (k) => m.get(k) ?? null);
    if (r.stato !== 'completo') throw new Error('atteso completo');
    return r.fatti;
  }

  it('con tutti i dati: scheda valida per il formato, testo dai modelli di frase, fonti nei metadati', async () => {
    const f = await fatti();
    expect(f.mainLineEnd).toBe(positionKey(fenRuy));
    const evals = new Map([[MA([]), ev(20)], [positionKey(fenRuy), ev(35)]]);
    const s = costruisciScheda(CH, f, evals, lessico);
    if (!s.ok) throw new Error(`attesa una scheda: ${s.motivo}`);
    expect(s.piano.id).toBe('piano-linea-di-prova');
    expect(s.piano.mainLine).toEqual(RUY);
    expect(s.piano.src).toEqual(['lichess-masters']);
    expect(s.piano.explanation.type).toBe('piano');
    expect(s.piano.explanation.src).toEqual(['lichess-eval-archive', 'lichess-masters']);
    const file = costruisciFilePiani([s.piano]);
    expect(erroriFormatoPiani(file, [fonteMasters('2026-12-20T00:00:00.000Z'), fontiEval, fonteTeamText()])).toEqual([]);
    // Senza la fonte dei Maestri nel registro il file non è valido (Regola n.1).
    expect(erroriFormatoPiani(file, [fontiEval, fonteTeamText()]).length).toBeGreaterThan(0);
  });

  it('senza la valutazione della chiave o della fine: «Scheda non ancora disponibile» con il motivo, mai un riempitivo', async () => {
    const f = await fatti();
    const senzaChiave = costruisciScheda(CH, f, new Map([[positionKey(fenRuy), ev(35)]]), lessico);
    expect(senzaChiave).toEqual({ ok: false, motivo: 'valutazione-chiave-mancante' });
    const senzaFine = costruisciScheda(CH, f, new Map([[MA([]), ev(20)]]), lessico);
    expect(senzaFine).toEqual({ ok: false, motivo: 'valutazione-fine-mancante' });
    const poco = costruisciScheda(CH, f, new Map([[MA([]), ev(20)], [positionKey(fenRuy), ev(35, 10)]]), lessico); // profondità sotto il minimo
    expect(poco).toEqual({ ok: false, motivo: 'valutazione-fine-mancante' });
    expect(SCHEDA_NON_DISPONIBILE).toBe('Scheda non ancora disponibile');
  });

  it('senza nodi a 12 semimosse (arrocco non calcolabile): scheda parziale, `castling: null` e gli altri fatti', async () => {
    const m = mondoLungo();
    m.delete(MA(RUY.slice(0, 9)));
    const r = await calcolaFattiPiano(INITIAL_FEN, (k) => m.get(k) ?? null);
    if (r.stato !== 'completo') throw new Error('atteso completo');
    expect(r.fatti.castling).toBeNull();
    const s = costruisciScheda(CH, r.fatti, new Map([[MA([]), ev(20)], [r.fatti.mainLineEnd, ev(20)]]), lessico);
    if (!s.ok) throw new Error(`attesa una scheda: ${s.motivo}`);
    expect(s.piano.castling).toBeNull();
    expect(s.piano.mainLine).toEqual(RUY.slice(0, 9));
    expect(erroriFormatoPiani(costruisciFilePiani([s.piano]), [fonteMasters('2026-12-20T00:00:00.000Z'), fontiEval, fonteTeamText()])).toEqual([]);
  });
});

describe('pubblicazione, id doppi, codici di uscita, attesa interrompibile', () => {
  const base = { pubblica: true, calcolate: 10, chiavi: 10, schede: 3, haConteggi: true };
  it('--pubblica: si scrive solo a ciclo concluso con schede; altrimenti rifiuto con messaggio e nessuna scrittura', () => {
    expect(decidiPubblicazione(base)).toEqual({ azione: 'scrivi' });
    expect(decidiPubblicazione({ ...base, pubblica: false })).toEqual({ azione: 'non-richiesta' });
    for (const stop of ['limite', 'interrotto'] as const) {
      const d = decidiPubblicazione({ ...base, stop, calcolate: 4 });
      expect(d.azione).toBe('rifiuta');
      if (d.azione === 'rifiuta') expect(d.messaggio).toMatch(new RegExp(`rifiutata.*${stop}.*4 chiavi su 10.*resta com'è`));
    }
    expect(decidiPubblicazione({ ...base, calcolate: 9 }).azione).toBe('rifiuta'); // senza stop ma incompleto
    const zero = decidiPubblicazione({ ...base, schede: 0 });
    expect(zero.azione === 'rifiuta' && /nessuna scheda.*resta com'è/.test(zero.messaggio)).toBe(true);
    expect(decidiPubblicazione({ ...base, haConteggi: false }).azione).toBe('rifiuta');
  });
  it('calo delle schede rispetto al pubblicato: rifiutato, salvo --accetta-calo', () => {
    const base = { pubblica: true, stop: undefined, calcolate: 2, chiavi: 2, schede: 1, haConteggi: true, pubblicate: 4 };
    const d = decidiPubblicazione(base);
    expect(d.azione === 'rifiuta' && /1 schede contro le 4 pubblicate.*--accetta-calo/.test(d.messaggio)).toBe(true);
    expect(decidiPubblicazione({ ...base, accettaCalo: true })).toEqual({ azione: 'scrivi' });
    expect(decidiPubblicazione({ ...base, schede: 4 })).toEqual({ azione: 'scrivi' });
  });
  it('id doppi: nessuna delle schede in conflitto si pubblica, con il motivo per chiave', () => {
    const p = (id: string, key: string): PlanRecord => ({ id, key }) as unknown as PlanRecord;
    const r = escludiIdDoppi([p('piano-a', 'k1'), p('piano-b', 'k2'), p('piano-a', 'k3')]);
    expect(r.piani.map((x) => x.key)).toEqual(['k2']);
    expect(r.scartati.map((x) => x.key)).toEqual(['k1', 'k3']);
    expect(r.scartati[0]!.motivo).toMatch(/id-doppio.*piano-a/);
    expect(escludiIdDoppi([p('piano-a', 'k1')]).scartati).toEqual([]);
  });
  it('id doppio con una scheda parziale: la completa tiene l\'id, la parziale prende il tratto', () => {
    const p = (key: string, castling: PlanRecord['castling']): PlanRecord => ({ id: 'piano-a', key, castling }) as PlanRecord;
    const r = escludiIdDoppi([p('k1 w', { w: 1, b: 0 }), p('k2 b', null)]);
    expect(r.piani.map((x) => x.id)).toEqual(['piano-a', 'piano-a-tratto-b']);
    expect(r.scartati).toEqual([]);
  });
  it('uscita 2 per token assente o rifiutato, 1 per il resto', () => {
    let errore: unknown;
    try { richiediToken({ env: {}, radice: dir }); } catch (e) { errore = e; }
    expect(errore).toBeInstanceOf(ErroreTokenMancante);
    expect(codiceUscitaErrore(errore)).toBe(2);
    expect(codiceUscitaErrore(new ErroreTokenRifiutato())).toBe(2);
    expect(codiceUscitaErrore(new Error('altro'))).toBe(1);
  });
  it('attesa interrompibile: attende per intero senza segnale, si ferma al segnale con ErroreLimite(interrotto)', async () => {
    const passi: number[] = [];
    const dormi = async (ms: number): Promise<void> => { passi.push(ms); };
    await attesaInterrompibile(() => false, 250, dormi)(60_000);
    expect(passi.reduce((a, b) => a + b, 0)).toBe(60_000);
    passi.length = 0;
    let n = 0;
    const attesa = attesaInterrompibile(() => n >= 3, 250, async (ms) => { passi.push(ms); n++; });
    await expect(attesa(60_000)).rejects.toMatchObject({ name: 'ErroreLimite', motivo: 'interrotto' });
    expect(passi).toHaveLength(3);
  });
});

describe('V1-023: pubblicazione con chiavi mancanti e posizioni dei piani', () => {
  it('decidiPubblicazione rifiuta se restano chiavi incomplete', () => {
    const base = { pubblica: true, stop: undefined, calcolate: 2, chiavi: 2, schede: 1, haConteggi: true };
    expect(decidiPubblicazione({ ...base, incomplete: 0 })).toEqual({ azione: 'scrivi' });
    expect(decidiPubblicazione({ ...base, incomplete: 1 }).azione).toBe('rifiuta');
  });
  it('posizioniDeiPiani: senza chiavi complete non ci sono posizioni', async () => {
    expect(await posizioniDeiPiani({ chiavi: [] } as never)).toEqual([]);
  });
});

describe('V1-023: conteggi salvati come riserva', () => {
  it('con --solo-cache e cache vuota si usa il file salvato, con la sua data; senza, il dato manca', async () => {
    const riserva = costruisciFileMasters({
      chiavi: [{ key: CHIAVE.key, nomi: CHIAVE.nomi, esito: 'completo' }],
      posizioni: new Map([[chiave([]), { games: 80, moves: [{ uci: 'e2e4', games: 80 }] }]]), retrievedAt: '2026-12-01T00:00:00.000Z',
    });
    const con = new FonteMasters({ client: client({ soloCache: true }), riserva });
    expect(await con.stats(chiave([]))).toEqual({ games: 80, moves: [{ uci: 'e2e4', games: 80 }] });
    expect(con.retrievedAt).toBe('2026-12-01T00:00:00.000Z');
    expect(await con.stats(chiave(['e2e4']))).toBeUndefined();
    expect(chiamate).toHaveLength(0);
  });
});

describe('vociDaValutare (data:piani --calcola)', () => {
  it('la chiave e la fine della linea senza valutazione usabile, senza ripetizioni, con 3 linee', () => {
    const esito = (key: string, mainLineEnd: string) => ({ chiave: { key }, esito: { stato: 'completo', fatti: { mainLineEnd } } }) as unknown as Parameters<typeof vociDaValutare>[0][number];
    const note = new Map([['a w - -', { src: 'S', depth: 30, multipv: 1, pvs: [{ cp: 1, moves: ['e2e4'] }] } as Evaluation]]);
    expect(vociDaValutare([esito('a w - -', 'c w - -'), esito('b w - -', 'c w - -')], note)).toEqual([
      { chiave: 'b w - -', gruppi: ['piani'], linee: 3, pesoC4: null }, { chiave: 'c w - -', gruppi: ['piani'], linee: 3, pesoC4: null },
    ]);
  });
});
