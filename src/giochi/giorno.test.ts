// La sfida del giorno sull'edizione pubblicata e su domande costruite apposta (promozione e matto).
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import type { DomandaGiorno, FileGiorno, Puzzle } from '../core/model/types';
import {
  apriGiorno, domandeDelGiorno, edizionePer, indiceDelGiorno, sessionePuzzleGiorno, sfidaDaMostrare, statoBreveGiorno, testoCondivisione, vociGiorno,
} from './giorno';
import type { OpzioniGiorno, RisultatoGiorno, SfidaGiorno } from './giorno';
import { archivioFinto, RUN_1, RUN_2 } from './prove';

const A = JSON.parse(gunzipSync(readFileSync('public/data/giochi/giorno-a.json.gz')).toString()) as FileGiorno;
const G = A.dal;
const piu = (giorno: string, n: number): string => new Date(Date.parse(`${giorno}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

function archivio() {
  const a = archivioFinto();
  const storage: OpzioniGiorno['storage'] = {
    answers: {
      add: a.storage.answers.add,
      list: async (f) => a.risposte.filter((r) => !f?.kind || r.kind === f.kind),
    },
    runs: a.storage.runs,
  };
  return { ...a, storage };
}
type Archivio = ReturnType<typeof archivio>;

async function apri(a: Archivio, o: Partial<OpzioniGiorno> = {}): Promise<SfidaGiorno> {
  const r = await apriGiorno({ storage: a.storage, files: [A], giorno: G, run: RUN_1, now: () => new Date(`${o.giorno ?? G}T10:00:00.000Z`), ...o });
  if (r.stato !== 'pronto') throw new Error(r.stato);
  return r.sfida;
}
const domanda = (s: SfidaGiorno) => {
  const x = s.stato();
  if (x.fase !== 'domanda') throw new Error(x.fase);
  return x;
};
const fine = (s: SfidaGiorno) => {
  const x = s.stato();
  if (x.fase !== 'finita') throw new Error(x.fase);
  return x.fine;
};
async function gioca(s: SfidaGiorno, esiti: readonly RisultatoGiorno[]): Promise<void> {
  for (const e of esiti) {
    expect(s.rispondi(e)).toBe(true);
    await s.salvata();
    s.avanti();
  }
}
const ESITI: RisultatoGiorno[] = ['giusta', 'giusta', 'giusta', 'vicina', 'sbagliata'];

describe('edizione e giorno', () => {
  it('ogni giorno dell’edizione ha cinque domande usabili, alternate, e nessun elenco si ripete nel giro', () => {
    const visti = new Set<number>();
    for (let n = 0; n < A.giorni.length; n++) {
      const d = domandeDelGiorno(A, piu(A.dal, n));
      expect(d, piu(A.dal, n)).not.toBeNull();
      expect(d!.map((x) => x.tipo)).toEqual(['puzzle', 'valuta', 'puzzle', 'valuta', 'puzzle']);
      visti.add(indiceDelGiorno(A.edizione, A.giorni.length, n));
    }
    expect(visti.size).toBe(A.giorni.length);
  });

  it('stessa data, stesse domande; finiti i giorni si ricomincia in un altro ordine', () => {
    expect(domandeDelGiorno(A, piu(G, 3))).toBe(domandeDelGiorno(A, piu(G, 3)));
    const primo = Array.from({ length: 365 }, (_, n) => indiceDelGiorno('A', 365, n));
    const secondo = Array.from({ length: 365 }, (_, n) => indiceDelGiorno('A', 365, 365 + n));
    expect(secondo).not.toEqual(primo);
    expect([...secondo].sort()).toEqual([...primo].sort());
  });

  it('vale l’edizione più recente già cominciata; prima di tutte, nessuna', () => {
    const B: FileGiorno = { ...A, edizione: 'B', dal: piu(G, 100) };
    expect(edizionePer([B, A], piu(G, 99))?.edizione).toBe('A');
    expect(edizionePer([A, B], piu(G, 100))?.edizione).toBe('B');
    expect(edizionePer([A, B], piu(G, -1))).toBeNull();
  });

  it('prima della data d’inizio, senza file e con una domanda rovinata non si gioca', async () => {
    const o = { storage: archivio().storage, giorno: G, run: RUN_1 };
    expect(await apriGiorno({ ...o, files: [A], giorno: piu(G, -1) })).toEqual({ stato: 'non-ancora', dal: G });
    expect(await apriGiorno({ ...o, files: [] })).toEqual({ stato: 'non-disponibile' });
    const rotto = structuredClone(A);
    const i = indiceDelGiorno('A', 365, 0);
    const v = rotto.giorni[i]![1] as Extract<DomandaGiorno, { tipo: 'valuta' }>;
    v.posizione.cp = 900; // non torna con la classe
    expect(await apriGiorno({ ...o, files: [rotto] })).toEqual({ stato: 'non-disponibile' });
    rotto.giorni[i] = A.giorni[i]!.slice(0, 4);
    expect(await apriGiorno({ ...o, files: [rotto] })).toEqual({ stato: 'non-disponibile' });
  });
});

describe('partita', () => {
  it('cinque risposte, un risultato con segni e riferimento', async () => {
    const a = archivio();
    const s = await apri(a);
    await gioca(s, ESITI);
    expect(fine(s)).toMatchObject({ giuste: 3, totale: 5, segni: ['g', 'g', 'g', 'v', 'x'], edizione: 'A' });
    expect(a.runs).toHaveLength(1);
    expect(a.runs[0]).toMatchObject({ id: RUN_1, game: 'giorno', cat: 'giorno', score: 3, total: 5, marks: 'gggvx', ref: `A:${G}` });
    expect(a.risposte.map((r) => r.item)).toEqual(vociGiorno(domandeDelGiorno(A, G)!));
    expect(a.risposte.every((r) => r.kind === 'giorno' && r.ref === `A:${G}` && r.run === RUN_1)).toBe(true);
    expect(a.risposte[0]!.item).toMatch(/^1:p:/);
    expect(a.risposte[1]!.item).toMatch(/^2:v:/);
  });

  it('una domanda chiusa non accetta un’altra risposta', async () => {
    const s = await apri(archivio());
    expect(s.rispondi('sbagliata')).toBe(true);
    expect(s.rispondi('giusta')).toBe(false);
  });

  it('ripresa a metà: dalla prima domanda senza risposta, con la stessa partita', async () => {
    const a = archivio();
    await gioca(await apri(a), ESITI.slice(0, 2));
    expect(statoBreveGiorno(a.runs, a.risposte, G)).toBe('a-meta');
    const s = await apri(a, { run: RUN_2 });
    expect(domanda(s).numero).toBe(3);
    await gioca(s, ESITI.slice(2));
    expect(a.runs[0]).toMatchObject({ id: RUN_1, marks: 'gggvx' });
    expect(statoBreveGiorno(a.runs, a.risposte, G)).toBe('fatta');
  });

  it('un solo risultato al giorno: rientrando si vede quello, anche con un’altra edizione arrivata', async () => {
    const a = archivio();
    await gioca(await apri(a), ESITI);
    const s = await apri(a, { run: RUN_2, files: [A, { ...A, edizione: 'B', dal: G }] });
    expect(fine(s)).toMatchObject({ giuste: 3, edizione: 'A' });
    expect(fine(s).domande).not.toBeNull();
    expect(s.rispondi('giusta')).toBe(false);
    expect(a.runs).toHaveLength(1);
  });

  it('partita cominciata: continua con la sua edizione; se quella è sparita, non si rifà', async () => {
    const a = archivio();
    await gioca(await apri(a), ['sbagliata']);
    const B: FileGiorno = { ...A, edizione: 'B', dal: G };
    expect(domanda(await apri(a, { files: [B, A] })).numero).toBe(2);
    expect(await apriGiorno({ storage: a.storage, files: [B], giorno: G, run: RUN_2 })).toEqual({ stato: 'non-disponibile' });
  });

  it('mezzanotte: la partita aperta finisce con il suo giorno; il giorno dopo è una sfida nuova', async () => {
    const a = archivio();
    let adesso = new Date(`${G}T23:59:00.000Z`);
    const s = await apri(a, { now: () => adesso });
    await gioca(s, ESITI.slice(0, 2));
    adesso = new Date(`${piu(G, 1)}T00:01:00.000Z`);
    await gioca(s, ESITI.slice(2));
    expect(a.runs[0]!.ref).toBe(`A:${G}`);
    const domani = await apri(a, { giorno: piu(G, 1), run: RUN_2 });
    expect(domanda(domani).numero).toBe(1);
  });

  it('orologio indietro su un giorno già giocato: si vede il risultato', async () => {
    const a = archivio();
    await gioca(await apri(a, { giorno: piu(G, 5) }), ESITI);
    await gioca(await apri(a, { run: RUN_2 }), ['giusta']);
    expect(fine(await apri(a, { giorno: piu(G, 5), run: RUN_2 })).giuste).toBe(3);
  });

  it('cinque risposte senza risultato salvato: lo scrive alla riapertura', async () => {
    const a = archivio();
    a.guasti.runs = true;
    const s = await apri(a);
    await gioca(s, ESITI);
    expect(s.stato().avviso).toBe('nonSalvato');
    expect(a.runs).toHaveLength(0);
    a.guasti.runs = false;
    expect(fine(await apri(a, { run: RUN_2 })).giuste).toBe(3);
    expect(a.runs).toHaveLength(1);
  });

  it('due schede: la seconda non scrive la stessa domanda', async () => {
    const a = archivio();
    const uno = await apri(a);
    const due = await apri(a, { run: RUN_2 });
    await gioca(uno, ['giusta']);
    due.rispondi('sbagliata');
    await due.salvata();
    expect(due.stato().avviso).toBe('altrove');
    expect(a.risposte).toHaveLength(1);
  });

  it('archivio illeggibile: non si apre (non si può garantire un solo tentativo)', async () => {
    const a = archivio();
    a.storage.runs.list = async () => { throw new Error('guasto'); };
    await expect(apri(a)).rejects.toThrow('guasto');
  });
});

const puzzle = (fen: string, moves: string[], themes: string[] = []): Puzzle => ({
  id: 'prova', fen, moves, rating: 900, rd: 80, popularity: 100, plays: 100, themes, openingTags: [], families: [], rowHash: '', src: 'prova',
} as Puzzle);

describe('il puzzle della sfida', () => {
  // Il Nero muove h7h6, poi il Bianco promuove.
  const promozione = puzzle('8/P6p/8/8/8/2k5/8/K7 b - - 0 1', ['h7h6', 'a7a8q']);
  // Il Re nero va in g8, poi matto: l'archivio ha Ta8, vale anche l'altro matto.
  const matto = puzzle('7k/5ppp/8/8/8/8/5PPP/RR4K1 b - - 0 1', ['h8g8', 'a1a8'], ['mateIn1']);

  function prova(p: Puzzle) {
    const decisi: [RisultatoGiorno, string | undefined][] = [];
    return { s: sessionePuzzleGiorno(p, (r, u) => void decisi.push([r, u]))!, decisi };
  }

  it('promozione: con la donna è risolto, con un altro pezzo è chiuso al primo colpo', async () => {
    const giusta = prova(promozione);
    expect((await giusta.s.gioca('a7a8q')).tipo).toBe('risolto');
    expect(giusta.decisi).toEqual([['giusta', 'a7a8q']]);
    const altra = prova(promozione);
    expect((await altra.s.gioca('a7a8n')).tipo).toBe('fallito');
    expect((await altra.s.gioca('a7a8q')).tipo).toBe('illegale');
    await altra.s.soluzione();
    expect(altra.decisi).toEqual([['sbagliata', 'a7a8n']]);
    expect(altra.s.vista().riuscito).toBe(false);
  });

  it('scacco matto: vale anche un matto diverso da quello dell’archivio', async () => {
    const x = prova(matto);
    expect((await x.s.gioca('b1b8')).tipo).toBe('risolto');
    expect(x.decisi).toEqual([['giusta', 'b1b8']]);
  });

  it('niente aiuto, niente punteggio; la soluzione senza aver giocato conta «mostrata» una volta sola', async () => {
    const x = prova(promozione);
    expect(await x.s.aiuto()).toBeNull();
    expect((await x.s.soluzione()).mosse).toEqual(['a7a8q']);
    await x.s.soluzione();
    expect(x.decisi).toEqual([['mostrata', undefined]]);
    expect(x.s.vista()).toMatchObject({ conPunteggio: false, variazione: null });
  });
});

describe('testo da condividere', () => {
  it('segni e punti, senza mosse né soluzioni', () => {
    const t = testoCondivisione({ titolo: 'Sfida', segni: ['g', 'g', 'g', 'v', 'x'], punti: '3 su 5', indirizzo: 'https://esempio/#/giorno' });
    expect(t).toBe('Sfida\n✓ ✓ ✓ ≈ ✗   3 su 5\nhttps://esempio/#/giorno');
    for (const d of domandeDelGiorno(A, G)!) {
      const mosse = d.tipo === 'puzzle' ? d.puzzle.moves : d.posizione.linea;
      for (const m of mosse) expect(t).not.toContain(m);
    }
  });
});

describe('la sfida si propone solo se si può giocare', () => {
  it('non prima di `dal`, non senza edizioni, non con una domanda rovinata', () => {
    expect(sfidaDaMostrare([A], G, [], [])).toBe(true);
    expect(sfidaDaMostrare([A], piu(G, -1), [], [])).toBe(false);
    expect(sfidaDaMostrare([], G, [], [])).toBe(false);
    expect(sfidaDaMostrare([{ ...A, giorni: A.giorni.map(() => []) }], G, [], [])).toBe(false);
  });

  it.each([['themes', undefined], ['themes', 'fork'], ['themes', [1]], ['rating', undefined], ['rating', '900'], ['rating', Number.NaN]])(
    'un puzzle con %s = %j non è usabile', (campo, valore) => {
      const rotto: FileGiorno = {
        ...A,
        giorni: A.giorni.map((g) => g.map((d) => (d.tipo === 'puzzle' ? { ...d, puzzle: { ...d.puzzle, [campo as string]: valore } as Puzzle } : d))),
      };
      expect(domandeDelGiorno(rotto, G)).toBeNull();
    });
});
