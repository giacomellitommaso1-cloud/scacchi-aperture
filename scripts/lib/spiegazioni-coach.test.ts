// Regole di scrittura delle spiegazioni del coach (DECISIONS, correzioni a V1-047), sui dati veri e su esempi rotti,
// e pubblicazione dei testi (SPEC 3.8).
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { fraseDi, loadLexicon, verifyExplanation } from '../../src/core/explain';
import type { ExplainData } from '../../src/core/explain';
import type { Explanation, Fact, PositionRecord } from '../../src/core/model';
import { controllaRegole, leggiSpiegazioniCoach, motiviCoach, pubblicaCoach } from './spiegazioni-coach';
import { caricaContesto } from './validate/contesto';
import { controllaEffetti } from './validate/effetti-indipendente';
import { indiceDi } from './validate/indice';
import { LESSICO_FILE } from './validate/v6-spiegazioni';

const RADICE = join(__dirname, '../..');
const CARTELLA = join(RADICE, 'data/manual/spiegazioni');
const ctx = caricaContesto({ radice: RADICE, locale: true });
const idx = indiceDi(ctx);
const lessicoLetto = ctx.leggiJson(LESSICO_FILE);
if (!lessicoLetto.ok) throw new Error(lessicoLetto.motivo);
const lessico = loadLexicon(lessicoLetto.valore, { sources: ctx.registro });
const nomiIt = new Map([...idx.aperture.values()].flatMap((a) => (a.nameIt ? [[a.name, a.nameIt] as const] : [])));
const dati: ExplainData = {
  nameIt: (n) => nomiIt.get(n),
  position: (k) => idx.posizioni.get(k),
  tree: (id) => idx.alberi.get(id),
  opening: (id) => idx.aperture.get(id),
  puzzle: (id) => idx.puzzle.get(id),
  principle: (id) => idx.principi.get(id),
  history: (k) => idx.storia.get(k),
};

const vere = leggiSpiegazioniCoach(CARTELLA).map((v) => ({ dove: `${v.file}#${v.n}`, x: v.x, repertorio: v.repertorio }));

describe('spiegazioni del coach: i dati veri', () => {
  it('ci sono spiegazioni da controllare', () => expect(vere.length).toBeGreaterThanOrEqual(76));
  it('rispettano le regole di scrittura 1, 2 e 3', () => {
    expect(vere.flatMap(({ dove, x, repertorio }) => controllaRegole(x, repertorio, dati).map((e) => `${dove}: ${e}`))).toEqual([]);
  });
  it('passano verifyExplanation e controllaEffetti', { timeout: 180_000 }, () => {
    const scarti = vere.flatMap(({ dove, x }) => [
      ...verifyExplanation(x, dati, lessico).issues.map((e) => `${dove}: ${e.path} ${e.reason}`),
      ...controllaEffetti(x).map((e) => `${dove}: ${e}`),
    ]);
    expect(scarti).toEqual([]);
  });
});

describe('spiegazioni del coach: gli esempi rotti sono rifiutati', () => {
  // Posizione dopo 1.d4, tocca al Nero: una linea «Q» comincia con una mossa del Bianco.
  const rotta = (deep: string, facts: Fact[] = []): Explanation => ({
    pos: 'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -',
    move: 'd7d5', type: 'mossa', author: 'coach', base: 'Testo di prova.', deep, facts, src: ['team-text'],
  });
  const regole = (deep: string, facts: Fact[] = []): string[] => controllaRegole(rotta(deep, facts), 'b').map((e) => e.slice(0, 8));

  it.each([
    'Il tuo passo seguente è [[l:Q:c1f4 c7c5]].',
    'Contro l\'alfiere c\'è [[l:Q:c1f4 c7c5]].',
    'La tua mossa è [[l:Q:c1f4]].',
    'Tu rispondi con [[l:Q:c1f4]].',
  ])('regola 1: %s', (deep) => expect(regole(deep)).toContain('regola 1'));
  // Dopo 1.d4 d5 2.Bf4: la posizione in cui la linea riparte, senza ripetere la mossa della premessa.
  const DOPO = 'rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -';
  it('regola 1: la forma con «Se il Bianco gioca» passa', () => {
    expect(regole(`Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:${DOPO}:c7c5]].`)).toEqual([]);
  });
  it('regola 1: la linea non ricomincia con la mossa della premessa (V2-027)', () => {
    expect(regole('Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:Q:c1f4 c7c5]].')).toContain('regola 1');
    expect(regole('Se il Bianco gioca [[l:Q:c1f4]]. In quel caso la tua mossa è [[l:Q:c1f4 c7c5]].')).toContain('regola 1');
  });
  it.each([
    'Il piano è semplice.', 'L\'idea è questa.', 'Il Nero prepara una casa.', 'Il Bianco vuole il centro.', 'Il Bianco deve decidere.',
    'Lo fanno quasi tutti.', 'È poco conosciuta.', 'È di gran lunga la scelta.', 'È la più aggressiva.', 'È il massimo.',
    'È una strada meno battuta.', 'È quella da conoscere bene.', 'Di solito si fa così.', 'È la mossa giusta.',
  ])('regola 2: %s', (deep) => expect(regole(deep)).toContain('regola 2'));
  it('regola 2: «di solito» sopra il 50% passa', () => {
    const fatto: Fact = { type: 'frequenza', pos: 'x', level: 2, uci: 'c1f4', percent: 60, top: true };
    expect(regole('Di solito si fa così [[f:1]].', [fatto])).toEqual([]);
  });
  it('regola 2: «di solito» serve sopra il 50% anche nella somma di tutte le partite', () => {
    const fatto: Fact = { type: 'frequenza', pos: 'x', level: 2, uci: 'c1f4', percent: 60, top: true };
    const conta = (games: number, mia: number) => ({ src: 'prova', games, white: games, draws: 0, black: 0, otherGames: games - mia, moves: [{ uci: 'c1f4', games: mia, white: mia, draws: 0, black: 0 }] });
    const controlla = (altraFascia: number) => controllaRegole(rotta('Di solito si fa così [[f:1]].', [fatto]), 'b', { position: () => ({ key: 'x', stats: { 2: conta(100, 60), 3: conta(900, altraFascia) } }) });
    expect(controlla(600)).toEqual([]);
    expect(controlla(300).join()).toContain('regola 2'); // 360 su 1000
  });
  it('regola 3', () => {
    expect(regole('L\'analisi continua con [[l:Q:c1f4 c7c5]].')).toContain('regola 3');
    expect(regole(`Se il Bianco gioca [[l:Q:c1f4]], per l\'analisi una possibile continuazione è [[l:${DOPO}:c7c5 e2e3]].`)).toEqual([]);
  });
});

describe('pubblicazione dei testi del coach', () => {
  const voci = leggiSpiegazioniCoach(CARTELLA);
  const buona = voci[0]!;
  const auto = (): Map<string, PositionRecord> => new Map([[buona.x.pos, { key: buona.x.pos }]]);
  const sctx = { sources: ctx.registro };
  it('il testo verificato sostituisce quello automatico', { timeout: 60_000 }, () => {
    const records = auto();
    const e = pubblicaCoach([buona], records, dati, lessico, sctx);
    expect(e).toEqual({ pubblicate: 1, cadute: [] });
    expect(records.get(buona.x.pos)!.explanations![buona.x.move!]).toEqual({ ...buona.x, you: buona.repertorio }); // il colore del «tu» si pubblica
  });
  it('il testo che non passa cade, con il motivo, e l\'automatico resta', () => {
    const records = auto();
    const rotta = { ...buona, x: { ...buona.x, base: 'Il Nero vince la donna. Poi vince ancora.' } };
    const e = pubblicaCoach([rotta], records, dati, lessico, sctx);
    expect(e.pubblicate).toBe(0);
    expect(e.cadute).toMatchObject([{ file: buona.file, n: 0, mossa: buona.x.move }]);
    expect(e.cadute[0]!.motivo).not.toBe('');
    expect(records.get(buona.x.pos)!.explanations).toBeUndefined();
  });
  it('stessa mossa: vince il testo del colore che muove in `pos`, poi l\'ordine dei file', { timeout: 60_000 }, () => {
    const mosso = buona.x.pos.split(' ')[1] as 'w' | 'b';
    const altro = mosso === 'w' ? 'b' : 'w';
    const primo = { ...buona, file: 'a.json', repertorio: altro as 'w' | 'b' };
    const secondo = { ...buona, file: 'z.json', repertorio: mosso };
    const records = auto();
    const e = pubblicaCoach([primo, secondo], records, dati, lessico, sctx);
    expect(e.pubblicate).toBe(1);
    expect(e.cadute).toMatchObject([{ file: 'a.json' }]);
    expect(records.get(buona.x.pos)!.explanations![buona.x.move!]!.you).toBe(mosso);
    const pari = pubblicaCoach([secondo, { ...secondo, file: 'zz.json' }], auto(), dati, lessico, sctx);
    expect(pari.cadute).toMatchObject([{ file: 'zz.json' }]);
  });
  it('una frase sulla frequenza senza il fatto che la provi fa cadere il testo', { timeout: 60_000 }, () => {
    const gonfiata = { ...buona, x: { ...buona.x, deep: `${buona.x.deep} Molti la giocano.` } };
    const e = pubblicaCoach([gonfiata], auto(), dati, lessico, sctx);
    expect(e.pubblicate).toBe(0);
    expect(e.cadute[0]!.motivo).toMatch(/senza un fatto che la provi/);
  });
  it('la frase scritta a mano (facoltativa) è controllata, pubblicata e vince su quella calcolata', { timeout: 60_000 }, () => {
    // La frase calcolata dai fatti, riscritta a mano: passa; una inventata fa cadere il testo.
    const voce = voci.find((v) => fraseDi(v.x) !== undefined && !fraseDi(v.x)!.includes('[['))!;
    const scritta = fraseDi(voce.x)!;
    const records = new Map<string, PositionRecord>([[voce.x.pos, { key: voce.x.pos }]]);
    expect(pubblicaCoach([{ ...voce, x: { ...voce.x, frase: scritta } }], records, dati, lessico, sctx)).toEqual({ pubblicate: 1, cadute: [] });
    const pubblicata = records.get(voce.x.pos)!.explanations![voce.x.move!]!;
    expect(pubblicata.frase).toBe(scritta);
    expect(fraseDi({ ...pubblicata, facts: [] })).toBe(scritta);
    const motivi = motiviCoach({ ...voce, x: { ...voce.x, frase: 'Dà matto in una mossa.' } }, dati, lessico, sctx);
    expect(motivi.join(' | ')).toMatch(/^frase: /);
  });
  it('posizione non pubblicata: cade', () => {
    expect(pubblicaCoach([buona], new Map(), dati, lessico, sctx).cadute).toHaveLength(1);
  });
});
