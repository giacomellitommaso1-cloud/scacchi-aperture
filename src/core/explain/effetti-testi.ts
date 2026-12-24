// Frasi degli effetti di una mossa (V1-075). Il testo usa SOLO i parametri del fatto `effetto` (già ricalcolato da `verifyFact`).
// Ordine di priorità del «perché» (1 = il più importante; la versione base ne prende al massimo due, poi la valutazione):
//   due minacce insieme, scacco, presa, arrocco, parata dello scacco, pezzo attaccato messo al sicuro, difesa di un pezzo attaccato, nuovo attacco,
//   inchiodatura, sfida al centro, pedone o pezzo al centro, sviluppo, controllo del centro, linea aperta, arrocco reso libero,
//   difesa di un pezzo che nessuno difendeva, casa tolta a un pezzo, torre su colonna senza pedoni, torri collegate,
//   pezzo lasciato senza difesa, rinuncia all'arrocco.
// Effetti che si leggono insieme diventano UNA frase (sviluppo + centro, pedone al centro + linea aperta).
// Nessuna intenzione («vuole», «prepara»). Attenzione: niente verbi di movimento davanti a una casa (il verificatore li legge
// come mosse scritte a mano) e niente parole del lessico dei giudizi senza il fatto che le conferma.
import { sideToMove } from '../repertoire/score';
import type { FattoEffetto } from './effetti';

const NOMI: Record<string, string> = { p: 'pedone', n: 'cavallo', b: 'alfiere', r: 'torre', q: 'donna', k: 're' };
const COLORE: Record<string, string> = { w: 'Bianco', b: 'Nero' };
const femminile = (t: string): boolean => t === 'r' || t === 'q';
const vocale = (t: string): boolean => t === 'b';
const prep = (t: string, m: string, v: string, f: string): string => `${vocale(t) ? v : femminile(t) ? f : `${m} `}${NOMI[t] ?? 'pezzo'}`;
export const il = (t: string): string => prep(t, 'il', "l'", 'la ');
const al = (t: string): string => prep(t, 'al', "all'", 'alla ');
const dal = (t: string): string => prep(t, 'dal', "dall'", 'dalla ');
const del = (t: string): string => prep(t, 'del', "dell'", 'della ');
const articoloUn = (t: string): string => (femminile(t) ? 'una ' : 'un ');
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
/** «d4», «d4 ed e5», «d4, d5 ed e5» (mai cinque case: sono al massimo quattro). */
function elenco(voci: readonly string[]): string {
  if (voci.length < 2) return voci[0] ?? '';
  const ultima = voci[voci.length - 1]!;
  return `${voci.slice(0, -1).join(', ')} ${ultima.startsWith('e') ? 'ed' : 'e'} ${ultima}`;
}
const caseCentro = (s: string): string => {
  const l = s.split(' ');
  return `${l.length > 1 ? 'le case' : 'la casa'} ${elenco(l)}`;
};
const pezziAperti = (s: string): string[] => s.split(' ').map((x) => `${al(x[0]!)} in ${x.slice(1)}`);
const ALA: Record<string, string> = { corto: 'dalla parte del re', lungo: 'dalla parte della donna' };

/** Perché il bersaglio conta: «vale di più», nessun difensore, oppure difensori che non possono riprendere (con il motivo, se provato). */
export function percheAttacco(p: Record<string, string>): string {
  if (p['perche'] !== 'senza-difesa') return `che vale più ${del(p['con'] ?? '')}`;
  if (p['difensori'] === 'nessuno') return 'che nessun pezzo protegge';
  const ripreso = femminile(p['pezzo'] ?? '') ? 'ripresa' : 'ripreso';
  const base = `che, una volta preso, non può essere ${ripreso}`.replace('preso', femminile(p['pezzo'] ?? '') ? 'presa' : 'preso');
  if (p['motivo'] === 'scacco') return `${base}, perché la presa darebbe scacco`;
  if (p['motivo'] === 'solo-re') return `${base}: c'è solo il re a proteggerlo, e lì non può riprendere`;
  return base;
}

/** Priorità del «perché»: più basso = più importante. */
export function prioritaEffetto(f: FattoEffetto): number {
  switch (f.kind) {
    case 'doppio-attacco': return 0.5;
    case 'scacco': return 1;
    case 'cattura': return 2;
    case 'arrocco': return 3;
    case 'para-scacco': return 4;
    case 'mette-in-salvo': return 5;
    case 'difende': return f.params['stato'] !== 'attaccato' ? 15 : f.params['pezzo'] === 'p' ? 7.5 : 6;
    case 'attacca': return f.params['perche'] === 'vale-di-piu' && f.params['pezzo'] !== 'p' ? 5.5 : 7;
    case 'inchioda': return 8;
    case 'sfida-centro': return 9;
    case 'occupa-centro': return 10;
    case 'sviluppa': return 11;
    case 'controlla-centro': return 12;
    case 'apre': return 13;
    case 'libera-arrocco': return 14;
    case 'controlla-casa': return 16;
    case 'colonna': return 17;
    case 'collega-torri': return 18;
    default: return 20;
  }
}

/** Da questa priorità in su l'effetto è «di poco peso» (casa tolta a un pezzo, colonna, torri, rinuncia all'arrocco). */
export const PRIORITA_MINORE = 16;

export interface FraseEffetto {
  id: string;
  fatti: FattoEffetto[];
  priorita: number;
  /** Il soggetto è già quello di un'altra frase: non va nella versione base. */
  soloApprofondita?: boolean;
  /** Frasi intere, con `{F0}`, `{F1}` al posto dei riferimenti. */
  varianti: string[];
}

/** Un bersaglio di una doppia minaccia: «il cavallo in a5, che nessun pezzo protegge». */
function bersaglio(p: Record<string, string>, n: '1' | '2'): string {
  const pezzo = p[`pezzo${n}`] ?? '';
  return `${il(pezzo)} in ${p[`casa${n}`] ?? ''}, ${p[`perche${n}`] === 'senza-difesa' ? 'che nessun pezzo protegge' : `che vale più ${del(p['con'] ?? '')}`}`;
}
/** Il predicato della doppia minaccia, con soggetto il pezzo mosso; `undefined` se lo scacco lo dà un altro pezzo. */
function doppioPredicato(p: Record<string, string>): string | undefined {
  if (p['scacco'] !== 'si') return `attacca insieme ${bersaglio(p, '1')}, e ${bersaglio(p, '2')}`;
  return p['chi'] === p['da'] ? `dà scacco al re e insieme attacca ${bersaglio(p, '1')}` : undefined;
}

/** Frasi di un effetto da solo. `[]` se i parametri non bastano. */
function frasi(f: FattoEffetto): string[] {
  const p = f.params;
  const v = (k: string): string => p[k] ?? '';
  const io = sideToMove(f.pos);
  const noi = `il ${COLORE[io]}`;
  const a = f.uci.slice(0, 2);
  const b = f.uci.slice(2, 4);
  switch (f.kind) {
    case 'doppio-attacco': {
      const chi = `${il(v('con'))} in ${v('da')}`;
      const pred = doppioPredicato(p);
      if (pred !== undefined) return [`${cap(chi)} ${pred} {F0}.`, `Con questa mossa ${chi} ${pred} {F0}.`];
      return [`La mossa scopre lo scacco al re (lo dà ${il(v('chiPezzo'))} in ${v('chi')}) e intanto ${chi} attacca ${bersaglio(p, '1')} {F0}.`];
    }
    case 'scacco': {
      const chi = `${il(v('pezzo'))} in ${v('da')}`;
      return v('da') === b
        ? [`${cap(chi)} dà scacco al re {F0}.`, `Con questa mossa arriva lo scacco al re: lo dà ${chi} {F0}.`]
        : [`La mossa scopre uno scacco al re: lo dà ${chi} {F0}.`, `Si apre uno scacco al re: lo dà ${chi} {F0}.`];
    }
    case 'para-scacco':
      switch (v('modo')) {
        case 're': return [`Il re era sotto scacco e con questa mossa si toglie dal pericolo {F0}.`, `La mossa risponde allo scacco: ora il re è in ${v('a')} {F0}.`];
        case 're-prende': return [`Così il re risponde anche allo scacco {F0}.`];
        case 'prende': return [`Il pezzo preso era quello che dava scacco al re {F0}.`];
        default: return [`${cap(il(v('pezzo')))} in ${v('a')} si mette in mezzo e ferma lo scacco {F0}.`, `Con ${il(v('pezzo'))} in ${v('a')} lo scacco è parato {F0}.`];
      }
    case 'arrocco':
      return [`${cap(noi)} arrocca: il re si sistema in ${v('re')} e la torre in ${v('torre')}, più vicina al centro {F0}.`, `Con l'arrocco il re lascia il centro per ${v('re')} e la torre gli si mette accanto, in ${v('torre')} {F0}.`];
    case 'cattura': {
      const chi = il(v('pezzo'));
      const preso = `${il(v('preso'))} in ${v('casa')}`;
      if (v('preso') === v('pezzo') && v('conto') !== 'uguale') {
        const uno = `${articoloUn(v('preso'))}${NOMI[v('preso')]}`;
        const suo = `${femminile(v('preso')) ? 'una sua ' : 'un suo '}${NOMI[v('pezzo')]}`;
        const coda = v('riprende') === 'no' ? "senza che l'avversario possa riprendere subito" : "e l'avversario può riprendere";
        return [`${cap(noi)} prende in ${v('casa')} ${uno} con ${suo}, ${coda} {F0}.`];
      }
      if (v('conto') === 'uguale') return [`${cap(chi)} prende ${preso} e il conto del materiale torna uguale {F0}.`, `Con la presa ${del(v('preso'))} in ${v('casa')} il materiale dei due colori torna uguale {F0}.`];
      if (v('riprende') === 'no') return [`${cap(chi)} prende ${preso}, e l'avversario non può riprendere subito {F0}.`, `${cap(noi)} prende ${preso} senza che l'avversario possa riprendere subito {F0}.`];
      return [`${cap(chi)} prende ${preso} e l'avversario può riprendere {F0}.`, `${cap(noi)} prende ${preso} con ${chi}: l'avversario ha modo di riprendere {F0}.`];
    }
    case 'mette-in-salvo':
      return [`${cap(il(v('pezzo')))} era sotto il tiro ${del(v('con'))} in ${v('attaccante')}: in ${v('a')} si mette al sicuro {F0}.`,
        `Così ${il(v('pezzo'))} si toglie dall'attacco ${del(v('con'))} in ${v('attaccante')} e in ${v('a')} è al sicuro {F0}.`];
    case 'difende': {
      const cosa = `${il(v('pezzo'))} in ${v('casa')}`;
      const chi = `${il(v('con'))} in ${v('da')}`;
      return v('stato') === 'attaccato'
        ? [`${cap(chi)} difende ${cosa}, che ${il(v('chi'))} in ${v('attaccante')} attacca {F0}.`, `${cap(cosa)}, sotto il tiro ${del(v('chi'))} in ${v('attaccante')}, riceve la difesa ${del(v('con'))} in ${v('da')} {F0}.`]
        : [`${cap(chi)} difende ${cosa}, che prima nessun pezzo proteggeva {F0}.`, `Da ${v('da')} ${il(v('con'))} protegge ${cosa}, che prima era senza protezione {F0}.`];
    }
    case 'attacca': {
      const chi = `${il(v('con'))} in ${v('da')}`;
      const cosa = `${il(v('pezzo'))} in ${v('casa')}`;
      const perche = percheAttacco(p);
      return [`${cap(chi)} attacca ${cosa}, ${perche} {F0}.`, `Con questa mossa ${chi} mette sotto tiro ${cosa}, ${perche} {F0}.`];
    }
    case 'inchioda': {
      const chi = `${il(v('con'))} in ${v('da')}`;
      const cosa = `${il(v('pezzo'))} in ${v('su')}`;
      return v('contro') === 'k'
        ? [`${cap(chi)} inchioda ${cosa} al re {F0}.`, `${cap(chi)} inchioda ${cosa}: se si spostasse, lascerebbe il re sotto scacco {F0}.`]
        : [`${cap(chi)} inchioda ${cosa} alla donna {F0}.`, `${cap(chi)} inchioda ${cosa}: se si sposta, la donna resta sotto il tiro {F0}.`];
    }
    case 'sfida-centro':
      return [`Il pedone in ${v('da')} sfida il pedone avversario in ${v('casa')}, al centro {F0}.`, `Nel centro il pedone in ${v('da')} contesta quello avversario in ${v('casa')} {F0}.`];
    case 'occupa-centro':
      return [`${cap(il(v('pezzo')))} occupa ${v('casa')}, una casa del centro {F0}.`, `${cap(noi)} mette ${il(v('pezzo'))} in ${v('casa')}, nel cuore della scacchiera {F0}.`];
    case 'sviluppa':
      return [`Con questa mossa entra in gioco ${il(v('pezzo'))}, che ora è in ${v('a')} {F0}.`, `${cap(il(v('pezzo')))} esce dalla casa di partenza e si sistema in ${v('a')} {F0}.`, `${cap(noi)} sviluppa ${il(v('pezzo'))} in ${v('a')} {F0}.`];
    case 'controlla-centro':
      return [`Da ${v('da')} ${il(v('pezzo'))} controlla ${caseCentro(v('case'))} al centro {F0}.`, `${cap(il(v('pezzo')))} in ${v('da')} tiene d'occhio ${caseCentro(v('case'))} al centro {F0}.`];
    case 'apre': {
      const l = elenco(pezziAperti(v('pezzi')));
      return [`Lasciando ${a}, la mossa apre la strada ${l} {F0}.`, `La casa ${a} si libera e si allunga la linea davanti ${l} {F0}.`, `Lasciando ${a}, la mossa dà più spazio ${l} {F0}.`];
    }
    case 'libera-arrocco':
      return [`Si libera l'ultima casa tra il re e la torre ${ALA[v('lato')]}: la strada per l'arrocco è aperta {F0}.`, `Ora tra il re e la torre ${ALA[v('lato')]} non restano pezzi, e l'arrocco da quella parte è più vicino {F0}.`];
    case 'perde-arrocco': {
      const quale = v('lato') === 'entrambi' ? "all'arrocco" : `all'arrocco ${ALA[v('lato')]}`;
      return [`Spostando ${il(v('pezzo'))}, ${noi} rinuncia ${quale} {F0}.`];
    }
    case 'controlla-casa':
      return [`Il pedone in ${v('da')} controlla la casa ${v('casa')}: se ${il(v('pezzo'))} in ${v('chi')} si mette lì, può essere preso {F0}.`,
        `Ora ${il(v('pezzo'))} in ${v('chi')} non ha più libera la casa ${v('casa')}, controllata dal pedone in ${v('da')} {F0}.`];
    case 'colonna': {
      const vuota = v('tipo') === 'aperta' ? 'senza pedoni' : `senza pedoni del ${COLORE[io]}`;
      return [`La torre in ${v('casa')} occupa la colonna ${v('colonna')}, ${vuota} {F0}.`, `Da ${v('casa')} la torre controlla una colonna ${vuota} {F0}.`];
    }
    case 'collega-torri':
      return [`Ora le torri sono collegate: tra loro non ci sono più pezzi {F0}.`, `Le torri di ${noi.slice(3)} si proteggono a vicenda, senza pezzi in mezzo {F0}.`];
    default:
      return [];
  }
}

/** Il «perché» di una mossa: le frasi degli effetti, senza doppioni e con quelli collegati uniti. Ordinate per priorità. */
export function frasiEffetti(effetti: readonly FattoEffetto[]): FraseEffetto[] {
  const per = new Map(effetti.map((f) => [f.kind, f]));
  const togli = (k: string): void => void per.delete(k);
  const sfida = per.get('sfida-centro');
  const attacca = per.get('attacca');
  const inchioda = per.get('inchioda');
  const centro = per.get('controlla-centro');
  // Le due minacce dicono già lo scacco e l'attacco.
  if (per.has('doppio-attacco')) {
    togli('scacco');
    togli('attacca');
  }
  if (attacca && sfida && attacca.params['casa'] === sfida.params['casa']) togli('attacca');
  if (attacca && inchioda && attacca.params['casa'] === inchioda.params['su']) togli('attacca');
  if (centro && sfida && centro.params['case'] === sfida.params['casa']) togli('controlla-centro');
  const presa = per.get('cattura');
  // La sfida dice già «al centro»: non si ripete che il pedone lo occupa.
  if ((presa || sfida) && per.has('occupa-centro')) togli('occupa-centro');

  // Una casa del centro già detta da un attacco o da una sfida non si ripete nel «controlla».
  const gia = [per.get('attacca')?.params['casa'], per.get('sfida-centro')?.params['casa']];
  const controllate = (s: string): string => s.split(' ').filter((x) => !gia.includes(x)).join(' ');
  const pieno = per.get('controlla-centro');
  if (pieno && controllate(pieno.params['case']!) === '') togli('controlla-centro');
  const out: FraseEffetto[] = [];
  const unisci = (id: string, x: FattoEffetto, y: FattoEffetto, varianti: string[]): void => {
    out.push({ id, fatti: [x, y], priorita: Math.min(prioritaEffetto(x), prioritaEffetto(y)), varianti });
    togli(x.kind);
    togli(y.kind);
  };
  const svil = per.get('sviluppa');
  const occ = per.get('occupa-centro');
  const ctr = per.get('controlla-centro');
  if (svil && ctr) {
    const chi = il(svil.params['pezzo']!);
    const dove = svil.params['a']!;
    const c = caseCentro(controllate(ctr.params['case']!));
    const noi = `il ${COLORE[sideToMove(svil.pos)]}`;
    unisci('sviluppa-centro', svil, ctr, [
      `${cap(noi)} sviluppa ${chi} in ${dove}, da dove controlla ${c} al centro {F0}{F1}.`,
      `${cap(chi)} esce in ${dove} e tiene d'occhio ${c} al centro {F0}{F1}.`,
      `${cap(noi)} porta in gioco ${chi}: da ${dove} controlla ${c} al centro {F0}{F1}.`,
    ]);
  }
  // La linea aperta resta una frase sua: la apre la casa che il pezzo lascia, non quella in cui arriva.
  if (occ && ctr) {
    const chi = il(occ.params['pezzo']!);
    const c = caseCentro(controllate(ctr.params['case']!));
    unisci('occupa-controlla', occ, ctr, [
      `${cap(chi)} occupa ${occ.params['casa']} al centro e controlla ${c} {F0}{F1}.`,
      `Con ${chi} in ${occ.params['casa']} arriva un presidio al centro, che controlla anche ${c} {F0}{F1}.`,
    ]);
  }
  for (const f of per.values()) {
    const v = frasi(f.kind === 'controlla-centro' ? { ...f, params: { ...f.params, case: controllate(f.params['case']!) } } : f);
    if (v.length > 0) out.push({ id: f.kind, fatti: [f], priorita: prioritaEffetto(f), varianti: v });
  }
  return unisciSoggetto(out.sort(perPriorita), controllate);
}

const perPriorita = (x: FraseEffetto, y: FraseEffetto): number => x.priorita - y.priorita || (x.id < y.id ? -1 : 1);

/**
 * Che cosa fa il pezzo mosso, come predicato («attacca il cavallo in f6, che vale più del pedone»); `undefined` se il soggetto
 * dell'effetto è un altro. Serve a non avere due frasi di fila con lo stesso soggetto (V1-077).
 */
function predicato(f: FattoEffetto, controllate: (s: string) => string): string | undefined {
  const p = f.params;
  const v = (k: string): string => p[k] ?? '';
  const delPezzo = v('da') === f.uci.slice(2, 4);
  switch (f.kind) {
    case 'doppio-attacco': return doppioPredicato(p);
    case 'scacco': return delPezzo ? 'dà scacco al re' : undefined;
    // La spiegazione lunga del «non si può riprendere» resta una frase sua: unita ad altro diventa illeggibile.
    case 'attacca': return delPezzo && v('difensori') !== 'non-ripresa' ? `attacca ${il(v('pezzo'))} in ${v('casa')}, ${percheAttacco(p)}` : undefined;
    case 'inchioda': return delPezzo ? `inchioda ${il(v('pezzo'))} in ${v('su')} ${v('contro') === 'k' ? 'al re' : 'alla donna'}` : undefined;
    case 'difende': return delPezzo
      ? `difende ${il(v('pezzo'))} in ${v('casa')}, ${v('stato') === 'attaccato' ? `che ${il(v('chi'))} in ${v('attaccante')} attacca` : 'che prima nessun pezzo proteggeva'}` : undefined;
    case 'sfida-centro': return delPezzo ? `sfida il pedone avversario in ${v('casa')}, al centro` : undefined;
    case 'occupa-centro': return 'occupa il centro';
    case 'para-scacco': return v('modo') === 're' || v('modo') === 're-prende' || v('modo') === 'prende' ? undefined : 'ferma lo scacco';
    case 'controlla-centro': return delPezzo && controllate(v('case')) !== '' ? `controlla ${caseCentro(controllate(v('case')))} al centro` : undefined;
    default: return undefined;
  }
}

/**
 * Unisce in UNA frase due cose che fa lo stesso pezzo (quello mosso), al massimo DUE fatti per frase. La frase che apre è lo
 * sviluppo, la messa al sicuro o la presa, se ci sono; il resto sono predicati. Ciò che non ci sta e ha ancora quel soggetto
 * va nell'approfondita.
 */
function unisciSoggetto(frasiOrdinate: FraseEffetto[], controllate: (s: string) => string): FraseEffetto[] {
  const predicati = (u: FraseEffetto): string[] | undefined => {
    const ps = u.fatti.map((f) => predicato(f, controllate));
    return ps.every((x): x is string => x !== undefined) ? ps : undefined;
  };
  const apertura = frasiOrdinate.find((u) => u.id === 'sviluppa' || u.id === 'sviluppa-centro' || u.id === 'mette-in-salvo' || u.id === 'cattura');
  const altre = frasiOrdinate.filter((u) => u !== apertura && predicati(u) !== undefined);
  const scelte: FraseEffetto[] = [];
  const testi: string[] = [];
  let fattiUsati = apertura?.fatti.length ?? 0;
  for (const u of altre) {
    if (fattiUsati + u.fatti.length > 2) continue;
    scelte.push(u);
    testi.push(...predicati(u)!);
    fattiUsati += u.fatti.length;
  }
  if (scelte.length === 0 || (apertura === undefined && testi.length < 2)) return frasiOrdinate;
  // «Occupa il centro e controlla la casa d5 al centro»: il centro si dice una volta sola.
  if (testi.includes('occupa il centro')) testi.forEach((t, i) => { if (t.startsWith('controlla ')) testi[i] = t.replace(/ al centro$/, ''); });
  const coda = testi.length === 1 ? testi[0]!
    : `${testi.slice(0, -1).join(', ')}${testi[testi.length - 2]!.includes(', ') ? ', e' : ' e'} ${testi[testi.length - 1]!}`;
  const usate = [...(apertura ? [apertura] : []), ...scelte];
  const fatti = usate.flatMap((u) => u.fatti);
  const rif = fatti.map((_f, i) => `{F${i}}`).join('');
  const primo = (apertura ?? scelte[0]!).fatti[0]!;
  const b = primo.uci.slice(2, 4);
  const mosso = fatti.find((f) => f.kind === 'sviluppa' || f.kind === 'occupa-centro' || f.kind === 'mette-in-salvo' || f.kind === 'cattura')?.params['pezzo']
    ?? fatti.find((f) => f.params['da'] === b && f.params['con'] !== undefined)?.params['con']
    ?? fatti.find((f) => ((f.kind === 'scacco' || f.kind === 'doppio-attacco') && f.params['da'] === b) || f.kind === 'para-scacco')?.params['pezzo']
    ?? 'p';
  const chi = il(mosso);
  const noi = `il ${COLORE[sideToMove(primo.pos)]}`;
  let varianti: string[];
  if (apertura?.id === 'sviluppa') {
    varianti = [`${cap(noi)} sviluppa ${chi} in ${b}: da lì ${coda} ${rif}.`, `${cap(chi)} esce in ${b} e da lì ${coda} ${rif}.`];
  } else if (apertura?.id === 'mette-in-salvo') {
    const p = apertura.fatti[0]!.params;
    varianti = [`${cap(chi)} si toglie dall'attacco ${del(p['con']!)} in ${p['attaccante']}: in ${b} è al sicuro, e da lì ${coda} ${rif}.`];
  } else if (apertura?.id === 'cattura') {
    const p = apertura.fatti[0]!.params;
    const preso = p['preso']!;
    const con = preso === p['pezzo'] ? `${femminile(preso) ? 'una sua ' : 'un suo '}${NOMI[preso]}` : chi;
    const presa = `${cap(noi)} prende in ${b} ${articoloUn(preso)}${NOMI[preso]} con ${con}`;
    const poi = p['conto'] === 'uguale' ? ' e il materiale dei due colori torna uguale'
      : p['riprende'] === 'no' ? " senza che l'avversario possa riprendere subito" : " (l'avversario può riprendere)";
    varianti = [`${presa}${poi}: da lì ${chi} ${coda} ${rif}.`];
  } else {
    varianti = [`${cap(chi)} in ${b} ${coda} ${rif}.`, `Con questa mossa ${chi} in ${b} ${coda} ${rif}.`];
  }
  const unita: FraseEffetto = { id: `mosso-${usate.map((u) => u.id).join('-')}`, fatti, priorita: Math.min(...usate.map((u) => u.priorita)), varianti };
  const resto = frasiOrdinate.filter((u) => !usate.includes(u)).map((u) => (predicati(u) !== undefined ? { ...u, soloApprofondita: true } : u));
  return [unita, ...resto].sort(perPriorita);
}

/** Che cosa fa la mossa di risposta, come inciso («che prende il pedone in e4»). Al massimo due cose, le più importanti. */
export function clausoleRisposta(effetti: readonly FattoEffetto[]): { fatto: FattoEffetto; testo: string }[] {
  const out: { fatto: FattoEffetto; testo: string }[] = [];
  for (const f of [...effetti].sort((x, y) => prioritaEffetto(x) - prioritaEffetto(y))) {
    const p = f.params;
    const v = (k: string): string => p[k] ?? '';
    let t: string | undefined;
    switch (f.kind) {
      case 'doppio-attacco':
        t = doppioPredicato(p) ?? `scopre lo scacco al re e attacca ${bersaglio(p, '1')}`;
        break;
      case 'scacco': t = 'dà scacco al re'; break;
      case 'cattura': t = `prende ${il(v('preso'))} in ${v('casa')}${v('riprende') === 'no' ? ' senza che si possa riprendere' : ''}`; break;
      case 'arrocco': t = 'arrocca'; break;
      case 'mette-in-salvo': t = `mette al sicuro ${il(v('pezzo'))}`; break;
      case 'difende': t = `difende ${il(v('pezzo'))} in ${v('casa')}`; break;
      case 'attacca': t = `attacca ${il(v('pezzo'))} in ${v('casa')}`; break;
      case 'inchioda': t = `inchioda ${il(v('pezzo'))} in ${v('su')} ${v('contro') === 'k' ? 'al re' : 'alla donna'}`; break;
      case 'sfida-centro': t = `sfida il pedone in ${v('casa')}`; break;
      case 'occupa-centro': t = `occupa la casa ${v('casa')} al centro`; break;
      case 'sviluppa': t = `porta in gioco ${il(v('pezzo'))}`; break;
      case 'controlla-centro': t = `controlla ${caseCentro(v('case'))} al centro`; break;
      case 'apre': t = `lasciando ${f.uci.slice(0, 2)} apre la strada ${elenco(pezziAperti(v('pezzi')))}`; break;
      default: t = undefined;
    }
    if (t === undefined) continue;
    // La doppia minaccia dice già tutto: da sola, altrimenti le due «che» di seguito non si capiscono.
    if (out.some((x) => x.fatto.kind === 'doppio-attacco')) continue;
    // Doppioni: una sfida o un attacco dicono già quale casa; un'inchiodatura dice già quale pezzo.
    if (out.some((x) => (x.fatto.kind === 'sfida-centro' && (f.kind === 'controlla-centro' || f.kind === 'attacca'))
      || (x.fatto.kind === 'cattura' && f.kind === 'occupa-centro'))) continue;
    out.push({ fatto: f, testo: t });
    if (out.length === 2) break;
  }
  return out;
}

/** «nell'8%», «dall'11,4%», «il 24%»: la preposizione articolata davanti a un numero letto ad alta voce. */
export function conArticolo(prefisso: 'nel' | 'dal' | 'al' | 'del' | 'il', numero: string): string {
  // Davanti a vocale (uno, otto, undici, ottanta…) l'articolo si apostrofa; davanti a «zero» diventa «lo».
  const vocaleIniziale = /^(?:1|8|11|8\d)(?:,\d+)?$/.test(numero);
  const zero = /^0(?:,\d+)?$/.test(numero);
  const forme = { nel: ["nell'", 'nello'], dal: ["dall'", 'dallo'], al: ["all'", 'allo'], del: ["dell'", 'dello'], il: ["l'", 'lo'] } as const;
  if (vocaleIniziale) return `${forme[prefisso][0]}${numero}%`;
  return zero ? `${forme[prefisso][1]} ${numero}%` : `${prefisso} ${numero}%`;
}
