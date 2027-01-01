// Testi del coach (SPEC 3.8): regole di scrittura e pubblicazione. Un testo sostituisce quello automatico solo se passa i
// controlli con i dati del momento; altrimenti resta l'automatico e si dice quale è caduto e perché. Nessun testo si modifica qui.
//  1. «Tu» solo per mosse del colore del repertorio; una linea che comincia con una mossa avversaria è introdotta da «Se il ... gioca».
//     Una linea non ricomincia con la mossa che la premessa «Se il ... gioca» ha già introdotto (V2-027).
//  2. Niente intenzioni, superlativi o frequenze senza fatto.
//  3. «Analisi» solo per la prima mossa di una linea; oltre, «una possibile continuazione è».
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { FASCIA_UTENTE, verifyExplanation } from '../../src/core/explain';
import { statisticheDi } from '../../src/core/statistiche-fasce';
import type { ExplainData, Lexicon } from '../../src/core/explain';
import { validateExplanation } from '../../src/core/model';
import type { Explanation, Fact, PositionRecord, SourceCtx } from '../../src/core/model';
import { controllaEffetti } from './validate/effetti-indipendente';
import { controllaFrase } from './validate/frase-indipendente';
import { fontiNelTesto } from './validate/v6-spiegazioni';
import { controllaFrequenzeScritte } from './validate/fasce-testi';
import type { Level } from '../../src/core/model';

export type Colore = 'w' | 'b';
const NOME = { w: 'Bianco', b: 'Nero' } as const;
const altro = (c: Colore): Colore => (c === 'w' ? 'b' : 'w');

const LINEA = /\[\[l:([^:\]]+):([^\]]+)\]\]/g;
const frasi = (testo: string): string[] => testo.split(/(?<=[.?!])\s+(?=[\p{Lu}«[])/u);
const senzaMarkup = (frase: string): string => frase.replace(/\[\[[^\]]*\]\]/g, ' ');
/** Colore che muove per primo in una linea: P = posizione spiegata, Q = dopo la mossa spiegata, altrimenti la chiave della posizione. */
const primoColore = (x: Explanation, base: string): Colore => {
  const lato = x.pos.split(' ')[1] as Colore;
  return base === 'P' ? lato : base === 'Q' ? altro(lato) : (base.split(' ')[1] as Colore);
};
/** La premessa «Se il ... gioca [[l:base:mossa]]»: una mossa sola, da non ripetere in testa alle linee dello stesso testo. */
const PREMESSA = /Se il (?:Bianco|Nero) gioca \[\[l:([^:\]]+):([^\]\s]+)\]\]/gu;

const VIETATE = /\bpian[oi]\b|\bidea\b|\bprepar\p{L}*|\bvuole\b|\bvogliono\b|\bdeve\b|\bdevono\b|\bdevi\b|\bdovr\p{L}*|quasi tutti|poco conosciut|di gran lunga|più aggressiv|il massimo|meno battut|da conoscere bene/iu;
/** Introduce una mossa del repertorio: la linea che segue la contiene. */
const TUA = /(?:\btua (?:mossa|risposta)(?: ora| dopo)? è(?: lo scambio)?|\b[Tt]u (?:rispondi|giochi|fermi lo scacco)(?: con)?) \[\[l:([^:\]]+):([^\]]+)\]\]/gu;

/** La percentuale della mossa del fatto sulla somma di tutte le partite della posizione (l'app non ha livelli). */
function nellaSomma(f: Extract<Fact, { type: 'frequenza' }>, data: Pick<ExplainData, 'position'>): number {
  const s = statisticheDi(data.position(f.pos), 'tutti');
  const m = s?.moves.find((y) => y.uci === f.uci);
  return s && m && s.games > 0 ? (m.games / s.games) * 100 : 0;
}

export function controllaRegole(x: Explanation, repertorio: Colore, data?: Pick<ExplainData, 'position'>): string[] {
  const errori: string[] = [];
  for (const testo of [x.base, x.deep]) {
    const premesse = new Set([...testo.matchAll(PREMESSA)].map((m) => `${m[1]}:${m[2]}`));
    for (const m of testo.matchAll(LINEA)) {
      const mosse = m[2]!.split(' ');
      if (mosse.length > 1 && premesse.has(`${m[1]}:${mosse[0]}`)) errori.push(`regola 1: la linea ripete la mossa già introdotta da «Se il ... gioca» — ${senzaMarkup(testo).trim()}`);
    }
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
      const maggioranza = (f: Fact): boolean => f.type === 'frequenza' && f.percent > 50 && (data === undefined || nellaSomma(f, data) > 50);
      if (/di solito|solitamente/iu.test(pulita) && !fatti.some(maggioranza)) err(2, '«di solito» senza una frequenza sopra il 50% nella fascia e in tutte le partite');
      if (/(?:mossa|scelta) giusta/iu.test(pulita) && !fatti.some((f) => f.type === 'migliore')) err(2, '«mossa giusta» senza il fatto «migliore»');

      if (/analisi/iu.test(pulita) && linee.some((l) => l.mosse.length > 1) && !/una possibile continuazione/iu.test(pulita)) err(3, '«analisi» per una linea di più mosse');
    }
  }
  return errori;
}

export interface VoceCoach { file: string; n: number; x: Explanation; repertorio: Colore }

/** Tutte le spiegazioni di `data/manual/spiegazioni/*.json`, in ordine di file. Il nome comincia con il colore del repertorio. */
export function leggiSpiegazioniCoach(cartella: string): VoceCoach[] {
  if (!existsSync(cartella)) return [];
  return readdirSync(cartella).filter((f) => f.endsWith('.json')).sort().flatMap((file) => {
    const { explanations } = JSON.parse(readFileSync(join(cartella, file), 'utf8')) as { explanations: Explanation[] };
    return explanations.map((x, n) => ({ file, n, x, repertorio: file[0] as Colore }));
  });
}

export interface EsitoCoach { pubblicate: number; cadute: { file: string; n: number; pos: string; mossa: string; motivo: string }[] }

export interface FattoFuoriPosto {
  /** Il numero del fatto nel testo (`[[f:N]]`). */
  fatto: number; pos: string; uci: string; fascia: number; percentualeScritta: number;
  postoNellaFascia: number | null; postoNellaSomma: number | null; percentualeNellaSomma: number | null; partiteNellaSomma: number;
  /** La percentuale della mossa in ogni fascia che ha la posizione. */
  percentualePerFascia: Record<string, number>;
}

/**
 * L'app non ha livelli (SPEC_UNICA 3): una frequenza scritta per una fascia si pubblica solo se la mossa ha lo stesso posto
 * (quante mosse sono giocate di più) nella somma delle fasce presenti in quella posizione. Qui i fatti che non lo hanno.
 */
export function fattiFuoriPosto(x: Explanation, data: ExplainData): FattoFuoriPosto[] {
  const posto = (mosse: readonly { uci: string; games: number }[], uci: string): number | null => {
    const m = mosse.find((y) => y.uci === uci);
    return m ? 1 + mosse.filter((y) => y.games > m.games).length : null;
  };
  const percento = (s: { games: number; moves: readonly { uci: string; games: number }[] } | null | undefined, uci: string): number | null => {
    const m = s?.moves.find((y) => y.uci === uci);
    return s && m && s.games > 0 ? Math.round((m.games / s.games) * 1000) / 10 : null;
  };
  return x.facts.flatMap((f, i) => {
    if (f.type !== 'frequenza') return [];
    const rec = data.position(f.pos);
    const tutte = statisticheDi(rec, 'tutti');
    const sua = posto(statisticheDi(rec, f.level)?.moves ?? [], f.uci);
    const somma = posto(tutte?.moves ?? [], f.uci);
    if (sua !== null && sua === somma) return [];
    return [{
      fatto: i + 1, pos: f.pos, uci: f.uci, fascia: f.level, percentualeScritta: Math.round(f.percent * 10) / 10, postoNellaFascia: sua, postoNellaSomma: somma,
      percentualeNellaSomma: percento(tutte, f.uci), partiteNellaSomma: tutte?.games ?? 0,
      percentualePerFascia: Object.fromEntries(([1, 2, 3, 4, 5] as const).flatMap((l) => {
        const p = percento(statisticheDi(rec, l), f.uci);
        return p === null ? [] : [[String(l), p]];
      })),
    }];
  });
}

export function controllaPosto(x: Explanation, data: ExplainData): string[] {
  return fattiFuoriPosto(x, data).map((f) => `posto di ${f.uci}: ${f.postoNellaFascia ?? 'n/d'} nella fascia ${f.fascia}, ${f.postoNellaSomma ?? 'n/d'} nella somma delle fasce`);
}

/** Perché il testo non si può pubblicare; lista vuota se si può. */
/** `giro`: la fascia della mossa spiegata (la più bassa degli alberi che la hanno). */
export type Giro = (pos: string, uci: string) => Level | undefined;

export function motiviCoach(v: VoceCoach, data: ExplainData, lessico: Lexicon, ctx: SourceCtx, giro?: Giro): string[] {
  const schema = validateExplanation(v.x, ctx);
  if (schema.length > 0) return schema.map((e) => `${e.path}: ${e.reason}`);
  if (v.x.author !== 'coach' || v.x.move === undefined) return ['serve una spiegazione del coach con la sua mossa'];
  if (v.x.you !== undefined) return ['`you` non si scrive nel file: lo mette la pubblicazione dal nome del file'];
  return [
    ...verifyExplanation(v.x, data, lessico).issues.map((e) => `${e.path}: ${e.reason}`),
    ...controllaEffetti(v.x),
    ...(v.x.frase !== undefined ? controllaFrase(v.x.frase, v.x) : []),
    ...controllaRegole(v.x, v.repertorio, data),
    ...controllaPosto(v.x, data),
    ...controllaFrequenzeScritte([v.x.base, v.x.deep], v.x.facts, giro?.(v.x.pos, v.x.move), data.position),
    ...(FASCIA_UTENTE.test(`${v.x.base} ${v.x.deep}`) ? ['«tua fascia» o «tuo livello»: l\'app non ha livelli'] : []),
    ...fontiNelTesto(v.x).map((w) => `nome di fonte nel testo: ${w}`),
  ];
}

/** Mette nei record i testi del coach che passano i controlli, al posto di quelli automatici. */
export function pubblicaCoach(voci: readonly VoceCoach[], records: ReadonlyMap<string, PositionRecord>, data: ExplainData, lessico: Lexicon, ctx: SourceCtx, giro?: Giro): EsitoCoach {
  const esito: EsitoCoach = { pubblicate: 0, cadute: [] };
  const viste = new Set<string>();
  // Per la stessa mossa viene prima il testo scritto per il colore che muove in `pos`; a parità resta l'ordine dei file.
  const altrui = (v: VoceCoach): number => (String(v.x.pos).split(' ')[1] === v.repertorio ? 0 : 1);
  for (const v of [...voci].sort((a, b) => altrui(a) - altrui(b))) {
    const id = `${v.x.pos} ${v.x.move}`;
    const rec = records.get(v.x.pos);
    const motivi = !rec ? ['la posizione non è tra quelle pubblicate'] : viste.has(id) ? ['due testi per la stessa mossa: vale il primo'] : motiviCoach(v, data, lessico, ctx, giro);
    if (!rec || motivi.length > 0) {
      esito.cadute.push({ file: v.file, n: v.n, pos: v.x.pos, mossa: v.x.move ?? '', motivo: motivi.slice(0, 3).join('; ') });
      continue;
    }
    viste.add(id);
    // Il colore del «tu» si perderebbe qui: lo si scrive dal nome del file d'origine.
    const x: Explanation = { ...v.x, you: v.repertorio };
    rec.explanations = { ...(rec.explanations ?? {}), [v.x.move!]: x };
    esito.pubblicate++;
  }
  return esito;
}
