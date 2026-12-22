// Prove dei dati del modulo Principi del corso (V1-055). Le posizioni vengono da linee di `public/data/openings.json.gz`
// (fonte `chess-openings`). Legalità, `expect` esatto e `check: 'principio'` passano dai controlli condivisi di `corso-controlli.ts`;
// in più ogni frase dei testi su case, pezzi, attacchi e conti è verificata con chess.js.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { Chess } from 'chess.js';
import type { Square } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { attacchiDifese, centro, sicurezzaRe, sviluppo, torriCollegate } from '../../src/core/chess';
import { registryFrom, validateCourseFile } from '../../src/core/model';
import type { SourceRef } from '../../src/core/model';
import { MATERIAL_VALUES } from '../../src/core/params';
import { problemiEsempio, problemiEsercizi, problemiLezione, uciDi } from './corso-controlli';
import type { ContestoCorso } from './corso-controlli';
import { FILE_VALUTAZIONI_CORSO, valutazioneDi, valutazioniDaFile } from './corso-valutazioni';
import { caseCitate, giudizi, pezziFuoriPosto, posizioniLungo, trova } from './corso-testi';

const RADICE = join(__dirname, '../..');
const DIR = join(RADICE, 'data/manual/corso');
const leggi = (rel: string): unknown => JSON.parse(readFileSync(join(RADICE, rel), 'utf8'));
const zip = (rel: string): unknown => JSON.parse(gunzipSync(readFileSync(join(RADICE, rel))).toString('utf8'));
const fonti = (leggi('public/data/sources.json') as { sources: SourceRef[] }).sources;
const principi = (leggi('data/manual/principi.json') as { principles: { id: string; check: string; text: string }[] }).principles;
const nomi = readdirSync(DIR).filter((n) => /^principi-.*\.json$/.test(n)).sort();
const file = (n: string): unknown => leggi(`data/manual/corso/${n}`);

type Passo = { type: string; fen?: string; expect?: string[]; avoid?: string[]; check?: string; principle?: string; theme?: string; prompt?: string; text?: string; src?: string; count?: number };
type Lezione = { id: string; status: string; module: string; order: number; steps: Passo[] };
const lezioni = nomi.flatMap((n) => (file(n) as { lessons: Lezione[] }).lessons);

const nPuzzle = (tema: string): number | undefined => {
  try { return (zip(`public/data/puzzles/t-${tema}.json.gz`) as { puzzles: unknown[] }).puzzles.length; } catch { return undefined; }
};
const ctx: ContestoCorso = {
  fonti: new Set(fonti.map((f) => f.id)),
  puzzleDelTema: nPuzzle,
  puzzle: () => undefined,
  principi: new Map(principi.map((p) => [p.id, p.check])),
  valutazioni: valutazioniDaFile(leggi(FILE_VALUTAZIONI_CORSO), registryFrom(fonti)),
};

const valutata = (fen: string) => {
  const r = valutazioneDi(fen, ctx.valutazioni!);
  return 'motivo' in r ? undefined : r.eval;
};
const lezione = (id: string): Lezione => trova(lezioni.find((l) => l.id === id), `lezione ${id} non trovata`);
const esempio = (id: string, i = 0): Passo => trova(lezione(id).steps.filter((s) => s.type === 'esempio')[i], `${id}: manca l'esempio ${i + 1}`);
const testiDi = (l: Lezione): string => l.steps.map((s) => s.text ?? s.prompt ?? '').join(' ');
const dopo = (fen: string, mossa: string): Chess => { const g = new Chess(fen); g.move(uciDi(mossa)); return g; };
const pezzo = (fen: string, casa: string): string => { const p = new Chess(fen).get(casa as Square); return p ? p.color + p.type : ''; };
const mosseDa = (fen: string, casa: string): number => new Chess(fen).moves({ square: casa as Square }).length;

/** Tutte le posizioni (primi quattro campi) che si incontrano nelle linee dell'archivio delle aperture. */
const posizioniAperture = (() => {
  const viste = new Set<string>();
  for (const o of (zip('public/data/openings.json.gz') as { openings: { uci: string[] }[] }).openings) {
    const g = new Chess();
    for (const m of o.uci) { g.move(uciDi(m)); viste.add(g.fen().split(' ').slice(0, 4).join(' ')); }
  }
  return viste;
})();

/** Frasi di ogni lezione, verificate con chess.js. Ogni funzione restituisce le frasi false (vuoto = tutto vero). */
type Affermazioni = Record<string, boolean>;
const falso = (a: Affermazioni): string[] => Object.entries(a).filter(([, v]) => !v).map(([k]) => k);
const T: Record<string, (passi: Passo[]) => string[]> = {
  'principi-01-sviluppo': ([s]) => {
    const f = s!.fen!;
    return falso({
      'muove il Bianco': new Chess(f).turn() === 'w',
      'cavallo già in f3, cavallo in b1 e alfieri in c1 e f1': pezzo(f, 'f3') === 'wn' && pezzo(f, 'b1') === 'wn' && pezzo(f, 'c1') === 'wb' && pezzo(f, 'f1') === 'wb',
      'l\'alfiere in c1 non ha mosse': mosseDa(f, 'c1') === 0,
      'davanti ha i pedoni in b2 e d2': pezzo(f, 'b2') === 'wp' && pezzo(f, 'd2') === 'wp',
      'l\'alfiere in a6 conta come sviluppato ma è tra le mosse sbagliate': sviluppo(dopo(f, 'f1a6').fen()).bianco.case.includes('a6') && s!.avoid!.includes('f1a6'),
      'il pedone in b7 può catturarlo': pezzo(f, 'b7') === 'bp' && dopo(f, 'f1a6').moves({ verbose: true }).some((m) => m.from === 'b7' && m.to === 'a6'),
      'il motore cattura con quel pedone e il Bianco non può riprendere in a6': (() => {
        const presa = valutata(dopo(f, 'f1a6').fen())?.pvs[0]!.moves[0];
        if (presa === undefined) return false;
        const g = dopo(f, 'f1a6'); g.move(uciDi(presa));
        return presa === 'b7a6' && !g.moves({ verbose: true }).some((m) => m.to === 'a6' && m.captured);
      })(),
    });
  },
  'principi-02-centro': ([s]) => {
    const f = s!.fen!;
    const solo = (casa: Square): number => {
      const g = new Chess('7k/8/8/8/8/8/8/7K w - - 0 1');
      g.remove('h1'); g.put({ type: 'k', color: 'w' }, 'e1'); g.put({ type: 'n', color: 'w' }, casa);
      return g.moves({ square: casa }).length;
    };
    const d4 = dopo(f, 'd2d4');
    return falso({
      'un cavallo in d4 controlla 8 case': solo('d4') === 8,
      'nell\'angolo a1 solo 2': solo('a1') === 2,
      'muove il Bianco, pedoni in e4 ed e5': new Chess(f).turn() === 'w' && pezzo(f, 'e4') === 'wp' && pezzo(f, 'e5') === 'bp',
      'con il pedone in d4 i pedoni al centro sono due': centro(d4.fen()).bianco.pedoni.length === 2 && s!.expect!.includes('d2d4'),
      'ogni mossa giusta fa crescere pedoni o attacchi al centro senza far calare l\'altro': s!.expect!.every((m) => {
        const prima = centro(f).bianco;
        const poi = centro(dopo(f, m).fen()).bianco;
        return poi.pedoni.length >= prima.pedoni.length && poi.attacchi >= prima.attacchi && poi.pedoni.length + poi.attacchi > prima.pedoni.length + prima.attacchi;
      }),
      'il Nero può catturarlo con pedone, alfiere e cavallo': d4.moves({ verbose: true }).filter((m) => m.to === 'd4').map((m) => m.piece).sort().join() === 'b,n,p',
    });
  },
  'principi-03-sicurezza-re': ([a, b]) => falso({
    'muove il Bianco': new Chess(a!.fen!).turn() === 'w' && new Chess(b!.fen!).turn() === 'w',
    'il re è sulla casa di partenza': sicurezzaRe(a!.fen!).bianco.suCasaIniziale,
    'con una mossa il re va di due case e la torre gli passa accanto dall\'altra parte': ([['e1g1', 'g1', 'f1', 'h1'], ['e1c1', 'c1', 'd1', 'a1']] as const).every(([m, re, torre, angolo]) => {
      const poi = dopo(b!.fen!, m).fen();
      return pezzo(poi, re) === 'wk' && pezzo(poi, torre) === 'wr' && pezzo(poi, angolo) === '' && pezzo(poi, 'e1') === '';
    }),
    'tra il re e la torre in h1 non c\'è nessuno': pezzo(a!.fen!, 'h1') === 'wr' && pezzo(a!.fen!, 'f1') === '' && pezzo(a!.fen!, 'g1') === '',
    'il primo esempio ha il solo arrocco corto': a!.expect!.join() === 'e1g1',
    'nel secondo esempio si arrocca da tutte e due le parti': [...b!.expect!].sort().join() === 'e1c1,e1g1',
    'corto: re in g1 e torre in f1': pezzo(dopo(b!.fen!, 'e1g1').fen(), 'g1') === 'wk' && pezzo(dopo(b!.fen!, 'e1g1').fen(), 'f1') === 'wr',
    'lungo: re in c1 e torre in d1': pezzo(dopo(b!.fen!, 'e1c1').fen(), 'c1') === 'wk' && pezzo(dopo(b!.fen!, 'e1c1').fen(), 'd1') === 'wr',
  }),
  'principi-04-stesso-pezzo': ([s]) => {
    const f = s!.fen!;
    const presa = dopo(f, 'c3d5');
    const riprese = presa.moves({ verbose: true }).filter((m) => m.to === 'd5' && m.captured === 'n');
    return falso({
      'muove il Bianco': new Chess(f).turn() === 'w',
      'il cavallo in c3 si è già mosso': pezzo(f, 'c3') === 'wn' && pezzo(f, 'b1') === '',
      'l\'altro cavallo e i due alfieri sono a casa': pezzo(f, 'g1') === 'wn' && pezzo(f, 'c1') === 'wb' && pezzo(f, 'f1') === 'wb',
      'le mosse giuste muovono solo pezzi ancora a casa': s!.expect!.every((m) => ['b1', 'c1', 'f1', 'g1'].includes(m.slice(0, 2))),
      'il cavallo può catturare il pedone in d5': pezzo(f, 'd5') === 'bp' && presa.history({ verbose: true })[0]!.captured === 'p',
      'il Nero riprende con il cavallo o con la donna': riprese.map((m) => m.piece).sort().join() === 'n,q',
      'dopo ogni ripresa il Bianco non può riprendere in d5': riprese.every((r) => {
        const g = dopo(f, 'c3d5'); g.move(r);
        return !g.moves({ verbose: true }).some((m) => m.to === 'd5' && m.captured);
      }),
      'il cavallo vale 3 e il pedone 1': MATERIAL_VALUES.n === 3 && MATERIAL_VALUES.p === 1,
    });
  },
  'principi-05-donna-presto': ([s]) => {
    const f = s!.fen!;
    const f6 = dopo(f, 'g8f6');
    const risposte = f6.moves({ verbose: true });
    const conDonnaFerma = risposte.filter((m) => m.from !== 'g4');
    return falso({
      'la donna vale più di tutti': Object.entries(MATERIAL_VALUES).every(([t, v]) => t === 'q' || v < MATERIAL_VALUES.q),
      'muove il Nero, donna bianca in g4': new Chess(f).turn() === 'b' && pezzo(f, 'g4') === 'wq',
      'l\'unica mossa giusta è il cavallo in f6, che attacca la donna in g4': s!.expect!.join() === 'g8f6' && f6.attackers('g4', 'b').includes('f6'),
      'se la donna resta in g4 il cavallo la cattura': conDonnaFerma.length > 0 && conDonnaFerma.every((m) => {
        const g = new Chess(f6.fen()); g.move(m);
        return g.moves({ verbose: true }).some((x) => x.from === 'f6' && x.to === 'g4' && x.captured === 'q');
      }),
      'con le mosse migliori la donna va in g3': valutata(f6.fen())?.pvs[0]!.moves[0] === 'g4g3',
      'con le altre uscite di cavallo il motore porta la donna a catturare in g7': s!.avoid!.length > 0 && s!.avoid!.every((m) => {
        const g = dopo(f, m);
        return (m.startsWith('g8') || m.startsWith('b8')) && valutata(g.fen())?.pvs[0]!.moves[0] === 'g4g7';
      }),
      'il cavallo in h6 attacca la donna ma non è tra le mosse giuste': s!.avoid!.includes('g8h6') && dopo(f, 'g8h6').attackers('g4', 'b').includes('h6'),
    });
  },
  'principi-06-pezzi-indifesi': ([s]) => {
    const f = s!.fen!;
    const presa = dopo(f, s!.expect![0]!);
    const ultima = presa.history({ verbose: true })[0]!;
    return falso({
      'muove il Nero': new Chess(f).turn() === 'b',
      'il cavallo bianco ha appena preso un pedone in e5': (() => {
        const g = new Chess();
        for (const m of ['e2e4', 'e7e5', 'g1f3', 'b8c6']) g.move(uciDi(m));
        const m = g.move(uciDi('f3e5'));
        return m.captured === 'p' && m.piece === 'n' && g.fen() === f;
      })(),
      'cavallo bianco in e5 attaccato e senza difesa': attacchiDifese(f).some((a) => a.casa === 'e5' && a.lato === 'bianco' && a.pezzo === 'n' && a.indifeso === true),
      'una sola presa, quella in e5': s!.expect!.length === 1 && ultima.to === 'e5' && ultima.captured === 'n',
      'nessun pezzo bianco può riprendere in e5': !presa.moves({ verbose: true }).some((m) => m.to === 'e5' && m.captured),
      'il cavallo vale 3 e il pedone 1': MATERIAL_VALUES.n === 3 && MATERIAL_VALUES.p === 1,
      'il Bianco ha un pedone in più preso e un cavallo in meno': presa.board().flat().filter((p) => p?.color === 'b' && p.type === 'p').length === 7 && presa.board().flat().filter((p) => p?.color === 'w' && p.type === 'n').length === 1,
    });
  },
  'principi-07-torri-collegate': ([s]) => {
    const f = s!.fen!;
    const tra = ['b1', 'c1', 'd1', 'e1'];
    return falso({
      'muove il Bianco, torri in a1 e f1': new Chess(f).turn() === 'w' && pezzo(f, 'a1') === 'wr' && pezzo(f, 'f1') === 'wr',
      'tra le torri c\'è solo la donna': tra.map((c) => pezzo(f, c)).join('') === 'wq' && pezzo(f, 'd1') === 'wq',
      'ogni mossa giusta è della donna': s!.expect!.every((m) => m.startsWith('d1')),
      'dopo ogni mossa giusta le case sono vuote e le torri si difendono': s!.expect!.every((m) => {
        const g = dopo(f, m);
        return tra.every((c) => !g.get(c as Square)) && torriCollegate(g.fen()).bianco.collegate && g.attackers('a1', 'w').includes('f1') && g.attackers('f1', 'w').includes('a1');
      }),
    });
  },
};

/** Case citate in ogni lezione: cambiare il testo obbliga a rivedere le affermazioni di `T`. */
const CASE: Record<string, string[]> = {
  'principi-01-sviluppo': ['a6', 'b1', 'b2', 'b7', 'b8', 'c1', 'c8', 'd2', 'f1', 'f3', 'f8', 'g1', 'g8'],
  'principi-02-centro': ['a1', 'd4', 'd5', 'e4', 'e5'],
  'principi-03-sicurezza-re': ['c1', 'd1', 'f1', 'g1', 'h1'],
  'principi-04-stesso-pezzo': ['c3', 'd5'],
  'principi-05-donna-presto': ['f6', 'g3', 'g4', 'g7', 'h6'],
  'principi-06-pezzi-indifesi': ['e5'],
  'principi-07-torri-collegate': ['a1', 'f1'],
};
/** Frasi che non parlano delle posizioni degli esempi, verificate a parte in `T`: la regola generale del centro e il pedone già catturato. */
const FUORI: Record<string, string[]> = { 'principi-02-centro': ['cavallo in d4'], 'principi-06-pezzi-indifesi': ['pedone in e5'] };
/** Id del principio usato da ogni esempio (`materiale` = check senza principio). */
const PRINCIPI_ESEMPI: Record<string, string[]> = {
  'principi-01-sviluppo': ['sviluppo'],
  'principi-02-centro': ['centro'],
  'principi-03-sicurezza-re': ['sicurezza-re', 'sicurezza-re'],
  'principi-04-stesso-pezzo': ['sviluppo'],
  'principi-05-donna-presto': ['sviluppo'],
  'principi-06-pezzi-indifesi': ['materiale'],
  'principi-07-torri-collegate': ['torri-collegate'],
};
const esempiDi = (l: Lezione): Passo[] => l.steps.filter((s) => s.type === 'esempio');

describe('modulo Principi del corso', () => {
  it('ci sono 7 file, passano validateCourseFile e sono bozze del modulo principi, con order da 1 a 7', () => {
    expect(nomi.length).toBe(7);
    for (const n of nomi) expect(validateCourseFile(file(n), { sources: registryFrom(fonti) }), n).toEqual([]);
    expect(lezioni.every((l) => l.status === 'bozza' && l.module === 'principi')).toBe(true);
    expect(lezioni.map((l) => l.order)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(lezioni.map((l) => l.id)).toEqual(nomi.map((n) => n.replace('.json', '')));
  });
  it('esempi ed esercizi passano i controlli condivisi (legalità, expect esatto, principio, fonte)', () => {
    for (const l of lezioni) expect(problemiLezione(l, ctx), l.id).toEqual([]);
  });
  it('ogni esempio usa il check previsto, con la fonte delle aperture', () => {
    for (const l of lezioni) {
      expect(esempiDi(l).map((s) => s.principle ?? s.check), l.id).toEqual(PRINCIPI_ESEMPI[l.id]);
      expect(esempiDi(l).every((s) => s.src === 'chess-openings'), l.id).toBe(true);
    }
  });
  it('ogni posizione degli esempi compare in una linea dell\'archivio delle aperture', () => {
    for (const l of lezioni) for (const s of esempiDi(l)) expect(posizioniAperture.has(s.fen!.split(' ').slice(0, 4).join(' ')), `${l.id} ${s.fen}`).toBe(true);
  });
  it('le frasi sulle case, i pezzi, gli attacchi e i conti sono vere', () => {
    expect(Object.keys(T).sort()).toEqual(lezioni.map((l) => l.id).sort());
    for (const l of lezioni) expect(T[l.id]!(esempiDi(l)), l.id).toEqual([]);
  });
  it('le case citate nei testi sono quelle verificate, e i pezzi nominati ci stanno', () => {
    for (const l of lezioni) {
      expect(caseCitate(testiDi(l)), l.id).toEqual(CASE[l.id]);
      const posizioni = esempiDi(l).flatMap((s) => [s.fen!, ...[...s.expect!, ...(s.avoid ?? [])].flatMap((m) => posizioniLungo(s.fen!, [m]).slice(1))]);
      expect(pezziFuoriPosto(testiDi(l), posizioni), l.id).toEqual(FUORI[l.id] ?? []);
    }
  });
  it('i testi non contengono giudizi che i dati non danno', () => {
    for (const l of lezioni) expect(giudizi(testiDi(l)), l.id).toEqual([]);
    for (const p of principi) expect(giudizi(p.text), p.id).toEqual([]);
  });
  it('il documento da approvare riporta gli stessi testi, posizioni e mosse dei file', () => {
    const doc = readFileSync(join(RADICE, 'docs/CORSO_DA_APPROVARE.md'), 'utf8').split('## Modulo Principi')[1]!;
    for (const l of lezioni) for (const s of l.steps) {
      for (const x of [s.text, s.prompt, s.fen, s.expect && `Mosse attese: ${s.expect.join(', ')}.`, s.avoid && `Mosse da evitare: ${s.avoid.join(', ')}.`]) {
        if (x) expect(doc, l.id).toContain(x);
      }
    }
  });
  it('esercizi: solo nella lezione dei pezzi indifesi, dal tema hangingPiece', () => {
    const e = lezioni.flatMap((l) => l.steps.filter((s) => s.type === 'esercizi').map((s) => ({ id: l.id, s })));
    expect(e.map((x) => [x.id, x.s.theme, x.s.count])).toEqual([['principi-06-pezzi-indifesi', 'hangingPiece', 5]]);
    expect(problemiEsercizi(e[0]!.s as never, ctx)).toEqual([]);
  });
});

describe('testi di principi.json allineati al codice', () => {
  const testo = (id: string): string => trova(principi.find((p) => p.id === id), `principio ${id} assente`).text;
  it('sviluppo: le otto case del testo sono quelle in cui un cavallo o alfiere non conta', () => {
    expect(caseCitate(testo('sviluppo'))).toEqual(['b1', 'b8', 'c1', 'c8', 'f1', 'f8', 'g1', 'g8']);
    for (const bianco of [true, false]) for (const f of 'abcdefgh') for (const tipo of ['n', 'b'] as const) {
      const casa = `${f}${bianco ? 1 : 8}` as Square;
      if (f === 'e') continue; // lì sta il re
      const g = new Chess('4k3/8/8/8/8/8/8/4K3 w - - 0 1');
      g.put({ type: tipo, color: bianco ? 'w' : 'b' }, casa);
      const n = sviluppo(g.fen())[bianco ? 'bianco' : 'nero'].sviluppati;
      expect(n, `${tipo}${casa}`).toBe(caseCitate(testo('sviluppo')).includes(casa) ? 0 : 1);
    }
  });
  it('sicurezza-re: il testo non parla del diritto di arroccare, che la definizione non usa', () => {
    expect(testo('sicurezza-re')).not.toMatch(/diritto/i);
    expect(testo('sicurezza-re')).toContain('in g con la torre in f');
    expect(testo('sicurezza-re')).toContain('in c con la torre in d');
  });
});

describe('modulo Principi: dati rotti', () => {
  const id = 'principi-01-sviluppo';
  it('expect incompleto o con una mossa in più, principio escluso o inesistente, fonte inventata', () => {
    const s = esempio(id);
    const tipi = (p: Partial<Passo>): string[] => problemiEsempio({ ...s, ...p }, ctx).map((x) => x.tipo);
    expect(tipi({})).toEqual([]);
    expect(tipi({ avoid: undefined })).toEqual(['expect']);
    expect(tipi({ expect: [...s.expect!, 'f1a6'], avoid: s.avoid!.filter((m) => m !== 'f1a6') })).toEqual(['expect', 'expect']);
    expect(tipi({ expect: s.expect!.slice(1) })).toEqual(['expect']);
    expect(tipi({ expect: [...s.expect!, 'd2d4'] })).toEqual(['expect']);
    expect(tipi({ principle: 'stesso-pezzo' })).toEqual(['check']);
    expect(tipi({ principle: 'boh' })).toEqual(['check']);
    expect(tipi({ principle: undefined })).toEqual(['check']);
    expect(tipi({ src: 'inventata' })).toEqual(['fonte']);
  });
  it('le frasi falliscono se la posizione cambia', () => {
    const senza = (lez: string, casa: string): string[] => {
      const passi = esempiDi(lezione(lez)).map((s, i) => {
        if (i > 0) return s;
        const g = new Chess(s.fen!);
        g.remove(casa as Square);
        return { ...s, fen: g.fen() };
      });
      try { return T[lez]!(passi); } catch (e) { return [`eccezione: ${(e as Error).message}`]; }
    };
    expect(senza(id, 'd2')).toContain('davanti ha i pedoni in b2 e d2');
    expect(senza('principi-04-stesso-pezzo', 'd5')).not.toEqual([]);
    expect(senza('principi-05-donna-presto', 'g4')).not.toEqual([]);
    expect(senza('principi-07-torri-collegate', 'd1')).not.toEqual([]);
  });
  it('un testo con una casa diversa viene visto', () => {
    const t = testiDi(lezione(id));
    expect(caseCitate(t.replace('in a6', 'in a5'))).not.toEqual(CASE[id]);
    expect(pezziFuoriPosto('il cavallo in f3', [esempio(id).fen!])).toEqual([]);
    expect(pezziFuoriPosto('il cavallo bianco in c6', [esempio(id).fen!])).toEqual(['cavallo bianco in c6']);
  });
});
