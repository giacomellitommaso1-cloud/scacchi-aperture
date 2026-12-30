import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { beforeAll, describe, expect, it } from 'vitest';
import { casuale32, intero } from '../core/caso';
import { validateRun } from '../core/model';
import { fnv1a32 } from '../core/model/bucket';
import type { AlberoUnito, IndiceRepertori } from '../core/model/types';
import { DUELLO } from '../core/params';
import { openStorage } from '../storage';
import type { Storage } from '../storage';
import { caricaLingua, testo } from '../testi';
import { ITALIANA, SCOZZESE } from './campione';
import { avviaGara, bozzaIn, preparaGara } from './gara';
import { apriDuello, avviaDuello, condivisioneDuello, leggiDuello, linkDuello, scriviDuello, TESTI_DUELLO } from './link';
import { browserFinto } from './schede-finte';
import type { Duello, InvitoDuello } from './link';
import { codiceApertura, domandeDisponibili } from './sequenza';
import type { Sfida } from './sfida';

const APP = { aperture: ['aa', 'bb', 'cc'], seq: '9f3a1c' };
const D: Duello = { seq: '9f3a1c', minuti: 0, aperture: ['aa', 'bb'], seme: 'x8w2kq4m', punti: 3 };
const CODICE = scriviDuello(D)!;
/** Un link con il controllo giusto ma il contenuto scelto da noi: è ciò che farebbe chi lo altera apposta. */
const firma = (corpo: string) => `${corpo}.${(fnv1a32(corpo) & 0xffff).toString(16).padStart(4, '0')}`;
const cod = codiceApertura('aa');
const esito = (x: unknown) => leggiDuello(x, APP).esito;

describe('scrivere e leggere il link', () => {
  it('andata e ritorno: codice, percorso e link intero; nel link solo i sei campi e il controllo', () => {
    for (const x of [CODICE, `#/duello/${CODICE}`, ` ${linkDuello(CODICE, 'https://esempio.invalid/app/?a=1#/oggi')}\n`]) {
      const letto = leggiDuello(x, APP);
      expect(letto).toMatchObject({ esito: 'ok', confronto: true });
      expect(letto.esito === 'ok' && { ...letto.duello, aperture: [...letto.duello.aperture].sort() }).toEqual(D);
    }
    expect(linkDuello(CODICE, 'https://esempio.invalid/app/?a=1#/oggi')).toBe(`https://esempio.invalid/app/#/duello/${CODICE}`);
    expect(CODICE).toMatch(/^1\.9f3a1c\.0\.[0-9a-z]{3}-[0-9a-z]{3}\.x8w2kq4m\.3\.[0-9a-f]{4}$/);
    // L'ordine e i doppioni delle aperture non cambiano il link.
    expect(scriviDuello({ ...D, aperture: ['bb', 'aa', 'bb'] })).toBe(CODICE);
  });
  it('rovinato o tagliato: ogni taglio, da una parte o dall’altra, è «incompleto»', () => {
    for (let i = 0; i < CODICE.length; i++) {
      expect(esito(CODICE.slice(0, i)), CODICE.slice(0, i)).toBe('incompleto');
      expect(esito(CODICE.slice(i + 1)), CODICE.slice(i + 1)).toBe('incompleto');
    }
    expect(esito(CODICE.replace('.3.', '.9.'))).toBe('incompleto');
    expect(esito(`${CODICE}x`)).toBe('incompleto');
  });
  it('formato nuovo o apertura sconosciuta: «app più recente»', () => {
    expect(esito(firma(`2.9f3a1c.0.${cod}.seme.3`))).toBe('app-nuova');
    expect(esito(firma('2.qualcosa-di-nuovo'))).toBe('app-nuova');
    expect(esito(scriviDuello({ ...D, aperture: ['aa', 'mai-vista'] }))).toBe('app-nuova');
  });
  it('seq diverso: si gioca, senza confronto', () => {
    expect(leggiDuello(CODICE, { ...APP, seq: '000000' })).toMatchObject({ esito: 'ok', confronto: false });
    expect(leggiDuello(CODICE, { aperture: APP.aperture })).toMatchObject({ esito: 'ok', confronto: false });
  });
  it('alterato apposta, con il controllo rifatto: non si scopre, purché i valori siano possibili', () => {
    expect(leggiDuello(firma(`1.9f3a1c.0.${cod}.seme.12`), APP)).toMatchObject({ esito: 'ok', duello: { punti: 12 } });
  });
  it('numeri assurdi e campi sbagliati, anche con il controllo giusto', () => {
    for (const corpo of [
      `1.9f3a1c.2.${cod}.seme.3`, `1.9f3a1c.99.${cod}.seme.3`, `1.9f3a1c.-1.${cod}.seme.3`, `1.9f3a1c.0.${cod}.seme.${DUELLO.puntiMax + 1}`,
      `1.9f3a1c.0.${cod}.seme.99999999`, `1.9f3a1c.0.${cod}.seme.-3`, `1.9f3a1c.0.${cod}.seme.3.5`, `1.9f3a1c.0.${cod}.seme.1e3`,
      `1.9f3a1c.0.${cod}.seme.007`, `1.9f3a1c.0.${cod}..3`, `1.9f3a1c.0..seme.3`, `1.zzz.0.${cod}.seme.3`, `1.9f3a1c.0.${cod}-${cod}.seme.3`,
      `1.9f3a1c.0.${cod}.${'a'.repeat(17)}.3`, `1.9f3a1c.0.${cod}.<b>.3`, `0.9f3a1c.0.${cod}.seme.3`,
      `1.9f3a1c.0.${Array(60).fill(cod).join('-')}.seme.3`,
    ]) expect(esito(firma(corpo)), corpo).toBe('incompleto');
    for (const x of [undefined, null, 3, {}, [], '', '#/duello/', 'x'.repeat(100_000)]) expect(esito(x)).toBe('incompleto');
  });
  it('1.000 testi casuali: mai eccezioni, mai un duello impossibile', () => {
    const g = casuale32(2026);
    const lettere = `0123456789abcdefghijklmnopqrstuvwxyz.....---#/ <>%é`;
    const pezzi = ['1', '2', '9f3a1c', '0', '3', cod, codiceApertura('bb'), 'seme', '12', '99999', '', '-', '<', 'zzzz'];
    const conta = { ok: 0, incompleto: 0, 'app-nuova': 0 };
    for (let i = 0; i < 1000; i++) {
      // Metà rumore, metà pezzi plausibili con il controllo giusto, così si arriva anche in fondo alla lettura.
      const x = i % 2
        ? Array.from({ length: intero(g, 260) }, () => lettere[intero(g, lettere.length)]).join('')
        : firma(i % 4
          ? Array.from({ length: 1 + intero(g, 8) }, () => pezzi[intero(g, pezzi.length)]).join('.')
          : `1.9f3a1c.${pezzi[intero(g, 5)]}.${pezzi[5 + intero(g, 2)]}.seme.${pezzi[8 + intero(g, 2)]}`);
      const letto = leggiDuello(x, APP);
      conta[letto.esito]++;
      if (letto.esito !== 'ok') continue;
      expect([0, 1, 3, 5]).toContain(letto.duello.minuti);
      expect(Number.isInteger(letto.duello.punti) && letto.duello.punti >= 0 && letto.duello.punti <= DUELLO.puntiMax).toBe(true);
      expect(letto.duello.aperture.length).toBeGreaterThan(0);
      expect(letto.duello.aperture.every((a) => APP.aperture.includes(a))).toBe(true);
    }
    expect(conta.ok).toBeGreaterThan(0);
    expect(conta['app-nuova']).toBeGreaterThan(0);
  });
  it('non scrive un link che non si potrebbe leggere', () => {
    for (const d of [
      { ...D, punti: -1 }, { ...D, punti: 1.5 }, { ...D, punti: NaN }, { ...D, punti: DUELLO.puntiMax + 1 }, { ...D, minuti: 2 },
      { ...D, seq: '' }, { ...D, seme: 'Mario Rossi' }, { ...D, aperture: [] }, { ...D, aperture: Array.from({ length: 60 }, (_, i) => `a${i}`) },
    ]) expect(scriviDuello(d)).toBeNull();
  });
  it('il testo da condividere e le frasi degli esiti vengono da `src/testi`', async () => {
    await caricaLingua('it');
    expect(condivisioneDuello(CODICE, 3, 'https://esempio.invalid/')).toEqual({ text: testo('duello.testo', { n: 3 }), url: `https://esempio.invalid/#/duello/${CODICE}` });
    for (const k of Object.values(TESTI_DUELLO)) expect(testo(k)).not.toBe('');
  });
});

// ---- Due dispositivi ----------------------------------------------------------------------------
const INDICE = { formatVersion: 1, seq: '9f3a1c', trees: [{ id: 'aa' }, { id: 'bb' }], proposals: [] } as unknown as IndiceRepertori;
const fintiDati = (alberi: AlberoUnito[] = [ITALIANA, SCOZZESE], indice: IndiceRepertori | null = INDICE) => ({
  indiceRepertori: async () => indice,
  albero: async (id: string) => alberi.find((a) => a.id === id) ?? null,
  posizione: async () => null,
  confutazioni: async () => null,
});
let n = 0;
const archivio = (): Promise<Storage> => openStorage({ factory: new IDBFactory(), name: `duello${n++}` });
const deposito = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};
const opzioni = (s: Storage) => ({ storage: s, dati: fintiDati(), run: crypto.randomUUID(), orologio: () => 0 });
const ok = (x: InvitoDuello) => {
  if (x.esito !== 'ok') throw new Error(x.esito);
  return x;
};
/** Gioca `quante` risposte giuste (o fino in fondo) e restituisce le domande viste. */
async function gioca(c: Sfida, quante = Infinity): Promise<string[]> {
  const viste: string[] = [];
  for (let i = 0; i < quante; i++) {
    const x = c.stato();
    if (x.fase !== 'domanda' || x.domanda.carta.tipo !== 'repertorio') break;
    viste.push(`${x.domanda.fen} ${x.domanda.carta.uci} ${x.domanda.carta.mosse.join(' ')}`);
    await c.rispondi(x.domanda.carta.uci);
    c.avanti();
  }
  c.chiudi();
  await c.salvata();
  return viste;
}
let link: string;
let domandeInvito: string[];
beforeAll(async () => {
  // Chi invita: gioca con il suo seme e scrive il link con i suoi punti.
  const s = await archivio();
  const pronta = (await preparaGara(fintiDati(), ['bb', 'aa']))!;
  const c = avviaGara({ ...opzioni(s), regola: 'errore', minuti: 0, pronta, duello: {} });
  domandeInvito = await gioca(c);
  const [run] = await s.runs.list();
  expect(run!.game).toBe('duello');
  link = linkDuello(scriviDuello({ seq: run!.seq!, minuti: 0, aperture: ['bb', 'aa'], seme: run!.seed!, punti: run!.score })!, 'https://esempio.invalid/');
});

describe('due dispositivi, stesso link', () => {
  it('stesse domande, nello stesso ordine di chi ha invitato; il confronto si salva', async () => {
    for (let i = 0; i < 2; i++) {
      const s = await archivio();
      const invito = ok(await apriDuello({ link, dati: fintiDati(i ? [SCOZZESE, ITALIANA] : undefined), storage: s }));
      expect(invito).toMatchObject({ confronto: true, giocato: null, duello: { punti: domandeInvito.length } });
      expect(await s.runs.count()).toBe(0); // la gara non parte da sola
      expect(await gioca(avviaDuello(invito, opzioni(s)))).toEqual(domandeInvito);
      const [run, ...altri] = await s.runs.list();
      expect(altri).toEqual([]);
      expect(run).toMatchObject({ game: 'duello', score: domandeInvito.length, rival: domandeInvito.length });
      expect(validateRun(run)).toEqual([]);
    }
  });
  it('aperto due volte: si vede il primo risultato, rigiocare non salva un’altra gara', async () => {
    const s = await archivio();
    const apri = async () => ok(await apriDuello({ link, dati: fintiDati(), storage: s }));
    await gioca(avviaDuello(await apri(), opzioni(s)), 2);
    const secondo = await apri();
    expect(secondo.giocato).toMatchObject({ score: 2 });
    expect(await gioca(avviaDuello(secondo, opzioni(s)))).toEqual(domandeInvito);
    expect(await s.runs.list()).toMatchObject([{ score: 2 }]);
  });
  it('due schede aperte prima di giocare: una gara sola, anche passando dalla bozza', async () => {
    const s = await archivio();
    const dep = deposito(), scheda = browserFinto();
    const prima = scheda();
    const bozza = bozzaIn(dep, { locks: scheda().locks });
    const apri = async () => ok(await apriDuello({ link, dati: fintiDati(), storage: s }));
    const [a, b] = [await apri(), await apri()];
    // La prima viene chiusa a metà: resta solo la bozza.
    const uno = avviaDuello(a, { ...opzioni(s), bozza: bozzaIn(dep, { locks: prima.locks }) });
    const domanda = uno.stato();
    if (domanda.fase !== 'domanda' || domanda.domanda.carta.tipo !== 'repertorio') throw new Error(domanda.fase);
    await uno.rispondi(domanda.domanda.carta.uci);
    await gioca(avviaDuello(b, { ...opzioni(s), bozza }));
    prima.chiudi();
    await apriDuello({ link, dati: fintiDati(), storage: s, bozza });
    expect(await s.runs.count()).toBe(1);
    expect(bozza.leggi()).toBeNull();
  });
  it('dopo un aggiornamento dei dati, il risultato di prima non si confronta con punti fatti su altre posizioni', async () => {
    // Ho già giocato questo seme con i dati vecchi; l'amico, aggiornato, mi rimanda i suoi punti sui dati nuovi.
    const s = await archivio();
    await gioca(avviaDuello(ok(await apriDuello({ link, dati: fintiDati(), storage: s })), opzioni(s)), 2);
    const [mio] = await s.runs.list();
    const ritorno = scriviDuello({ seq: '000000', minuti: 0, aperture: ['aa', 'bb'], seme: mio!.seed!, punti: 1 })!;
    const nuovi = fintiDati(undefined, { ...INDICE, seq: '000000' });
    const invito = ok(await apriDuello({ link: ritorno, dati: nuovi, storage: s }));
    expect(invito).toMatchObject({ confronto: true, giocato: null });
    await gioca(avviaDuello(invito, { ...opzioni(s), dati: nuovi }), 1);
    expect((await s.runs.list()).map((r) => [r.seq, r.score, r.rival])).toEqual(expect.arrayContaining([['9f3a1c', 2, domandeInvito.length], ['000000', 1, 1]]));
    // Il vecchio link, con l'app aggiornata: si vede il risultato fatto su quei dati.
    expect(ok(await apriDuello({ link, dati: nuovi, storage: s }))).toMatchObject({ confronto: false, giocato: { seq: '9f3a1c', score: 2 } });
  });
  it('dati diversi: si gioca e si salva senza i punti dell’altro', async () => {
    const s = await archivio();
    const invito = ok(await apriDuello({ link, dati: fintiDati(undefined, { ...INDICE, seq: '000000' }), storage: s }));
    expect(invito.confronto).toBe(false);
    await gioca(avviaDuello(invito, opzioni(s)), 1);
    const [run] = await s.runs.list();
    expect(run).toMatchObject({ seq: '000000', score: 1 });
    expect(run!.rival).toBeUndefined();
  });
  it('più punti delle domande che esistono, dati mancanti o illeggibili: non si gioca', async () => {
    const s = await archivio();
    const troppi = scriviDuello({ ...D, punti: domandeDisponibili([ITALIANA, SCOZZESE]) + 1 })!;
    expect((await apriDuello({ link: troppi, dati: fintiDati(), storage: s })).esito).toBe('incompleto');
    for (const dati of [fintiDati([ITALIANA]), fintiDati(undefined, null), { ...fintiDati(), albero: async (): Promise<never> => { throw new Error('rotto'); } }]) {
      expect((await apriDuello({ link, dati, storage: s })).esito).toBe('non-disponibile');
    }
    expect(await s.runs.count()).toBe(0);
  });
});
