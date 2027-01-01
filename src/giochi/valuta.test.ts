import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../core/chess/chess';
import { casuale32 } from '../core/caso';
import { validateAnswer, validateRun } from '../core/model/user';
import type { ClasseValuta, FileValuta, PositionRecord, VoceValuta } from '../core/model/types';
import { VALUTA } from '../core/params';
import { archivioFinto, depositoFinto, RUN_1, RUN_2 } from './prove';
import { avviaValuta, classeValuta, punteggioValuta, scegliValuta } from './valuta';
import type { GiocoValuta } from './valuta';
import { inCorso } from './partita';

// CASI DI PROVA, NON DATI: posizioni legali ottenute con una o due mosse dall'iniziale, con punteggi e profondità INVENTATI per
// provare la logica. Non vanno in `public/data`.
function chiavi(): string[] {
  const inizio = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const out: string[] = [];
  const bianco = ['a2a3', 'b2b3', 'c2c3', 'd2d3', 'e2e3', 'f2f3', 'g2g3', 'h2h3', 'a2a4', 'b2b4'];
  for (const a of bianco) for (const b of ['a7a6', 'b7b6', 'c7c6']) out.push(positionKey(applicaUci(applicaUci(inizio, a), b)));
  return out;
}
/** Tante posizioni legali diverse con soli i re e un pedone: servono solo come chiavi. */
const posizioni: string[] = (() => {
  const out: string[] = [];
  const riga = (c: number, p: string): string => `${c > 0 ? c : ''}${p}${c < 7 ? 7 - c : ''}`;
  for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) for (let c = 0; c < 8; c++) out.push(`${riga(a, 'k')}/8/8/8/${riga(b, 'P')}/8/8/${riga(c, 'K')} w - -`);
  return out;
})();
const CP: Record<ClasseValuta, number> = { bianco: 150, pari: 10, nero: -150 };
const voci: VoceValuta[] = chiavi().map((key, i) => {
  const classe = (['bianco', 'pari', 'nero'] as const)[i % 3]!;
  return { key, cp: CP[classe], depth: 30, src: 'caso-di-prova', classe, difficolta: (['facile', 'media', 'difficile'] as const)[(i >> 2) % 3]! };
});
const file: FileValuta = { formatVersion: 1, posizioni: voci };
const perChiave = new Map(voci.map((v) => [v.key, v]));

const record = (v: VoceValuta): PositionRecord => ({
  key: v.key, openings: ['prova'], eval: { src: v.src, depth: v.depth, multipv: 1, pvs: [{ moves: ['g1f3'], cp: v.cp }] },
});
const dati = { posizione: async (k: string) => record(perChiave.get(k)!) };

async function avvia(extra: Partial<Parameters<typeof avviaValuta>[0]> = {}) {
  const a = archivioFinto();
  const gioco = await avviaValuta({ file, dati, storage: a.storage, run: RUN_1, seme: 'x', ...extra });
  return { a, gioco };
}
const domanda = (g: GiocoValuta) => {
  const s = g.stato();
  if (s.fase !== 'domanda') throw new Error(s.fase);
  return s.domanda;
};
function finisci(g: GiocoValuta, risposta: (giusta: ClasseValuta) => ClasseValuta = (x) => x): string[] {
  const viste: string[] = [];
  while (g.stato().fase === 'domanda') {
    const d = domanda(g);
    viste.push(d.id);
    g.rispondi(risposta(perChiave.get(d.id)!.classe));
    g.avanti();
  }
  return viste;
}

describe('classi e punteggio', () => {
  it('soglie', () => {
    expect([0, 30, -30, 31, 99, 100, -100, 600, 601, -601].map(classeValuta))
      .toEqual(['pari', 'pari', 'pari', null, null, 'bianco', 'nero', 'bianco', null, null]);
  });
  it('tabella del punteggio', () => {
    expect(punteggioValuta('nero', 'nero')).toBe('giusta');
    expect(punteggioValuta('pari', 'bianco')).toBe('vicina');
    expect(punteggioValuta('nero', 'pari')).toBe('vicina');
    expect(punteggioValuta('nero', 'bianco')).toBe('sbagliata');
  });
});

describe('scelta delle domande', () => {
  it('stesso seme, stesse domande, anche se il file cambia ordine; classi uguali; dalle facili', () => {
    const a = scegliValuta(perChiave, casuale32(7));
    const b = scegliValuta(new Map([...perChiave].reverse()), casuale32(7));
    expect(a).toEqual(b);
    expect(a).not.toEqual(scegliValuta(perChiave, casuale32(8)));
    expect(new Set(a).size).toBe(VALUTA.domande);
    const quante = ['bianco', 'pari', 'nero'].map((c) => a.filter((k) => perChiave.get(k)!.classe === c).length).sort();
    expect(quante).toEqual([3, 3, 4]);
    const gradi = a.map((k) => ['facile', 'media', 'difficile'].indexOf(perChiave.get(k)!.difficolta));
    expect(gradi).toEqual([...gradi].sort((x, y) => x - y));
  });
  it('il posto della domanda non dice la classe, anche se i gradi sono molto diversi da una classe all’altra', () => {
    // Come nei dati veri: ogni classe ha quasi tutto in un grado diverso.
    const pesi: Record<ClasseValuta, readonly number[]> = { bianco: [80, 15, 12], pari: [200, 30, 12], nero: [12, 90, 12] };
    const sbilanciate = new Map<string, VoceValuta>();
    let n = 0;
    for (const classe of ['bianco', 'pari', 'nero'] as const) {
      pesi[classe].forEach((quante, g) => {
        for (let i = 0; i < quante; i++) {
          // Chiavi diverse e tutte valide: i due re in case diverse.
          const key = posizioni[n++]!;
          sbilanciate.set(key, { ...voci[0]!, key, classe, difficolta: (['facile', 'media', 'difficile'] as const)[g]! });
        }
      });
    }
    const semi = 3000;
    const conti = Array.from({ length: VALUTA.domande }, () => ({ bianco: 0, pari: 0, nero: 0 }));
    for (let s = 0; s < semi; s++) {
      const scelte = scegliValuta(sbilanciate, casuale32(s));
      const gradi = scelte.map((k) => sbilanciate.get(k)!.difficolta);
      expect(gradi).toEqual(['facile', 'facile', 'facile', 'facile', 'media', 'media', 'media', 'difficile', 'difficile', 'difficile']);
      scelte.forEach((k, i) => conti[i]![sbilanciate.get(k)!.classe]++);
    }
    for (const [posto, c] of conti.entries()) {
      for (const [classe, quante] of Object.entries(c)) expect(quante / semi, `posto ${posto + 1}, ${classe}`).toBeCloseTo(1 / 3, 1);
    }
  });
  it('rispondere sempre «pari» rende un terzo', () => {
    let pari = 0;
    for (let s = 0; s < 600; s++) pari += scegliValuta(perChiave, casuale32(s)).filter((k) => perChiave.get(k)!.classe === 'pari').length;
    expect(pari / (600 * VALUTA.domande)).toBeCloseTo(1 / 3, 2);
  });
});

describe('partita', () => {
  it('dieci domande, risposte e Run validi, record', async () => {
    const { a, gioco } = await avvia();
    finisci(gioco!);
    await gioco!.salvata();
    const s = gioco!.stato();
    expect(s.fase === 'finita' && s.riepilogo).toEqual(
      { risposte: 10, giuste: 10, vicine: 0, punti: 10, massimo: 10, recordPrima: null, nuovoRecord: false });
    expect(a.risposte).toHaveLength(10);
    expect(a.runs).toHaveLength(1);
    expect(a.runs[0]).toMatchObject({ game: 'valuta', cat: 'valuta', score: 10, total: 10, end: 'contenuti' });
    const uuid = '33333333-3333-4333-8333-333333333333';
    expect(validateRun({ ...a.runs[0], deviceId: uuid })).toEqual([]);
    expect(validateAnswer({ ...a.risposte[0], id: uuid, deviceId: uuid })).toEqual([]);

    const seconda = await avviaValuta({ file, dati, storage: a.storage, run: RUN_2 });
    finisci(seconda!, () => 'pari');
    const f = seconda!.stato();
    expect(f.record).toBe(10);
    expect(f.fase === 'finita' && f.riepilogo.nuovoRecord).toBe(false);
  });

  it('esito con la linea di pos/; analisi mancante se i numeri non coincidono o il file non si legge', async () => {
    const prova = async (posizione: typeof dati.posizione) => {
      const { gioco } = await avvia({ dati: { posizione } });
      expect(gioco!.rispondi('boh' as ClasseValuta)).toBe(false);
      gioco!.rispondi('pari');
      expect(gioco!.rispondi('pari')).toBe(false);
      await gioco!.salvata();
      const s = gioco!.stato();
      return s.fase === 'esito' ? s.esito.analisi : 'no';
    };
    expect(await prova(dati.posizione)).toMatchObject({ linea: ['g1f3'], apertura: 'prova' });
    for (const diverso of [{ depth: 40 }, { src: 'altra-fonte' }, { cp: 151 }]) {
      expect(await prova(async (k) => record({ ...perChiave.get(k)!, ...diverso })), JSON.stringify(diverso)).toBeNull();
    }
    expect(await prova(async () => null as never)).toBeNull();
    expect(await prova(async () => { throw new Error('rete'); })).toBeNull();
  });

  it('la domanda non contiene la risposta', async () => {
    const { gioco } = await avvia();
    expect(Object.keys(domanda(gioco!)).sort()).toEqual(['fen', 'id', 'tocca']);
  });

  it('iscrivi: avvisa a ogni cambio, fino alla disiscrizione', async () => {
    const { gioco } = await avvia();
    const fasi: string[] = [];
    const altre: string[] = [];
    const smetti = gioco!.iscrivi((s) => fasi.push(s.fase));
    gioco!.iscrivi((s) => altre.push(s.fase));
    gioco!.rispondi('pari');
    await gioco!.salvata();
    gioco!.avanti();
    expect(fasi).toEqual(['esito', 'esito', 'domanda']); // il secondo: la linea del motore
    smetti();
    gioco!.rispondi('pari');
    await gioco!.salvata();
    expect(fasi).toHaveLength(3);
    expect(altre).toHaveLength(5);
  });

  it('analisi che arriva dopo avanti(): ignorata, la domanda nuova non cambia', async () => {
    let arriva!: () => void;
    const posizione = (k: string) => new Promise<PositionRecord>((ok) => { arriva = () => ok(record(perChiave.get(k)!)); });
    const { gioco } = await avvia({ dati: { posizione } });
    gioco!.rispondi('pari');
    gioco!.avanti();
    const fasi: string[] = [];
    gioco!.iscrivi((s) => fasi.push(s.fase));
    arriva();
    await gioco!.salvata();
    expect(fasi).toEqual([]);
    expect(gioco!.stato()).toMatchObject({ fase: 'domanda', numero: 2 });
    expect(gioco!.stato()).not.toHaveProperty('esito');
  });

  it('due schede: quella rimasta indietro non scrive e non ricrea la bozza', async () => {
    const deposito = depositoFinto();
    const { a, gioco: prima } = await avvia({ deposito });
    const indietro = (await avviaValuta({ file, dati, storage: a.storage, run: RUN_2, deposito }))!;
    finisci(prima!);
    await prima!.salvata();
    expect(indietro.rispondi('pari')).toBe(false);
    await indietro.salvata();
    expect(indietro.stato()).toMatchObject({ fase: 'domanda', avviso: 'altrove' });
    expect(a.risposte).toHaveLength(10);
    expect(deposito.voci.size).toBe(0);
    expect(inCorso(deposito, 'valuta')).toBeNull();
  });

  it('due schede: non si sovrascrive la partita nuova, né quella più avanti', async () => {
    const deposito = depositoFinto();
    const { a, gioco: prima } = await avvia({ deposito });
    const indietro = (await avviaValuta({ file, dati, storage: a.storage, run: RUN_2, deposito }))!;
    prima!.rispondi('pari');
    const avanti = deposito.getItem('gioco-in-corso:valuta');
    expect(indietro.rispondi('pari')).toBe(false);
    expect(deposito.getItem('gioco-in-corso:valuta')).toBe(avanti);

    await avviaValuta({ file, dati, storage: a.storage, run: RUN_2, deposito, nuova: true });
    const nuova = deposito.getItem('gioco-in-corso:valuta');
    prima!.avanti();
    expect(prima!.rispondi('pari')).toBe(false);
    expect(deposito.getItem('gioco-in-corso:valuta')).toBe(nuova);
  });

  it('deposito pieno: si gioca lo stesso', async () => {
    const deposito = depositoFinto();
    deposito.setItem = () => { throw new Error('pieno'); };
    const { a, gioco } = await avvia({ deposito });
    finisci(gioco!);
    await gioco!.salvata();
    expect(a.runs).toHaveLength(1);
  });

  it('bozza di una partita già salvata: scartata al caricamento', async () => {
    const deposito = depositoFinto();
    const { a, gioco } = await avvia({ deposito });
    gioco!.rispondi('pari');
    const vecchia = deposito.getItem('gioco-in-corso:valuta')!;
    gioco!.avanti();
    finisci(gioco!);
    await gioco!.salvata();
    deposito.setItem('gioco-in-corso:valuta', vecchia);
    const dopo = await avviaValuta({ file, dati, storage: a.storage, run: RUN_2, deposito });
    expect(dopo!.stato()).toMatchObject({ numero: 1, punti: 0 });
    expect(deposito.getItem('gioco-in-corso:valuta')).toContain(RUN_2);
  });

  it('due salvataggi insieme dello stesso risultato: nessun avviso', async () => {
    const deposito = depositoFinto();
    const { a, gioco } = await avvia({ deposito });
    a.guasti.runs = true;
    finisci(gioco!);
    await gioco!.salvata();
    a.guasti.runs = false;
    const due = await Promise.all([1, 2].map(() => avviaValuta({ file, dati, storage: a.storage, run: RUN_2, deposito })));
    expect(a.runs.map((r) => r.id)).toEqual([RUN_1]);
    for (const g of due) expect(g!.stato()).not.toHaveProperty('avviso');
  });

  it('risultato che non si salva: si ricomincia senza perderlo, anche con «nuova»', async () => {
    for (const nuova of [false, true]) {
      const deposito = depositoFinto();
      const { a, gioco } = await avvia({ deposito });
      a.guasti.runs = true;
      finisci(gioco!);
      await gioco!.salvata();
      const seconda = await avviaValuta({ file, dati, storage: a.storage, run: RUN_2, deposito, nuova });
      expect(seconda!.stato()).toMatchObject({ fase: 'domanda', numero: 1, avviso: 'risultato' });
      finisci(seconda!);
      await seconda!.salvata();
      a.guasti.runs = false;
      const terza = await avviaValuta({ file, dati, storage: a.storage, run: '33333333-3333-4333-8333-333333333333', deposito });
      expect(a.runs.map((r) => r.id).sort()).toEqual([RUN_1, RUN_2]);
      expect(terza!.stato()).not.toHaveProperty('avviso');
      expect([...deposito.voci.keys()]).toEqual(['gioco-in-corso:valuta']);
    }
  });

  it('senza posto per metterlo da parte, il risultato non si sovrascrive', async () => {
    const deposito = depositoFinto();
    const { a, gioco } = await avvia({ deposito });
    a.guasti.runs = true;
    finisci(gioco!);
    await gioco!.salvata();
    const scrivi = deposito.setItem;
    deposito.setItem = (k, v) => { if (k.startsWith('gioco-da-salvare')) throw new Error('pieno'); scrivi(k, v); };
    const dopo = await avviaValuta({ file, dati, storage: a.storage, run: RUN_2, deposito, nuova: true });
    expect(dopo!.stato()).toMatchObject({ fase: 'finita', avviso: 'risultato' });
    expect(deposito.getItem('gioco-in-corso:valuta')).toContain(RUN_1);
  });

  it('bozza con un risultato inventato: scartata', async () => {
    const deposito = depositoFinto();
    const { a, gioco } = await avvia({ deposito });
    gioco!.rispondi('pari');
    deposito.setItem('gioco-in-corso:valuta', deposito.getItem('gioco-in-corso:valuta')!.replace(/"risultato":"\w+"/, '"risultato":"mostrata"'));
    expect(inCorso(deposito, 'valuta')).toBeNull();
    const dopo = await avviaValuta({ file, dati, storage: a.storage, run: RUN_2, deposito });
    expect(dopo!.stato()).toMatchObject({ numero: 1, punti: 0 });
  });

  it('uscita e ripresa a metà; «nuova» ricomincia', async () => {
    const deposito = depositoFinto();
    const { a, gioco } = await avvia({ deposito });
    const viste: string[] = [];
    for (let i = 0; i < 4; i++) {
      viste.push(domanda(gioco!).id);
      gioco!.rispondi(perChiave.get(domanda(gioco!).id)!.classe);
      gioco!.avanti();
    }
    const quinta = domanda(gioco!).id;
    expect(inCorso(deposito, 'valuta')).toEqual({ risposte: 4, totale: 10 });

    const ripresa = await avviaValuta({ file, dati, storage: a.storage, run: RUN_2, deposito });
    expect(ripresa!.stato()).toMatchObject({ numero: 5, totale: 10, punti: 4 });
    expect(domanda(ripresa!).id).toBe(quinta);
    const resto = finisci(ripresa!);
    await ripresa!.salvata();
    expect(new Set([...viste, ...resto]).size).toBe(10);
    expect(a.runs).toHaveLength(1);
    expect(a.runs[0]!.id).toBe(RUN_1);
    expect(deposito.voci.size).toBe(0);

    await avvia({ deposito });
    const nuova = await avviaValuta({ file, dati, storage: a.storage, run: RUN_2, deposito, nuova: true });
    expect(nuova!.stato()).toMatchObject({ numero: 1, punti: 0 });
  });

  it('posizione sparita dai dati o bozza rovinata: si va avanti', async () => {
    const deposito = depositoFinto();
    const { gioco } = await avvia({ deposito });
    const prima = domanda(gioco!).id;
    const ridotto = { formatVersion: 1, posizioni: voci.filter((v) => v.key !== prima) };
    const ripresa = await avviaValuta({ file: ridotto, dati, storage: archivioFinto().storage, run: RUN_2, deposito });
    expect(ripresa!.stato()).toMatchObject({ numero: 1, totale: 9 });
    deposito.setItem('gioco-in-corso:valuta', '{rotto');
    const nuova = await avviaValuta({ file, dati, storage: archivioFinto().storage, run: RUN_2, deposito });
    expect(nuova!.stato()).toMatchObject({ numero: 1, totale: 10 });
  });

  it('scritture fallite: avviso, e il risultato si salva la volta dopo', async () => {
    const deposito = depositoFinto();
    const { a, gioco } = await avvia({ deposito });
    a.guasti.risposte = true;
    a.guasti.runs = true;
    gioco!.rispondi('pari');
    await gioco!.salvata();
    expect(gioco!.stato().avviso).toBe('risposta');
    gioco!.avanti();
    finisci(gioco!);
    await gioco!.salvata();
    expect(a.runs).toHaveLength(0);
    a.guasti.runs = false;
    const dopo = await avviaValuta({ file, dati, storage: a.storage, run: RUN_2, deposito });
    expect(a.runs.map((r) => r.id)).toEqual([RUN_1]);
    expect(dopo!.stato()).toMatchObject({ fase: 'domanda', numero: 1, record: a.runs[0]!.score });
  });

  it('voci rovinate scartate; senza voci usabili non si comincia', async () => {
    const v = voci[0]!;
    const rotte = [
      null, { ...v, depth: VALUTA.profonditaMin - 1 }, { ...v, cp: 60 }, { ...v, classe: 'nero' }, { ...v, key: 'non una posizione' },
      { ...v, src: '' },
    ] as VoceValuta[];
    const { gioco } = await avvia({ file: { formatVersion: 1, posizioni: rotte } });
    expect(gioco).toBeNull();
    const una = await avvia({ file: { formatVersion: 1, posizioni: [...rotte, voci[1]!] } });
    expect(una.gioco!.stato()).toMatchObject({ totale: 1 });
  });
});
