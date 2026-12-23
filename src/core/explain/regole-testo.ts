// Regole del testo che non dipendono dal lessico dei giudizi (V1-077, dopo la validazione indipendente):
//  - il testo tra «» si ignora solo se è ESATTAMENTE il nome di un fatto collegato alla frase;
//  - con un fatto `metrica` si ammettono solo i numeri e le unità di quel fatto;
//  - ogni presa («prende», «cattura», «porta a casa»...) e ogni «un cavallo» ha bisogno di un fatto che la confermi;
//  - «la mossa apre la strada» dice da quale casa il pezzo se ne va; «più giocata», «seconda scelta» e il distacco tra due
//    mosse hanno il fatto che li prova.
import { composizioneMateriale } from './composizione';
import { numeriDellaMetrica } from './numeri';
import { normalizeText, words } from './lexicon';
import type { ExplainData } from './facts';
import type { Fact } from '../model';

const TIPI: Record<string, string> = {
  pedone: 'p', pedoni: 'p', cavallo: 'n', cavalli: 'n', alfiere: 'b', alfieri: 'b', torre: 'r', torri: 'r',
  donna: 'q', donne: 'q', regina: 'q', regine: 'q', pezzo: '*', pezzi: '*', qualita: '*',
};
const NUMERI = new Set(['due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici', 'venti', 'cento', 'mille', 'paio', 'paia', 'coppia', 'coppie', 'doppio', 'doppia', 'mezzo', 'mezza']);
const PRESA = /^(?:(?:ri)?prend\p{L}*|(?:ri)?pres[aoie]|cattur\p{L}*|mangi\p{L}*|conquist\p{L}*|incass\p{L}*|elimin\p{L}*|intasc\p{L}*|soffi[aoi]\p{L}*|raccogli\p{L}*|arraff\p{L}*)$/u;

/** I nomi esatti (tra «») che i fatti dati permettono di citare. */
export function nomiDeiFatti(fatti: readonly Fact[], data: ExplainData): string[] {
  const out: (string | undefined)[] = [];
  for (const f of fatti) {
    if (f.type === 'nome') {
      const o = data.opening?.(f.openingId);
      out.push(o?.name, o?.nameIt);
    } else if (f.type === 'metrica') {
      const t = data.tree?.(f.treeId);
      out.push(t?.key, t?.label, t?.key === undefined ? undefined : data.nameIt?.(t.key));
    }
  }
  return out.filter((x): x is string => x !== undefined);
}

/** Toglie i «nomi» che sono esattamente uno di quelli ammessi; ogni altro testo tra «» resta e si controlla come il resto. */
export function senzaNomi(testo: string, ammessi: readonly string[]): string {
  const ok = new Set(ammessi.map((n) => normalizeText(n).trim()));
  return testo.replace(/«([^«»]*)»/g, (tutto, n: string) => (ok.has(n.trim()) ? ' ' : tutto));
}

type Metrica = Extract<Fact, { type: 'metrica' }>;

/** Frase di un pro o contro: solo le cifre e le unità dei fatti citati, nessuna presa. */
export function controllaFraseMetrica(testo: string, metriche: readonly Metrica[]): string[] {
  const errori: string[] = [];
  const ammessi = new Set(metriche.flatMap(numeriDellaMetrica));
  const tipi = new Set(metriche.map((m) => m.metric));
  const pulita = testo.replace(/(?<![\p{L}\p{N}])[a-h][1-8](?![\p{L}\p{N}])/gu, ' ');
  for (const n of pulita.match(/\d+(?:[.,]\d+)?/g) ?? []) if (!ammessi.has(n)) errori.push(`il numero ${n} non è tra quelli del fatto "metrica"`);
  if (/%|per\s*cento/i.test(pulita) && !['popularity', 'coverage5', 'S', 'T'].some((m) => tipi.has(m as Metrica['metric']))) errori.push('percentuale con un fatto "metrica" che non ne ha');
  const ws = words(pulita);
  ws.forEach((w, i) => {
    if (NUMERI.has(w)) errori.push(`quantità "${w}" in una frase di metrica`);
    if (PRESA.test(w) || (w === 'porta' && (ws[i + 1] === 'a' && ws[i + 2] === 'casa'))) errori.push(`"${w}" in una frase di metrica`);
    if (Object.hasOwn(TIPI, w) && !(TIPI[w] === 'p' && tipi.has('solidity'))) errori.push(`"${w}" non è un'unità del fatto "metrica"`);
    if (w === 'posizioni' && /\d/.test(ws[i - 1] ?? '') && !tipi.has('theoryLoad')) errori.push('"posizioni" contate senza il fatto del carico di teoria');
  });
  return errori;
}

/** I pezzi che un fatto nomina: servono a confermare «un cavallo», «una torre». */
function pezziDelFatto(f: Fact): string[] {
  switch (f.type) {
    case 'effetto': return [f.params['pezzo'], f.params['preso'], f.params['con'], f.params['chi'], f.params['contro'], ...(f.params['pezzi'] ?? '').split(' ').map((x) => x[0])].filter((x): x is string => !!x);
    case 'materiale': {
      const c = composizioneMateriale(f.base, f.line);
      return c ? (['w', 'b'] as const).flatMap((l) => Object.entries(c.persi[l]).filter(([, n]) => n > 0).map(([t]) => t)) : [];
    }
    case 'statico': return f.kind === 'centro' ? ['p'] : f.kind === 'sviluppo' ? ['n', 'b'] : [];
    case 'tema': return ['*'];
    default: return [];
  }
}
const combacia = (parola: string, pezzi: readonly string[]): boolean =>
  pezzi.includes('*') || (TIPI[parola] === '*' ? pezzi.some((t) => t === 'n' || t === 'b') : pezzi.includes(TIPI[parola]!));

const effetto = (f: Fact, kind: string): Extract<Fact, { type: 'effetto' }> | undefined => (f.type === 'effetto' && f.kind === kind ? f : undefined);
/** Il fatto parla di una presa (fatta, possibile o impossibile)? */
function parlaDiPresa(f: Fact): boolean {
  return f.type === 'materiale' || !!effetto(f, 'cattura') || !!effetto(f, 'controlla-casa') || (f.type === 'effetto' && f.kind === 'para-scacco' && /prende/.test(f.params['modo'] ?? ''))
    || (f.type === 'effetto' && f.kind === 'attacca' && f.params['perche'] === 'senza-difesa') || (f.type === 'statico' && f.kind === 'non-ripreso');
}
/** Presa che non si può riprendere, secondo il fatto. */
const nonSiRiprende = (f: Fact): boolean => effetto(f, 'cattura')?.params['riprende'] === 'no'
  || (f.type === 'effetto' && f.kind === 'attacca' && f.params['perche'] === 'senza-difesa') || (f.type === 'statico' && f.kind === 'non-ripreso');

/** Parole della frase divise per proposizione (virgole, due punti, parentesi): il verbo e il suo oggetto stanno nella stessa. */
const proposizioni = (testo: string): string[][] => testo.split(/[,;:()]/).map(words).filter((p) => p.length > 0);
const presaIn = (ws: readonly string[], i: number): boolean =>
  PRESA.test(ws[i]!) || (ws[i] === 'porta' && ws[i + 1] === 'a' && ws[i + 2] === 'casa') || (ws[i] === 'porta' && ws[i + 1] === 'via');

/** Prese e «un/una + pezzo»: ognuno vuole un fatto della frase che lo confermi. */
export function controllaPrese(testo: string, fatti: readonly Fact[]): string[] {
  const errori: string[] = [];
  for (const ws of proposizioni(testo)) {
    ws.forEach((w, i) => {
      if (!presaIn(ws, i)) return;
      if (!fatti.some(parlaDiPresa)) errori.push(`"${w}" senza un fatto che confermi una presa`);
      if (/^(?:riprend|ripres)/.test(w)) {
        const prima = ws.slice(0, i);
        const negata = prima.some((x) => x === 'non' || x === 'senza');
        if (negata && !fatti.some(nonSiRiprende)) errori.push('"non si può riprendere" senza un fatto che lo provi');
        else if (!negata && prima.some((x) => x === 'puo' || x === 'possa' || x === 'modo') && !fatti.some((f) => effetto(f, 'cattura')?.params['riprende'] === 'si')) errori.push('"può riprendere" senza un fatto che lo provi');
        return;
      }
      // L'oggetto della presa: entro pochi passi dal verbo, prima di «con».
      for (let j = i + 1; j < Math.min(ws.length, i + 6); j++) {
        if (ws[j] === 'con') break;
        if (NUMERI.has(ws[j]!) && ws[j + 1] !== 'colori' && !fatti.some((f) => f.type === 'materiale')) errori.push(`quantità "${ws[j]}" in una presa senza il fatto del materiale`);
        if (!Object.hasOwn(TIPI, ws[j]!)) continue;
        const casa = ws[j + 1] === 'in' ? ws[j + 2] : undefined;
        const provata = fatti.some((f) => {
          const c = effetto(f, 'cattura');
          if (c) return combacia(ws[j]!, [c.params['preso']!]) && (casa === undefined || !/^[a-h][1-8]$/.test(casa) || casa === c.params['casa']);
          return f.type === 'materiale' && combacia(ws[j]!, pezziDelFatto(f));
        });
        if (!provata) errori.push(`"${w} ... ${ws[j]}" senza un fatto che confermi quella presa`);
        break;
      }
    });
    ws.forEach((w, i) => {
      if (!Object.hasOwn(TIPI, w)) return;
      const art = ws[i - 1] === 'suo' || ws[i - 1] === 'sua' ? ws[i - 2] : ws[i - 1];
      if (art !== 'un' && art !== 'uno' && art !== 'una') return;
      if (!fatti.some((f) => combacia(w, pezziDelFatto(f)))) errori.push(`"${art} ${w}" senza un fatto della frase che lo confermi`);
    });
  }
  return errori;
}

const DISTACCO: [RegExp, string][] = [
  [/quasi allo stesso livello|quasi la stessa cosa/i, 'minimo'],
  [/poco indietro|differenza [^.]*piccola|di poco/i, 'piccolo'],
  [/differenza [^.]*sensibile|più indietro/i, 'sensibile'],
];

/** Frasi che affermano qualcosa di preciso: chi apre la linea, la mossa più giocata, la seconda scelta, il distacco. */
export function controllaAffermazioni(testo: string, fatti: readonly Fact[]): string[] {
  const errori: string[] = [];
  const apre = fatti.map((f) => effetto(f, 'apre')).find((f) => f !== undefined);
  if (apre) {
    const a = apre.uci.slice(0, 2);
    if (!new RegExp(`lasciando ${a}|la casa ${a} si libera`, 'i').test(testo)) errori.push(`la linea si apre perché il pezzo lascia ${a}: la frase deve dirlo`);
    if (/da lì|da dove/i.test(testo)) errori.push('«da lì» in una frase che parla di una linea aperta: la apre la casa lasciata, non quella di arrivo');
  }
  if (/più giocat/i.test(testo) && !fatti.some((f) => f.type === 'frequenza' && f.top === true)) errori.push('"più giocata" senza un fatto che lo provi');
  const confronti = fatti.filter((f): f is Extract<Fact, { type: 'confronto' }> => f.type === 'confronto');
  if (/seconda scelta|la seconda(?![\p{L}])/iu.test(testo) && !confronti.some((f) => f.secondo)) errori.push('"seconda scelta" senza un fatto che lo provi');
  for (const [re, d] of DISTACCO) if (re.test(testo) && !confronti.some((f) => f.distacco === d)) errori.push(`distacco "${d}" senza un fatto che lo provi`);
  return errori;
}
