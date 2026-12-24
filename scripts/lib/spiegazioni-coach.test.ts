// Regole di scrittura delle spiegazioni del coach (DECISIONS, correzioni a V1-047), sui dati veri e su esempi rotti.
//  1. «Tu» solo per mosse del colore del repertorio; una linea che comincia con una mossa avversaria è introdotta da «Se il ... gioca».
//  2. Niente intenzioni, superlativi o frequenze senza fatto.
//  3. «Analisi» solo per la prima mossa di una linea; oltre, «una possibile continuazione è».
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadLexicon, verifyExplanation } from '../../src/core/explain';
import type { ExplainData } from '../../src/core/explain';
import type { Explanation, Fact } from '../../src/core/model';
import { caricaContesto } from './validate/contesto';
import { controllaEffetti } from './validate/effetti-indipendente';
import { indiceDi } from './validate/indice';
import { LESSICO_FILE } from './validate/v6-spiegazioni';

const RADICE = join(__dirname, '../..');
const CARTELLA = join(RADICE, 'data/manual/spiegazioni');
type Colore = 'w' | 'b';
const NOME = { w: 'Bianco', b: 'Nero' } as const;
const altro = (c: Colore): Colore => (c === 'w' ? 'b' : 'w');

const LINEA = /\[\[l:([^:\]]+):([^\]]+)\]\]/g;
const frasi = (testo: string): string[] => testo.split(/(?<=[.?!])\s+(?=[\p{Lu}«[])/u);
const senzaMarkup = (frase: string): string => frase.replace(/\[\[[^\]]*\]\]/g, ' ');
/** Colore che muove per primo in una linea: P = posizione spiegata, Q = dopo la mossa spiegata. */
const primoColore = (x: Explanation, base: string): Colore => {
  const lato = x.pos.split(' ')[1] as Colore;
  return base === 'P' ? lato : altro(lato);
};

const VIETATE = /\bpian[oi]\b|\bidea\b|\bprepar\p{L}*|\bvuole\b|\bvogliono\b|\bdeve\b|\bdevono\b|\bdevi\b|\bdovr\p{L}*|quasi tutti|poco conosciut|di gran lunga|più aggressiv|il massimo|meno battut|da conoscere bene/iu;
/** Introduce una mossa del repertorio: la linea che segue la contiene. */
const TUA = /(?:\btua (?:mossa|risposta)(?: ora| dopo)? è(?: lo scambio)?|\b[Tt]u (?:rispondi|giochi|fermi lo scacco)(?: con)?) \[\[l:([^:\]]+):([^\]]+)\]\]/gu;

function controllaRegole(x: Explanation, repertorio: Colore): string[] {
  const errori: string[] = [];
  for (const testo of [x.base, x.deep]) {
    for (const frase of frasi(testo)) {
      const pulita = senzaMarkup(frase);
      const linee = [...frase.matchAll(LINEA)].map((m) => ({ base: m[1]!, mosse: m[2]!.split(' ') }));
      const fatti = [...frase.matchAll(/\[\[f:(\d+)\]\]/g)].map((m) => x.facts[Number(m[1]) - 1]).filter((f): f is Fact => f !== undefined);
      const err = (regola: number, motivo: string): void => void errori.push(`regola ${regola}: ${motivo} — ${pulita.trim()}`);

      for (const l of linee) {
        const primo = primoColore(x, l.base);
        if (l.mosse.length < 2 || primo === repertorio) continue;
        const introdotta = new RegExp(`Se il ${NOME[primo]} [^\\[]*\\[\\[l:${l.base}:${l.mosse[0]}\\]\\]`, 'u');
        if (!introdotta.test(frase)) err(1, `linea che comincia con una mossa avversaria senza «Se il ${NOME[primo]} gioca»`);
      }
      for (const m of frase.matchAll(TUA)) {
        const primo = primoColore(x, m[1]!);
        const mosse = m[2]!.split(' ');
        const tua = primo === repertorio || mosse.length > 1;
        if (!tua) err(1, '«tu» per una mossa dell\'avversario');
      }

      const vietata = VIETATE.exec(pulita);
      if (vietata) err(2, `«${vietata[0]}»`);
      if (/di solito|solitamente/iu.test(pulita) && !fatti.some((f) => f.type === 'frequenza' && f.percent > 50)) err(2, '«di solito» senza una frequenza sopra il 50%');
      if (/(?:mossa|scelta) giusta/iu.test(pulita) && !fatti.some((f) => f.type === 'migliore')) err(2, '«mossa giusta» senza il fatto «migliore»');

      if (/analisi/iu.test(pulita) && linee.some((l) => l.mosse.length > 1) && !/una possibile continuazione/iu.test(pulita)) err(3, '«analisi» per una linea di più mosse');
    }
  }
  return errori;
}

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

const vere = readdirSync(CARTELLA)
  .filter((f) => f.endsWith('.json'))
  .sort()
  .flatMap((file) => {
    const { explanations } = JSON.parse(readFileSync(join(CARTELLA, file), 'utf8')) as { explanations: Explanation[] };
    // Il nome del file comincia con il colore del repertorio: «w2-…» Bianco, «b2-…» Nero.
    return explanations.map((x, i) => ({ dove: `${file}#${i}`, x, repertorio: file[0] as Colore }));
  });

describe('spiegazioni del coach: i dati veri', () => {
  it('ci sono spiegazioni da controllare', () => expect(vere.length).toBeGreaterThanOrEqual(76));
  it('rispettano le regole di scrittura 1, 2 e 3', () => {
    expect(vere.flatMap(({ dove, x, repertorio }) => controllaRegole(x, repertorio).map((e) => `${dove}: ${e}`))).toEqual([]);
  });
  it('passano verifyExplanation e controllaEffetti', { timeout: 60_000 }, () => {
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
  it('regola 1: la forma con «Se il Bianco gioca» passa', () => {
    expect(regole('Se il Bianco gioca [[l:Q:c1f4]], la tua mossa è [[l:Q:c1f4 c7c5]].')).toEqual([]);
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
  it('regola 3', () => {
    expect(regole('L\'analisi continua con [[l:Q:c1f4 c7c5]].')).toContain('regola 3');
    expect(regole('Se il Bianco gioca [[l:Q:c1f4]], per l\'analisi una possibile continuazione è [[l:Q:c1f4 c7c5]].')).toEqual([]);
  });
});
