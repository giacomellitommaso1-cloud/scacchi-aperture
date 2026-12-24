// Test di V8 (piani). Dati di prova inventati: un file dei conteggi dei Maestri sintetico (una sola linea di 12 semimosse, con
// 100 partite a ogni passo), e un piano ricavato da `calcolaFattiPiano` su quei conteggi. Poi un difetto alla volta.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../../../src/core/chess';
import { loadLexicon } from '../../../src/core/explain';
import type { Evaluation, SourceRef } from '../../../src/core/model';
import { registryFrom } from '../../../src/core/model';
import { calcolaFattiPiano } from '../../../src/core/plans';
import { ctxProva } from './contesto-prova';
import { RIFERIMENTO_PIANI, v8Piani } from './v8-piani';
import { costruisciFileMasters, costruisciScheda, fornitoreDaFile } from '../piani';
import { LESSICO_FILE } from './v6-spiegazioni';
import type { FileMastersPiani } from '../piani';
import type { PosizioneMaestri } from '../../../src/core/plans';
import { fenDaChiave } from './legalita';
import type { Contesto } from './tipi';

type Obj = Record<string, any>;

const ISO = '2026-12-18T01:00:00Z';
const FEN0 = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
/** Una linea di 12 semimosse: a ogni passo una sola mossa giocata (arrocco del Bianco alla settima mossa). */
const SEQ = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5', 'a7a6', 'b5a4', 'g8f6', 'e1g1', 'f8e7', 'f1e1', 'b7b5'];
const CATENA: string[] = [FEN0];
for (const u of SEQ) CATENA.push(applicaUci(CATENA[CATENA.length - 1]!, u));
const K = CATENA.map((f) => positionKey(f));
const CHIAVE = K[0]!; // la chiave del piano è la posizione iniziale; la linea più giocata arriva a K[12]

const FONTE_MASTERS: SourceRef = {
  id: 'lichess-masters', kind: 'lichess-masters', url: 'https://explorer.lichess.ovh/masters', retrievedAt: ISO, version: 'prova', license: 'non dichiarata', params: { moves: 20, topGames: 0 },
};
const ev = (cp: number): Obj => ({ src: 'S3', depth: 20, multipv: 1, pvs: [{ moves: ['g1f3'], cp }] });
const LESSICO = JSON.parse(readFileSync(join(__dirname, '../../..', LESSICO_FILE), 'utf8')) as unknown;
/** Il lessico vero cita la fonte dei testi del team. */
const FONTE_TESTI: SourceRef = { id: 'team-text', kind: 'team-text', url: 'https://esempio.invalid', retrievedAt: ISO, version: 'prova', license: 'GPL-3.0', params: { author: 'prova' } };

/** File dei conteggi di prova. `partite` = partite per passo; `senza` = passi da togliere (dati mancanti). */
function masters(opz: { partite?: number; senza?: number[] } = {}): FileMastersPiani {
  const partite = opz.partite ?? 100;
  const posizioni = new Map<string, PosizioneMaestri | null>();
  for (let i = 0; i < SEQ.length; i++) {
    if (opz.senza?.includes(i)) continue;
    posizioni.set(K[i]!, { games: partite, moves: [{ uci: SEQ[i]!, games: partite }] });
  }
  posizioni.set(K[12]!, null);
  return costruisciFileMasters({ chiavi: [{ key: CHIAVE, nomi: ['Prova'], esito: 'completo' }], posizioni, retrievedAt: ISO });
}

/** Scheda come la costruisce `data:piani` (fatti da `calcolaFattiPiano`, testo dai modelli di frase). */
async function pianoDi(rif: FileMastersPiani, chiave: string, nome: string): Promise<Obj> {
  const esito = await calcolaFattiPiano(fenDaChiave(chiave), fornitoreDaFile(rif));
  if (esito.stato !== 'completo') throw new Error(`fixture non completa: ${esito.stato}`);
  const valutazioni = new Map([[chiave, ev(20)], [esito.fatti.mainLineEnd, ev(30)]] as [string, Obj][]) as unknown as Map<string, Evaluation>;
  const lessico = loadLexicon(LESSICO, { sources: registryFrom([FONTE_TESTI]) });
  const r = costruisciScheda({ key: chiave, fen: fenDaChiave(chiave), nomi: [nome], livelli: [] }, esito.fatti, valutazioni, lessico);
  if (!r.ok) throw new Error(`scheda non costruita: ${r.motivo}`);
  return structuredClone(r.piano) as unknown as Obj;
}
const pianoValido = (): Promise<Obj> => pianoDi(masters(), CHIAVE, 'Prova');

/** Contesto di prova: posizioni con le valutazioni del piano, il piano, il file dei conteggi (o la sua assenza) e il registro. */
function ctxV8(piani: unknown[], opz: { riferimento?: unknown; locale?: boolean; registro?: SourceRef[] } = {}): Contesto {
  const file: Record<string, unknown> = {
    'public/data/pos/00.json.gz': { records: [{ key: CHIAVE, eval: ev(20) }, { key: K[12], eval: ev(30) }] },
    'public/data/piani.json.gz': { formatVersion: 1, plans: piani },
    [LESSICO_FILE]: LESSICO,
  };
  if (opz.riferimento !== 'assente') file[RIFERIMENTO_PIANI] = opz.riferimento ?? masters();
  return { ...ctxProva(file, { locale: opz.locale ?? false }), registro: registryFrom([...(opz.registro ?? [FONTE_MASTERS]), FONTE_TESTI]) };
}
const esegui = (piani: unknown[], opz?: Parameters<typeof ctxV8>[1]) => v8Piani.esegui(ctxV8(piani, opz));
const motivi = (r: { scarti: { motivo: string }[] }): string[] => r.scarti.map((s) => s.motivo);

describe('V8: piano coerente con il file dei conteggi', () => {
  it('il piano ricavato dai conteggi di prova non ha scarti', async () => {
    const r = await esegui([await pianoValido()]);
    expect(r.scarti).toEqual([]);
    expect(r.controllati).toBe(1);
  });

  it('la fixture ha una linea di 12 semimosse e un arrocco calcolato (la prova copre i fatti)', async () => {
    const p = await pianoValido();
    expect(p['mainLine']).toHaveLength(12);
    expect(p['castling']).toEqual({ w: 1, b: 0 });
  });
});

describe('V8: fatti ricalcolati che non coincidono', () => {
  it('linea più giocata diversa: scarto', async () => {
    const p = await pianoValido();
    p['mainLine'] = (p['mainLine'] as string[]).slice(0, -1);
    expect(motivi(await esegui([p])).some((m) => /linea più giocata diversa/.test(m))).toBe(true);
  });

  it('spinte di pedone diverse: scarto', async () => {
    const p = await pianoValido();
    p['pawnPushes'] = [{ uci: 'e2e4', weight: 0.5 }];
    expect(motivi(await esegui([p])).some((m) => /spinte di pedone diversa/.test(m))).toBe(true);
  });

  it('arrocco diverso: scarto', async () => {
    const p = await pianoValido();
    p['castling'] = { w: 0, b: 0 };
    expect(motivi(await esegui([p])).some((m) => /arrocco diversa/.test(m))).toBe(true);
  });

  it('castlingReach diverso o mancante: scarto', async () => {
    for (const valore of [0.5, undefined]) {
      const p = { ...(await pianoValido()), castlingReach: valore };
      expect(motivi(await esegui([p])).some((m) => /castlingReach .* diverso/.test(m))).toBe(true);
    }
  });

  it('case dei pezzi leggeri diverse: scarto', async () => {
    const p = await pianoValido();
    p['pieceSquares'] = [{ piece: 'N', square: 'f3', weight: 0.5 }];
    expect(motivi(await esegui([p])).some((m) => /case dei pezzi leggeri diversa/.test(m))).toBe(true);
  });

  it('struttura dei pedoni alterata: scarto (V1-067)', async () => {
    const p = await pianoValido();
    p['structure'] = { ...(p['structure'] as Obj), centralPawns: 99 };
    expect(motivi(await esegui([p])).some((m) => /struttura dei pedoni diversa/.test(m))).toBe(true);
  });
});

describe('V8: scheda parziale (arrocco non calcolabile)', () => {
  /** Conteggi in cui la linea si ferma a 5 semimosse (K[5] senza partite): nessun nodo a 12, l'arrocco non esiste. */
  const corti = (): FileMastersPiani => {
    const f = masters();
    return { ...f, posizioni: { ...f.posizioni, [K[5]!]: [0, []] } };
  };
  const parziale = (): Promise<Obj> => pianoDi(corti(), CHIAVE, 'Prova');
  const controlla = (piano: Obj, riferimento: FileMastersPiani) => v8Piani.esegui({
    ...ctxProva({
      'public/data/pos/00.json.gz': { records: [{ key: CHIAVE, eval: ev(20) }, { key: K[5], eval: ev(30) }, { key: K[12], eval: ev(30) }] },
      'public/data/piani.json.gz': { formatVersion: 1, plans: [piano] },
      [RIFERIMENTO_PIANI]: riferimento,
      [LESSICO_FILE]: LESSICO,
    }),
    registro: registryFrom([FONTE_MASTERS, FONTE_TESTI]),
  });

  it('arrocco null quando non è calcolabile: nessuno scarto', async () => {
    const p = await parziale();
    expect(p['castling']).toBeNull();
    expect((await controlla(p, corti())).scarti).toEqual([]);
  });

  it('arrocco presente quando non è calcolabile: scarto (anche se a zero)', async () => {
    const p = { ...(await parziale()), castling: { w: 0, b: 0 }, castlingReach: 0.5 };
    expect(motivi(await controlla(p, corti()))).toEqual([expect.stringMatching(/arrocco presente ma non calcolabile/)]);
  });

  it('arrocco null quando è calcolabile: scarto', async () => {
    const p = { ...(await pianoValido()), castling: null };
    expect(motivi(await controlla(p, masters()))).toEqual([expect.stringMatching(/arrocco segnato non disponibile ma calcolabile/)]);
  });
});

describe('V8: fonte e data', () => {
  it('fonte lichess-masters assente dal piano: scarto', async () => {
    const p = await pianoValido();
    p['src'] = ['S3'];
    expect(motivi(await esegui([p])).some((m) => /fonte lichess-masters assente dal piano/.test(m))).toBe(true);
  });

  it('data della fonte nel registro diversa da quella del file dei conteggi: scarto', async () => {
    const r = await esegui([await pianoValido()], { registro: [{ ...FONTE_MASTERS, retrievedAt: '2026-01-01T00:00:00Z' }] });
    expect(motivi(r).some((m) => /data della fonte lichess-masters diversa/.test(m))).toBe(true);
  });

  it('fonte lichess-masters assente dal registro: scarto (data non verificabile)', async () => {
    const r = await esegui([await pianoValido()], { registro: [] });
    expect(motivi(r).some((m) => /assente dal registro/.test(m))).toBe(true);
  });

  it('fonte del registro di tipo diverso: scarto', async () => {
    const r = await esegui([await pianoValido()], { registro: [{ ...FONTE_MASTERS, kind: 'lichess-explorer' }] });
    expect(motivi(r).some((m) => /tipo della fonte lichess-masters sbagliato/.test(m))).toBe(true);
  });
});

describe('V8: fatti che non si possono ricalcolare', () => {
  it('file dei conteggi assente in modalità severa: scarto per ogni piano', async () => {
    const r = await esegui([await pianoValido()], { riferimento: 'assente' });
    expect(r.scarti).toHaveLength(1);
    expect(r.scarti[0]!.motivo).toMatch(/file dei conteggi dei Maestri file assente/);
  });

  it('file dei conteggi assente con --locale: avviso, nessuno scarto', async () => {
    const r = await esegui([await pianoValido()], { riferimento: 'assente', locale: true });
    expect(r.scarti).toEqual([]);
    expect(r.avvisi.some((a) => /file dei conteggi dei Maestri assente/.test(a))).toBe(true);
  });

  it('file dei conteggi rovinato (fonte di tipo sbagliato): scarto anche con --locale', async () => {
    const rotto = { ...masters(), fonte: { ...masters().fonte, kind: 'altro' } };
    const r = await esegui([await pianoValido()], { riferimento: rotto, locale: true });
    expect(r.scarti).toHaveLength(1);
    expect(r.scarti[0]!.motivo).toMatch(/file non valido/);
  });

  it('posizioni della linea mancanti dal file dei conteggi: scarto (conteggi da scaricare)', async () => {
    const piano = await pianoValido();
    const r = await esegui([piano], { riferimento: masters({ senza: [3] }) });
    expect(motivi(r).some((m) => /fatti non ricalcolabili: 1 posizioni assenti/.test(m))).toBe(true);
  });

  it('meno partite dei Maestri nella posizione della chiave: scarto (scheda non disponibile)', async () => {
    const r = await esegui([await pianoValido()], { riferimento: masters({ partite: 10 }) });
    expect(motivi(r).some((m) => /fatti non ricalcolabili: 10 partite/.test(m))).toBe(true);
  });
});

describe('V8: valutazioni', () => {
  it('valutazione della posizione della chiave diversa dai dati: scarto con il nome del controllo', async () => {
    const p = await pianoValido();
    p['evalKey'] = ev(99);
    expect(motivi(await esegui([p])).some((m) => /valutazione della posizione della chiave diversa/.test(m))).toBe(true);
  });

  it('valutazione della fine della linea senza dati: scarto, non confermata', async () => {
    const p = await pianoValido();
    const r = await v8Piani.esegui({
      ...ctxProva({
        'public/data/pos/00.json.gz': { records: [{ key: CHIAVE, eval: ev(20) }] },
        'public/data/piani.json.gz': { formatVersion: 1, plans: [p] },
        [RIFERIMENTO_PIANI]: masters(),
        [LESSICO_FILE]: LESSICO,
      }),
      registro: registryFrom([FONTE_MASTERS, FONTE_TESTI]),
    });
    expect(motivi(r).some((m) => /valutazione della fine della linea: posizione assente dai dati/.test(m))).toBe(true);
  });
});

describe('V8: elemento di plans che non è un oggetto (V1-023)', () => {
  it('è uno scarto', async () => {
    expect(motivi(await esegui([null]))).toEqual(['la scheda non è un oggetto']);
  });
});

describe('V8: spiegazione e id rigenerati', () => {
  /** Seconda chiave: la stessa linea dopo 1.e4, con un altro nome. */
  const due = (): FileMastersPiani => {
    const f = masters();
    return { ...f, chiavi: [...f.chiavi, { key: K[1]!, nomi: ['Altra'], esito: 'completo' }] };
  };
  const controlla = (piani: Obj[]) => v8Piani.esegui({
    ...ctxProva({
      'public/data/pos/00.json.gz': { records: [{ key: CHIAVE, eval: ev(20) }, { key: K[1], eval: ev(20) }, { key: K[12], eval: ev(30) }] },
      'public/data/piani.json.gz': { formatVersion: 1, plans: piani },
      [RIFERIMENTO_PIANI]: due(),
      [LESSICO_FILE]: LESSICO,
    }),
    registro: registryFrom([FONTE_MASTERS, FONTE_TESTI]),
  });
  const coppia = async (): Promise<[Obj, Obj]> => [await pianoDi(due(), CHIAVE, 'Prova'), await pianoDi(due(), K[1]!, 'Altra')];

  it('le due schede rigenerate non hanno scarti', async () => {
    expect((await controlla(await coppia())).scarti).toEqual([]);
  });

  it('spiegazione presa da un\'altra scheda: scarto', async () => {
    const [a, b] = await coppia();
    const r = await controlla([{ ...a, explanation: b['explanation'] }, b]);
    expect(r.scarti).toHaveLength(1);
    expect(r.scarti[0]!.motivo).toMatch(/explanation\.pos non è la posizione della chiave.*non è la linea più giocata/);
  });

  it('due id scambiati: scarto per entrambe', async () => {
    const [a, b] = await coppia();
    const r = await controlla([{ ...a, id: b['id'] }, { ...b, id: a['id'] }]);
    expect(motivi(r)).toEqual([expect.stringMatching(/id «piano-altra» diverso/), expect.stringMatching(/id «piano-prova» diverso/)]);
  });
});
