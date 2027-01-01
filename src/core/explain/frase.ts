// La frase del maestro (V2-032): UNA frase di al massimo 12 parole, solo da fatti già verificati. Funzioni pure.
// Stessa composizione per i testi pubblicati (calcolata sul dispositivo dai loro fatti), per la confutazione e per l'Analisi.
// Regola n.1: se nessun fatto regge una frase non si scrive niente (l'app mostra il testo base).
//
// Ordine di importanza (il primo che vale):
//  mossa del repertorio: gli effetti nell'ordine di `prioritaEffetto` (doppia minaccia, scacco, presa, arrocco, parata,
//    messa al sicuro, difesa, attacco, inchiodatura, sfida e centro, sviluppo, controllo, linee e arrocco, colonne e torri);
//    sviluppo insieme ad attacco, difesa o inchiodatura si dicono in una frase. Senza effetti della mossa, nell'ordine: rinuncia
//    all'arrocco (se il motore la preferisce), margine netto sulle altre, la risposta del motore se minaccia qualcosa,
//    vantaggio, la risposta del motore, equilibrio, la seconda scelta quasi alla pari.
//    Mossa che i fatti dicono errore: la frase parla dell'errore, mai di ciò che la mossa fa di buono.
//  errore mio: matto; materiale perso; pezzo senza difesa; (mossa buona ma diversa: «va bene, ma nel repertorio…»);
//    mossa più forte del motore.
//  errore dell'avversario: matto, materiale, pezzo senza difesa, vantaggio che ne segue, errore secondo il motore.
// Le varianti di una stessa frase si scelgono con un hash di posizione e mossa: mosse diverse, formule diverse.
import { applicaUci, caricaPosizione, materiale, positionKey } from '../chess';
import type { Color, Explanation, PositionRecord } from '../model';
import { MATERIAL_VALUES, SOUND_LOSS_CP } from '../params';
import { sideToMove } from '../repertoire/score';
import { il, prioritaEffetto } from './effetti-testi';
import type { FattoEffetto } from './effetti';
import type { FattoPartita } from './partita';
import type { FattiSpiegazione } from './templates';

/** Per ora si pubblica solo l'italiano: per le altre lingue non c'è frase (l'app usa il testo base). */
export type LinguaFrase = 'it' | 'en';
export const MAX_PAROLE_FRASE = 12;

/** Parole di una frase: una mossa nel markup conta una parola, i riferimenti ai fatti nessuna. */
export function paroleFrase(s: string): number {
  return s.replace(/\[\[f:\d+\]\]/g, '').replace(/\[\[l:[^:\]]+:([^\]]*)\]\]/g, (_m, mosse: string) => mosse.trim().split(/\s+/).map(() => 'x').join(' '))
    .split(/\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x)).length;
}

const NOMI: Record<string, string> = { p: 'pedone', n: 'cavallo', b: 'alfiere', r: 'torre', q: 'donna', k: 're' };
const COLORE: Record<Color, string> = { w: 'Bianco', b: 'Nero' };
const NUMERO = ['', 'una mossa', 'due mosse', 'tre mosse', 'quattro mosse', 'cinque mosse', 'sei mosse', 'sette mosse', 'otto mosse', 'nove mosse', 'dieci mosse'];
const femminile = (t: string): boolean => t === 'r' || t === 'q';
const un = (t: string): string => `${femminile(t) ? 'una' : 'un'} ${NOMI[t]}`;
const al = (t: string): string => `${t === 'b' ? "all'" : femminile(t) ? 'alla ' : 'al '}${NOMI[t]}`;
const del = (t: string): string => `${t === 'b' ? "dell'" : femminile(t) ? 'della ' : 'del '}${NOMI[t]}`;
const dal = (t: string): string => `${t === 'b' ? "dall'" : femminile(t) ? 'dalla ' : 'dal '}${NOMI[t]}`;
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const elenco = (v: readonly string[]): string => (v.length < 2 ? v[0] ?? '' : `${v.slice(0, -1).join(', ')} ${v.at(-1)!.startsWith('e') ? 'ed' : 'e'} ${v.at(-1)}`);
const P = (uci: string): string => `[[l:P:${uci}]]`;
const Q = (uci: string): string => `[[l:Q:${uci}]]`;
const fenDi = (key: string): string => `${key} 0 1`;

/** FNV-1a con mescolata finale: deterministico. */
function scelta<T>(voci: readonly T[], seme: string): T {
  let h = 0x811c9dc5;
  for (let i = 0; i < seme.length; i++) h = Math.imul(h ^ seme.charCodeAt(i), 0x01000193) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  return voci[((h ^ (h >>> 16)) >>> 0) % voci.length]!;
}
/** Fra le varianti che stanno nelle 12 parole. */
function frase(varianti: readonly string[], seme: string): string | undefined {
  const buone = varianti.filter((v) => paroleFrase(v) <= MAX_PAROLE_FRASE);
  return buone.length > 0 ? scelta(buone, seme) : undefined;
}

// ---- errori: un solo compositore per confutazione, Analisi e posizioni --------------------------------------------------

export type MotivoErrore =
  | { tipo: 'matto-subito'; mossa: string; inN: number }
  | { tipo: 'matto-mancato'; migliore: string; inN: number }
  | { tipo: 'perdi'; mossa: string; pezzo?: string }
  | { tipo: 'indifeso'; mossa: string; casa: string; pezzo: string; nonPerso?: true }
  | { tipo: 'ripresa'; migliore: string; casa: string; pezzo: string }
  | { tipo: 'potevi'; migliore: string; base: 'P' | 'Q'; pezzo?: string }
  | { tipo: 'potevi-matto'; risposta: string }
  | { tipo: 'repertorio'; mossa: string }
  | { tipo: 'motore'; migliore: string };

export function fraseErrore(m: MotivoErrore, seme: string, lingua: LinguaFrase = 'it'): string | undefined {
  if (lingua !== 'it') return undefined;
  const v = ((): string[] => {
    switch (m.tipo) {
      case 'matto-subito': {
        const quando = m.inN === 1 ? 'subito' : `in ${NUMERO[m.inN] ?? `${m.inN} mosse`}`;
        return [`Dopo ${P(m.mossa)} l'avversario ti dà matto ${quando}.`, `Con ${P(m.mossa)} rischi il matto ${quando}.`];
      }
      case 'matto-mancato':
        return m.inN === 1 ? [`Qui potevi dare matto subito con ${P(m.migliore)}.`]
          : [`Qui avevi il matto in ${NUMERO[m.inN] ?? `${m.inN} mosse`} con ${P(m.migliore)}.`];
      case 'perdi': {
        const cosa = m.pezzo === undefined ? 'materiale' : m.pezzo === 'p' || m.pezzo === 'n' || m.pezzo === 'b' ? un(m.pezzo) : il(m.pezzo);
        return [`Con ${P(m.mossa)} perdi ${cosa}.`];
      }
      case 'indifeso':
        // «Nessuno salva» dice che il pezzo è perso: solo se il materiale resta perso.
        return [`Con ${P(m.mossa)} ${il(m.pezzo)} in ${m.casa} resta senza difesa.`, ...(m.nonPerso ? [] : [`Dopo ${P(m.mossa)} nessuno salva ${il(m.pezzo)} in ${m.casa}.`])];
      case 'ripresa': return [`Dovevi riprendere ${il(m.pezzo)} in ${m.casa} con ${P(m.migliore)}.`];
      case 'potevi': {
        const cosa = m.pezzo === undefined ? 'materiale' : un(m.pezzo);
        return [`Qui potevi guadagnare ${cosa} con ${m.base === 'P' ? P(m.migliore) : Q(m.migliore)}.`];
      }
      case 'potevi-matto': return [`Qui potevi dare matto, cominciando con ${Q(m.risposta)}.`];
      case 'repertorio': return [`Va bene, ma nel repertorio c'è ${P(m.mossa)}.`, `Si può fare, però nel repertorio c'è ${P(m.mossa)}.`];
      case 'motore': return [`Per il motore era più forte ${P(m.migliore)}.`];
    }
  })();
  return frase(v, seme);
}

// ---- mossa del repertorio ---------------------------------------------------------------------------------------------

/** Frasi di un effetto da solo; `controlla` = case centrali controllate dallo stesso pezzo, da aggiungere se c'è posto. */
function effetto(f: FattoEffetto, altri: ReadonlyMap<string, FattoEffetto>): string[] {
  const p = f.params;
  const v = (k: string): string => p[k] ?? '';
  const centro = altri.get('controlla-centro')?.params['case']?.split(' ') ?? [];
  const dueCase = centro.length === 1 ? `la casa ${centro[0]}` : `le case ${elenco(centro)}`;
  switch (f.kind) {
    case 'doppio-attacco': {
      if (v('scacco') === 'si') {
        return v('chi') === v('da') ? [`Dà scacco al re e attacca ${il(v('pezzo1'))} in ${v('casa1')}.`]
          : [`Scopre lo scacco al re e attacca ${il(v('pezzo1'))} in ${v('casa1')}.`];
      }
      return [`Attacca insieme ${il(v('pezzo1'))} in ${v('casa1')} e ${il(v('pezzo2'))} in ${v('casa2')}.`,
        `Doppia minaccia: ${il(v('pezzo1'))} in ${v('casa1')} e ${il(v('pezzo2'))} in ${v('casa2')}.`,
        `Doppia minaccia su ${v('casa1')} e ${v('casa2')}.`];
    }
    case 'scacco': return [`Dà scacco al re con ${il(v('pezzo'))} in ${v('da')}.`, `Scacco al re: lo dà ${il(v('pezzo'))} in ${v('da')}.`];
    case 'cattura': {
      const cosa = `${il(v('preso'))} in ${v('casa')}`;
      if (v('conto') === 'uguale') return [`Prende ${cosa} e il materiale torna pari.`, `Riporta il materiale in pari prendendo ${cosa}.`];
      if (v('riprende') === 'no') return [`Prende ${cosa} e nessuno può riprendere.`, `Cattura ${cosa}: nessuno può riprendere.`];
      return [`Prende ${cosa}.`, `Cattura ${cosa}.`];
    }
    case 'arrocco': return [`Arrocca: il re va in ${v('re')}, la torre in ${v('torre')}.`, `Con l'arrocco il re si sposta in ${v('re')}.`];
    case 'para-scacco':
      switch (v('modo')) {
        case 're': case 're-prende': return [`Toglie il re dallo scacco.`, `Il re esce dallo scacco.`];
        case 'prende': return [`Prende il pezzo che dava scacco.`];
        default: return [`Para lo scacco con ${il(v('pezzo'))} in ${v('a')}.`, `Mette ${il(v('pezzo'))} in ${v('a')} e ferma lo scacco.`];
      }
    case 'mette-in-salvo': return [`Mette al sicuro ${il(v('pezzo'))} in ${v('a')}.`, `Porta ${il(v('pezzo'))} al sicuro in ${v('a')}.`];
    case 'difende': {
      const cosa = `${il(v('pezzo'))} in ${v('casa')}`;
      return v('stato') === 'attaccato'
        ? [`Difende ${cosa}, ${femminile(v('pezzo')) ? 'attaccata' : 'attaccato'} ${dal(v('chi'))} in ${v('attaccante')}.`, `Difende ${cosa}, che è sotto attacco.`]
        : [`Protegge ${cosa}, che era senza difesa.`, `Dà un difensore ${al(v('pezzo'))} in ${v('casa')}.`];
    }
    case 'attacca': {
      const cosa = `${il(v('pezzo'))} in ${v('casa')}`;
      return v('perche') === 'vale-di-piu' ? [`Attacca ${cosa}, che vale più ${del(v('con'))}.`, `Attacca ${cosa} con ${il(v('con'))}.`]
        : v('difensori') === 'nessuno' ? [`Attacca ${cosa}, che è senza difesa.`, `Mette sotto attacco ${cosa}, senza difesa.`]
          : [`Attacca ${cosa} con ${il(v('con'))}.`, `Mette sotto attacco ${cosa}.`];
    }
    case 'inchioda': return [`Inchioda ${il(v('pezzo'))} in ${v('su')} ${v('contro') === 'k' ? 'al re' : 'alla donna'}.`];
    case 'sfida-centro': return [`Sfida il pedone in ${v('casa')}, al centro.`, `Contesta il centro attaccando il pedone in ${v('casa')}.`];
    case 'occupa-centro': {
      const testa = `Mette ${il(v('pezzo'))} al centro, in ${v('casa')}`;
      return centro.length > 0
        ? [`Occupa ${v('casa')} al centro e controlla ${elenco(centro)}.`, `${testa}, e controlla ${elenco(centro)}.`]
        : [`${testa}.`, `Occupa il centro con ${il(v('pezzo'))} in ${v('casa')}.`];
    }
    case 'sviluppa': {
      const chi = il(v('pezzo'));
      if (altri.has('libera-arrocco')) return [`Sviluppa ${chi} e apre la strada all'arrocco.`, `Fa uscire ${chi} e libera la strada per l'arrocco.`];
      if (centro.length > 0) return [`Sviluppa ${chi} e controlla ${dueCase}.`, `${cap(chi)} esce in ${v('a')} e controlla ${elenco(centro)}.`, `Porta in gioco ${chi}, che controlla ${elenco(centro)}.`];
      return [`Sviluppa ${chi} in ${v('a')}.`, `Porta in gioco ${chi} in ${v('a')}.`, `${cap(chi)} esce e si mette in ${v('a')}.`];
    }
    case 'controlla-centro': {
      const c = v('case').split(' ');
      const cose = c.length === 1 ? `la casa ${c[0]}` : `le case ${elenco(c)}`;
      return [`Con ${il(v('pezzo'))} controlla ${cose} al centro.`, `${cap(il(v('pezzo')))} in ${v('da')} controlla ${cose}.`, `Controlla ${cose}, nel centro.`];
    }
    case 'apre': {
      const pezzi = elenco(v('pezzi').split(' ').map((x) => al(x[0]!)));
      return [`Apre la strada ${pezzi}.`, `Libera la linea davanti ${pezzi}.`, `Lascia più spazio ${pezzi}.`];
    }
    case 'libera-arrocco': return [`Libera la strada per l'arrocco ${v('lato')}.`, `Apre la strada all'arrocco ${v('lato')}.`];
    case 'controlla-casa': return [`Toglie la casa ${v('casa')} ${al(v('pezzo'))} in ${v('chi')}.`];
    case 'colonna': return [`Mette la torre sulla colonna ${v('colonna')}, ${v('tipo') === 'aperta' ? 'senza pedoni' : 'senza pedoni propri'}.`];
    case 'collega-torri': return ['Collega le torri, che ora si difendono a vicenda.', 'Collega le torri.'];
    default: return [];
  }
}

/** Sviluppo insieme a ciò che il pezzo uscito fa subito: due fatti in una frase, se ci stanno. */
function conSviluppo(f: FattoEffetto, per: ReadonlyMap<string, FattoEffetto>): string[] {
  const s = per.get('sviluppa');
  if (!s || (f.kind !== 'attacca' && f.kind !== 'difende' && f.kind !== 'inchioda')) return [];
  const v = (k: string): string => f.params[k] ?? '';
  const testa = `Sviluppa ${il(s.params['pezzo']!)} e`;
  if (f.kind === 'inchioda') return [`${testa} inchioda ${il(v('pezzo'))} in ${v('su')} ${v('contro') === 'k' ? 'al re' : 'alla donna'}.`];
  return [`${testa} ${f.kind} ${il(v('pezzo'))} in ${v('casa')}.`];
}

// ---- la risposta del motore (la mossa «migliore» nella posizione dopo) -------------------------------------------------

const MINACCE = ['doppio-attacco', 'scacco', 'cattura', 'attacca', 'inchioda', 'sfida-centro'];

function azione(f: FattoEffetto): string | undefined {
  const v = (k: string): string => f.params[k] ?? '';
  const cosa = `${il(v('pezzo'))} in ${v('casa')}`;
  switch (f.kind) {
    case 'doppio-attacco':
      return v('scacco') === 'si' ? `dà scacco e attacca ${il(v('pezzo1'))} in ${v('casa1')}` : `attacca insieme ${il(v('pezzo1'))} e ${il(v('pezzo2'))}`;
    case 'scacco': return 'dà scacco al re';
    case 'cattura': return `prende ${il(v('preso'))} in ${v('casa')}`;
    case 'attacca': return `attacca ${cosa}`;
    case 'inchioda': return `inchioda ${il(v('pezzo'))} in ${v('su')}`;
    case 'sfida-centro': return `sfida il pedone in ${v('casa')}`;
    case 'arrocco': return 'arrocca';
    case 'difende': return `difende ${cosa}`;
    case 'mette-in-salvo': return `mette al sicuro ${il(v('pezzo'))} in ${v('a')}`;
    case 'occupa-centro': return `mette ${il(v('pezzo'))} al centro, in ${v('casa')}`;
    case 'sviluppa': return `sviluppa ${il(v('pezzo'))}`;
    default: return undefined;
  }
}

/** La frase sulla risposta del motore; `minacce`: solo se la risposta attacca, prende o dà scacco. */
function risposta(x: Explanation, q: string, minacce: boolean, testa: (s: string) => string, seme: string): string | undefined {
  const m = x.facts.find((f) => f.type === 'migliore' && f.pos === q);
  if (m?.type !== 'migliore') return undefined;
  const effetti = x.facts.filter((f): f is FattoEffetto => f.type === 'effetto' && f.pos === q && f.uci === m.uci)
    .filter((f) => !minacce || MINACCE.includes(f.kind)).sort((a, b) => prioritaEffetto(a) - prioritaEffetto(b));
  for (const f of effetti) {
    const a = azione(f);
    if (a === undefined) continue;
    const r = frase(minacce ? [testa(`ora c'è ${Q(m.uci)}, che ${a}.`), testa(`il motore risponde ${Q(m.uci)}, che ${a}.`)]
      : [testa(`la risposta del motore è ${Q(m.uci)}, che ${a}.`), testa(`il motore risponde ${Q(m.uci)}, che ${a}.`)], seme);
    if (r !== undefined) return r;
  }
  return undefined;
}

const VANTAGGIO: Partial<Record<string, string>> = {
  'leggero-vantaggio': 'un leggero vantaggio', 'vantaggio-chiaro': 'un vantaggio chiaro', 'vantaggio-decisivo': 'un vantaggio decisivo',
};

/** Margine netto sulle altre mosse, minaccia nella risposta del motore, vantaggio chiaro: nell'ordine. */
function fattoForte(x: Explanation, q: string, seme: string): string | undefined {
  const uci = x.move!;
  const prima = x.facts.some((f) => f.type === 'migliore' && f.pos === x.pos && f.uci === uci);
  if (prima && x.facts.some((f) => f.type === 'confronto' && f.pos === x.pos && f.a === uci && f.distacco === 'sensibile')) {
    return frase(['È nettamente la più forte: le altre rendono meno.', 'Qui le altre rendono meno: è nettamente la più forte.'], seme);
  }
  return risposta(x, q, true, cap, seme);
}
function vantaggio(x: Explanation, q: string, seme: string): string | undefined {
  const val = x.facts.find((f) => f.type === 'valutazione' && f.pos === q);
  if (val?.type !== 'valutazione' || val.scale === 'equilibrio') return undefined;
  const chi = `il ${COLORE[val.side]} ha ${VANTAGGIO[val.scale]}`;
  return frase([`Dopo questa mossa ${chi}.`, `Con questa mossa ${chi}.`], seme);
}
function piuIstruttivo(x: Explanation, per: ReadonlyMap<string, FattoEffetto>, seme: string): string | undefined {
  for (const k of ['libera-arrocco', 'collega-torri'] as const) {
    const f = per.get(k);
    const r = f && frase(effetto(f, per), seme);
    if (r !== undefined) return r;
  }
  const q = positionKey(applicaUci(fenDi(x.pos), x.move!));
  const forte = fattoForte(x, q, seme);
  if (forte !== undefined) return forte;
  // Un vantaggio «leggero» non insegna più della linea aperta.
  const val = x.facts.find((f) => f.type === 'valutazione' && f.pos === q);
  return val?.type === 'valutazione' && val.scale !== 'leggero-vantaggio' ? vantaggio(x, q, seme) : undefined;
}

/** Una mossa che di suo non cambia niente di nominabile: si dice il fatto più utile che c'è. */
function senzaEffetti(x: Explanation, q: string, perde: boolean, seme: string): string | undefined {
  const uci = x.move!;
  const prima = x.facts.some((f) => f.type === 'migliore' && f.pos === x.pos && f.uci === uci);
  const cfr = x.facts.find((f) => f.type === 'confronto' && f.pos === x.pos && f.a === uci);
  const val = x.facts.find((f) => f.type === 'valutazione' && f.pos === q);
  if (prima && perde) return frase(["Rinuncia all'arrocco, ma il motore la preferisce."], seme);
  const forte = fattoForte(x, q, seme) ?? vantaggio(x, q, seme);
  if (forte !== undefined) return forte;
  const altra = risposta(x, q, false, cap, seme);
  if (altra !== undefined) return altra;
  if (val?.type === 'valutazione') {
    return frase(['Dopo questa mossa la posizione è in equilibrio.', 'Con questa mossa le due parti sono in equilibrio.'], seme);
  }
  if (prima && cfr?.type === 'confronto' && cfr.secondo && cfr.distacco !== 'sensibile') {
    return frase([`Vale quasi quanto ${P(cfr.b)}, la seconda scelta.`], seme);
  }
  return undefined;
}

const eUnErrore = (x: Explanation): boolean => x.facts.some((f) => f.type === 'perdita' && f.pos === x.pos && f.uci === x.move && f.minCp > SOUND_LOSS_CP);

function fraseMossa(x: Explanation, seme: string): string | undefined {
  if (eUnErrore(x)) return fraseDopoErrore(x, seme);
  const effetti = x.facts.filter((f): f is FattoEffetto => f.type === 'effetto' && f.pos === x.pos && f.uci === x.move);
  const per = new Map(effetti.map((f) => [f.kind, f] as const));
  for (const f of [...effetti].filter((y) => y.kind !== 'perde-arrocco').sort((a, b) => prioritaEffetto(a) - prioritaEffetto(b))) {
    // «Apre la strada…» dice poco: se c'è un fatto più istruttivo si dice quello.
    const r = (f.kind === 'apre' ? piuIstruttivo(x, per, seme) : undefined) ?? frase(conSviluppo(f, per), seme) ?? frase(effetto(f, per), seme);
    if (r !== undefined) return r;
  }
  return senzaEffetti(x, positionKey(applicaUci(fenDi(x.pos), x.move!)), per.has('perde-arrocco'), seme);
}

// ---- mossa sbagliata (dell'avversario, o una che i fatti dicono errore), dai fatti pubblicati --------------------------

function netto(fen: string, c: Color): number {
  const m = materiale(fen);
  return c === 'w' ? m.bianco - m.nero : m.nero - m.bianco;
}
const pezzoSu = (key: string, casa: string): { type: string; color: Color } | undefined =>
  caricaPosizione(fenDi(key)).get(casa as never) as { type: string; color: Color } | undefined;

function fraseDopoErrore(x: Explanation, seme: string): string | undefined {
  const uci = x.move!;
  const chi = sideToMove(x.pos);
  const lui: Color = chi === 'w' ? 'b' : 'w';
  const q = positionKey(applicaUci(fenDi(x.pos), uci));
  const errore = eUnErrore(x);
  const testa = (t: string): string => (errore ? `Errore: ${t}` : cap(t));
  const matto = x.facts.find((f) => f.type === 'matto' && f.base === q && f.side === lui);
  if (matto?.type === 'matto') return frase([testa(`ora c'è matto in ${NUMERO[matto.inN] ?? `${matto.inN} mosse`}.`)], seme);
  const mat = x.facts.find((f) => f.type === 'materiale' && f.base === q && f.side === lui && f.points > 0);
  const presaPrima = netto(applicaUci(fenDi(x.pos), uci), chi) !== netto(fenDi(x.pos), chi);
  if (mat?.type === 'materiale' && !presaPrima) {
    const risposta = mat.line[0]!;
    const preso = pezzoSu(q, risposta.slice(2, 4));
    const intero = preso && preso.color === chi && MATERIAL_VALUES[preso.type as keyof typeof MATERIAL_VALUES] === mat.points;
    return frase([testa(intero ? `con ${Q(risposta)} si può vincere ${il(preso.type)}.` : `con ${Q(risposta)} il ${COLORE[lui]} guadagna materiale.`)], seme);
  }
  for (const f of x.facts) {
    if (f.type !== 'statico' || f.kind !== 'indifeso' || f.pos !== q) continue;
    const casa = String(f.params['casa']);
    const p = pezzoSu(q, casa);
    if (p && p.color === chi) return frase([testa(`${il(p.type)} in ${casa} resta senza difesa.`)], seme);
  }
  const minaccia = risposta(x, q, true, testa, seme);
  if (minaccia !== undefined) return minaccia;
  const val = x.facts.find((f) => f.type === 'valutazione' && f.pos === q && f.side === lui && f.scale !== 'equilibrio');
  if (val?.type === 'valutazione' && errore) return frase([testa(`ora il ${COLORE[lui]} ha ${VANTAGGIO[val.scale]}.`)], seme);
  return errore ? frase(['Per il motore questa mossa è un errore.'], seme) : undefined;
}

/**
 * La frase di una spiegazione pubblicata di una mossa: quella scritta nel file (`frase`), altrimenti quella che si ricava
 * dai suoi fatti. `undefined` = nessun fatto ne regge una (o non è la spiegazione di una mossa).
 */
export function fraseDi(x: Explanation, lingua: LinguaFrase = 'it'): string | undefined {
  if (lingua !== 'it') return undefined;
  if (x.frase !== undefined) return x.frase;
  if (x.move === undefined) return undefined;
  const seme = `${x.pos}|${x.move}`;
  try {
    if (x.type === 'mossa') return fraseMossa(x, seme);
    if (x.type === 'errore-avversario') return fraseDopoErrore(x, seme);
  } catch {
    return undefined; // dati illeggibili: nessuna frase
  }
  return undefined;
}

/** Aggiunge `frase` alle spiegazioni di una posizione letta dai dati (non sono nei file: si calcolano qui). */
export function conFrasi(r: PositionRecord): PositionRecord {
  for (const x of Object.values(r.explanations ?? {})) {
    const f = fraseDi(x);
    if (f !== undefined) x.frase = f;
  }
  return r;
}

// ---- confutazione di un mio errore ------------------------------------------------------------------------------------

export interface IngressoFraseConfutazione {
  p: string;
  uci: string;
  giusta?: string | undefined;
  recordP?: PositionRecord | undefined;
}

/** Il primo motivo che i fatti della confutazione provano, nell'ordine dichiarato in testa al file. */
export function motivoConfutazione(x: IngressoFraseConfutazione, fatti: FattiSpiegazione): MotivoErrore | undefined {
  const { p, uci } = x;
  const mio = sideToMove(p);
  const fenQ = applicaUci(fenDi(p), uci);
  if (fatti.matto) return { tipo: 'matto-subito', mossa: uci, inN: fatti.matto.inN };

  // Prima il materiale: se resta perso non si dice «va bene», anche quando il motore lo considera compensato.
  const preso = netto(fenQ, mio) - netto(fenDi(p), mio); // quanto ha già guadagnato la mia mossa
  const perso = fatti.perso;
  const punizione = fatti.punizione && fatti.punizione.materiale.points > preso ? fatti.punizione : undefined;
  if (perso && (punizione || fatti.materiale)) {
    const tipo = punizione?.cattura.params['preso'];
    // Il pezzo si nomina solo se è l'unico che manca e il conto è esattamente il suo.
    const intero = preso === 0 && tipo !== undefined && MATERIAL_VALUES[tipo as keyof typeof MATERIAL_VALUES] === punizione!.materiale.points
      && perso.netto === punizione!.materiale.points && perso.adesso === perso.netto && perso.pezzi.length === 1 && perso.pezzi[0] === tipo
      && pezzoSu(positionKey(fenQ), punizione!.cattura.params['casa']!)?.color === mio;
    return { tipo: 'perdi', mossa: uci, ...(intero ? { pezzo: tipo! } : {}) };
  }
  const fermo = fatti.statici?.find((f) => f.kind === 'indifeso' || f.kind === 'non-ripreso');
  const risposta = fatti.migliore?.uci;
  if (fermo && risposta && netto(fenQ, mio) - netto(applicaUci(fenQ, risposta), mio) > preso) {
    const casa = String(fermo.params['casa']);
    const pz = pezzoSu(positionKey(fenQ), casa);
    if (pz && fermo.kind === 'indifeso') return { tipo: 'indifeso', mossa: uci, casa, pezzo: pz.type, ...(perso ? {} : { nonPerso: true as const }) };
  }

  const perdita = fatti.perdita?.minCp ?? 0;
  const prima = x.recordP?.eval?.pvs[0]?.moves[0];
  const distacco = fatti.confronto?.distacco;
  if (!perso && !(perdita > SOUND_LOSS_CP) && (prima === uci || distacco === 'minimo' || distacco === 'piccolo')) {
    return x.giusta !== undefined && x.giusta !== uci ? { tipo: 'repertorio', mossa: x.giusta } : undefined;
  }
  const migliore = fatti.miglioreQui?.uci;
  return migliore !== undefined && migliore !== uci ? { tipo: 'motore', migliore } : undefined;
}

export function fraseConfutazione(x: IngressoFraseConfutazione, fatti: FattiSpiegazione, lingua: LinguaFrase = 'it'): string | undefined {
  const m = motivoConfutazione(x, fatti);
  return m && fraseErrore(m, `${x.p}|${x.uci}`, lingua);
}

// ---- Analisi di una partita -------------------------------------------------------------------------------------------

/** Un solo pezzo, di un solo tipo: si può nominare. */
const soloPezzo = (pieni: Partial<Record<string, number>>, vuoti: Partial<Record<string, number>>): string | undefined => {
  const t = Object.entries(pieni);
  return t.length === 1 && t[0]![1] === 1 && Object.keys(vuoti).length === 0 ? t[0]![0] : undefined;
};

/** `migliore`: la prima scelta del motore in P, per il caso senza motivo certo («Per il motore era più forte …»). */
export function motivoPartita(x: { uci: string; chi: 'tu' | 'avversario' }, fatti: readonly FattoPartita[], migliore?: string): MotivoErrore | undefined {
  const trova = <T extends FattoPartita['tipo']>(t: T): Extract<FattoPartita, { tipo: T }> | undefined =>
    fatti.find((f): f is Extract<FattoPartita, { tipo: T }> => f.tipo === t);
  const matto = trova('matto-concesso');
  const perso = trova('perdita-materiale');
  if (x.chi === 'avversario') {
    if (matto) return { tipo: 'potevi-matto', risposta: matto.linea[0]! };
    if (!perso) return undefined;
    const conto = perso.giocata?.poi ?? perso;
    const pezzo = soloPezzo(conto.persi, conto.presi);
    return { tipo: 'potevi', base: 'Q', migliore: perso.linea[0]!, ...(pezzo ? { pezzo } : {}) };
  }
  const occasioni = fatti.filter((f): f is Extract<FattoPartita, { tipo: 'occasione' }> => f.tipo === 'occasione');
  for (const o of occasioni) if (o.cosa === 'matto') return { tipo: 'matto-mancato', migliore: o.linea[0]!, inN: o.inN };
  if (matto) return { tipo: 'matto-subito', mossa: x.uci, inN: matto.inN };
  if (perso) {
    const pezzo = soloPezzo(perso.persi, perso.presi);
    return { tipo: 'perdi', mossa: x.uci, ...(pezzo ? { pezzo } : {}) };
  }
  for (const o of occasioni) {
    if (o.cosa === 'ripresa') return { tipo: 'ripresa', migliore: o.linea[0]!, casa: o.casa, pezzo: o.pezzo };
    if (o.cosa === 'materiale') {
      const pezzo = soloPezzo(o.presi, o.persi);
      return { tipo: 'potevi', base: 'P', migliore: o.linea[0]!, ...(pezzo ? { pezzo } : {}) };
    }
  }
  return migliore !== undefined && migliore !== x.uci ? { tipo: 'motore', migliore } : undefined;
}

export function frasePartita(x: { p: string; uci: string; chi: 'tu' | 'avversario' }, fatti: readonly FattoPartita[], migliore?: string, lingua: LinguaFrase = 'it'): string | undefined {
  const m = motivoPartita(x, fatti, migliore);
  return m && fraseErrore(m, `${x.p}|${x.uci}`, lingua);
}
