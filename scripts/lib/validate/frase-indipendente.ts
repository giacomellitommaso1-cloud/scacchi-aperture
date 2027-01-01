// Controllo INDIPENDENTE della frase del maestro (V2-032, Regola n.1). Non usa il compositore di `core/explain/frase`:
// legge il testo, ne ricava le affermazioni (verbi, case, pezzi, mosse) e le ricontrolla sui fatti e sulla scacchiera.
// Vale per le frasi calcolate e per quelle scritte a mano: una frase, al massimo 12 parole, mosse legali, nessuna frequenza,
// ogni affermazione provata. Ciò che non si riconosce è uno scarto.
import { Chess, type Square } from 'chess.js';
import { controllaDifesa, controllaEffetto, type FattoLetto, type SpiegazioneLetta } from './effetti-indipendente';
import { perditaVera } from './materiale-indipendente';

export const MAX_PAROLE = 12;
/** Ripetuta qui apposta: il controllo non prende la soglia dal codice che controlla. */
const SOGLIA_ERRORE_CP = 50;
const VAL: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const NOMI: Record<string, string> = { pedone: 'p', pedoni: 'p', cavallo: 'n', alfiere: 'b', torre: 'r', torri: 'r', donna: 'q', re: 'k' };
const NUMERI: Record<string, number> = { una: 1, due: 2, tre: 3, quattro: 4, cinque: 5, sei: 6, sette: 7, otto: 8, nove: 9, dieci: 10 };
const LINEA = /\[\[l:([^:\]]+):([^\]]+)\]\]/g;
/** Frequenze, intenzioni e giudizi vuoti: non si provano con i dati collegati. */
const VIETATE = /%|\bspesso\b|di solito|solitamente|\brar[aoie]\b|\braramente\b|giocat[aoie]\b|popolar|frequen|\bcomun[ei]\b|\bmai\b|\bsempre\b|\bvuole\b|\bpian[oi]\b|\bidea\b|buona mossa|ottim[ao]|bell[ao]\b|bravo|\bfacile|vinci la partita/iu;

const fenDi = (key: string): string => `${key} 0 1`;
/** Chiavi di posizione uguali a meno della presa al varco, che i dati e chess.js possono scrivere in modo diverso. */
const stessa = (a: unknown, b: string): boolean => String(a).split(' ').slice(0, 3).join(' ') === b.split(' ').slice(0, 3).join(' ');

interface Letta { testo: string; mosse: { base: string; uci: string }[] }

/** Forma della frase e mosse citate; `errori` vuoto = forma ammessa. */
function leggi(frase: string, pos: string, move: string): { letta: Letta; errori: string[] } {
  const errori: string[] = [];
  const mosse: Letta['mosse'] = [];
  const testo = frase.replace(LINEA, (_m, base: string, uci: string) => {
    const elenco = uci.trim().split(/\s+/);
    if (elenco.length !== 1) errori.push('nella frase ci sta una mossa per volta');
    mosse.push({ base, uci: elenco[0]! });
    return 'MOSSA';
  });
  if (/\[|\]/.test(testo)) errori.push('markup non ammesso nella frase');
  const parole = testo.split(/\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x)).length;
  if (parole > MAX_PAROLE) errori.push(`${parole} parole, al massimo ${MAX_PAROLE}`);
  if (parole === 0) errori.push('frase vuota');
  if (!/^[^.!?…\n]*[.!?]$/u.test(testo.trim())) errori.push('serve una sola frase, chiusa dal punto');
  const v = VIETATE.exec(testo);
  if (v) errori.push(`«${v[0]}»: frequenza, intenzione o giudizio senza prova`);
  for (const m of mosse) {
    try {
      const g = new Chess(fenDi(m.base === 'P' || m.base === 'Q' ? pos : m.base));
      if (m.base === 'Q') g.move({ from: move.slice(0, 2), to: move.slice(2, 4), promotion: move[4] });
      g.move({ from: m.uci.slice(0, 2), to: m.uci.slice(2, 4), promotion: m.uci[4] });
    } catch {
      errori.push(`mossa illegale nella frase: ${m.uci}`);
    }
  }
  return { letta: { testo, mosse }, errori };
}

interface Pezzo { type: string; color: string }
interface Scacchiere { P: Chess; Q: Chess }
function scacchiere(pos: string, move: string): Scacchiere {
  const P = new Chess(fenDi(pos));
  const Q = new Chess(fenDi(pos));
  Q.move({ from: move.slice(0, 2), to: move.slice(2, 4), promotion: move[4] });
  return { P, Q };
}
const su = (g: Chess, casa: string): Pezzo | undefined => g.get(casa as Square) as Pezzo | undefined;
/** «il cavallo in f6»: il pezzo detto deve stare davvero su quella casa, prima o dopo la mossa. */
function coppieSbagliate(testo: string, s: Scacchiere, dopoRisposta?: Chess): string[] {
  const out: string[] = [];
  for (const m of testo.matchAll(/\b(pedone|cavallo|alfiere|torre|donna|re) in ([a-h][1-8])\b/giu)) {
    const t = NOMI[m[1]!.toLowerCase()]!;
    if (su(s.P, m[2]!)?.type !== t && su(s.Q, m[2]!)?.type !== t && (!dopoRisposta || su(dopoRisposta, m[2]!)?.type !== t)) out.push(`in ${m[2]} non c'è il ${m[1]}`);
  }
  return out;
}

const par = (f: FattoLetto): Record<string, string> => (f['params'] ?? {}) as Record<string, string>;

/** Affermazione → fatti che la possono provare. */
interface Regola { re: RegExp; nome: string; prova: (f: FattoLetto, t: string) => boolean }
const effetto = (kinds: string[], se: (p: Record<string, string>) => boolean = () => true) =>
  (f: FattoLetto): boolean => f.type === 'effetto' && kinds.includes(String(f['kind'])) && se(par(f));

const REGOLE: Regola[] = [
  { nome: 'scacco', re: /\bscacco\b/iu, prova: effetto(['scacco', 'para-scacco', 'doppio-attacco', 'inchioda']) },
  { nome: 'parata dello scacco', re: /para lo scacco|ferma lo scacco|dallo scacco|che dava scacco/iu, prova: effetto(['para-scacco']) },
  { nome: 'arrocco fatto', re: /\barrocca\b|con l'arrocco/iu, prova: effetto(['arrocco']) },
  { nome: 'strada per l’arrocco', re: /strada (?:per l'|all')arrocco/iu, prova: effetto(['libera-arrocco']) },
  { nome: 'sviluppo', re: /svilupp|in gioco|fa uscire|\besce (?:in|e si)\b/iu, prova: effetto(['sviluppa']) },
  { nome: 'controllo', re: /controlla/iu, prova: effetto(['controlla-centro', 'controlla-casa']) },
  { nome: 'casa tolta', re: /toglie la casa/iu, prova: effetto(['controlla-casa']) },
  { nome: 'difesa', re: /difende\b|protegg|un difensore/iu, prova: effetto(['difende']) },
  { nome: 'pezzo attaccato', re: /attaccat[oa]\b|che è sotto attacco/iu, prova: effetto(['difende'], (p) => p['stato'] === 'attaccato') },
  { nome: 'attacco', re: /\battacca\b|mette sotto attacco|doppia minaccia/iu, prova: effetto(['attacca', 'doppio-attacco']) },
  { nome: 'due bersagli', re: /insieme|doppia minaccia/iu, prova: effetto(['doppio-attacco']) },
  { nome: 'valore', re: /vale più/iu, prova: effetto(['attacca'], (p) => p['perche'] === 'vale-di-piu') },
  { nome: 'presa', re: /\bprende|\bprendendo|\bpresa\b|cattura/iu, prova: effetto(['cattura', 'para-scacco']) },
  { nome: 'conto pari', re: /\bpari\b/iu, prova: effetto(['cattura'], (p) => p['conto'] === 'uguale') },
  { nome: 'senza ripresa', re: /nessuno può riprendere|senza ripresa|non si può riprendere/iu, prova: effetto(['cattura'], (p) => p['riprende'] === 'no') },
  { nome: 'messa al sicuro', re: /al sicuro/iu, prova: effetto(['mette-in-salvo']) },
  { nome: 'inchiodatura', re: /inchioda/iu, prova: effetto(['inchioda']) },
  { nome: 'sfida al centro', re: /sfida|contesta/iu, prova: effetto(['sfida-centro']) },
  { nome: 'centro', re: /\bcentro\b/iu, prova: effetto(['occupa-centro', 'controlla-centro', 'sfida-centro']) },
  { nome: 'arrocco perso', re: /rinuncia all'arrocco/iu, prova: effetto(['perde-arrocco']) },
  { nome: 'margine netto', re: /le altre rendono meno/iu, prova: (f) => f.type === 'confronto' && f['distacco'] === 'sensibile' },
  { nome: 'seconda scelta', re: /seconda scelta/iu, prova: (f) => f.type === 'confronto' && f['secondo'] === true && f['distacco'] !== 'sensibile' },
  { nome: 'equilibrio', re: /equilibrio/iu, prova: (f) => f.type === 'valutazione' && f['scale'] === 'equilibrio' },
  { nome: 'linea aperta', re: /apre la strada (?!all'arrocco)|linea davanti|più spazio/iu, prova: effetto(['apre']) },
  { nome: 'colonna', re: /colonna/iu, prova: effetto(['colonna']) },
  { nome: 'torri collegate', re: /collega le torri/iu, prova: effetto(['collega-torri']) },
  {
    nome: 'senza difesa', re: /senza difesa/iu,
    prova: (f) => (f.type === 'statico' && f['kind'] === 'indifeso') || effetto(['attacca'], (p) => p['difensori'] === 'nessuno')(f)
      || effetto(['difende'], (p) => p['stato'] === 'scoperto')(f)
      || effetto(['doppio-attacco'], (p) => p['perche1'] === 'senza-difesa' || p['perche2'] === 'senza-difesa')(f),
  },
  { nome: 'matto', re: /\bmatto\b/iu, prova: (f) => f.type === 'matto' },
  { nome: 'scelta del motore', re: /\bmotore\b/iu, prova: (f) => f.type === 'migliore' || f.type === 'perdita' },
  { nome: 'errore', re: /\berrore\b/iu, prova: (f) => f.type === 'perdita' && Number(f['minCp']) > SOGLIA_ERRORE_CP },
  { nome: 'guadagno', re: /guadagna|si può vincere/iu, prova: (f) => f.type === 'materiale' && Number(f['points']) > 0 },
  { nome: 'chi guadagna', re: /il (?:Bianco|Nero) guadagna/u, prova: (f, t) => f.type === 'materiale' && t.includes(`il ${f['side'] === 'w' ? 'Bianco' : 'Nero'} guadagna`) },
  { nome: 'vantaggio', re: /vantaggio/iu, prova: (f) => f.type === 'valutazione' && String(f['scale']).includes('vantaggio') },
];

/** Case e pezzi che i fatti usati permettono di nominare. */
function ammessi(fatti: readonly FattoLetto[]): { case: Set<string>; pezzi: Set<string> } {
  const c = new Set<string>(), p = new Set<string>();
  for (const f of fatti) {
    for (const v of Object.values(par(f))) {
      for (const x of String(v).split(' ')) {
        if (/^[a-h][1-8]$/.test(x)) c.add(x);
        else if (/^[pnbrqk]$/.test(x)) p.add(x);
        else if (/^[pnbrqk][a-h][1-8]$/.test(x)) { p.add(x[0]!); c.add(x.slice(1)); }
      }
    }
    const k = String(f['kind']);
    if (k === 'arrocco' || k === 'libera-arrocco') { p.add('k'); p.add('r'); }
    if (k === 'colonna' || k === 'collega-torri') p.add('r');
    if (k === 'sfida-centro' || k === 'controlla-casa') p.add('p');
    if (k === 'scacco' || k === 'para-scacco' || k === 'doppio-attacco' || k === 'inchioda' || f.type === 'matto') p.add('k');
  }
  return { case: c, pezzi: p };
}

/** Frase di una spiegazione di mossa (`pos/` e `data/manual/spiegazioni`). */
export function controllaFrase(frase: string, x: SpiegazioneLetta): string[] {
  const pos = String(x.pos), move = String(x.move);
  let s: Scacchiere;
  try {
    s = scacchiere(pos, move);
  } catch {
    return [`frase: la mossa ${move} non si può giocare`];
  }
  const { letta, errori } = leggi(frase, pos, move);
  const t = letta.testo;
  const tutti = (Array.isArray(x.facts) ? x.facts : []) as FattoLetto[];
  // «…MOSSA, che …»: si parla della risposta del motore, cioè del fatto «migliore» della posizione dopo la mia mossa.
  const dopo = s.Q.fen().split(' ').slice(0, 4).join(' ');
  const suRisposta = /(?:ora c'è|il motore risponde|la risposta del motore è) MOSSA, che /iu.test(t);
  const risposta = suRisposta ? letta.mosse[0] : undefined;
  if (suRisposta && (risposta?.base !== 'Q' || !tutti.some((f) => f.type === 'migliore' && stessa(f['pos'], dopo) && f['uci'] === risposta.uci))) errori.push('non è la risposta del motore');
  // Gli effetti che contano sono quelli della mossa di cui si parla: la mia, oppure la risposta.
  const fatti = tutti.filter((f) => f.type !== 'effetto'
    || (risposta ? stessa(f['pos'], dopo) && f['uci'] === risposta.uci : f['pos'] === pos && f['uci'] === move));
  // Valutazione e confronto devono parlare di questa mossa.
  for (const f of tutti) {
    if (/equilibrio/iu.test(t) && f.type === 'valutazione' && f['scale'] === 'equilibrio' && !stessa(f['pos'], dopo)) errori.push("l'equilibrio è di un'altra posizione");
    if (/le altre rendono meno|seconda scelta/iu.test(t) && f.type === 'confronto' && (f['pos'] !== pos || f['a'] !== move)) errori.push('il confronto è di un\'altra mossa');
  }
  const seconda = /seconda scelta/iu.test(t) ? letta.mosse[0]?.uci : undefined;
  if (seconda !== undefined && !tutti.some((f) => f.type === 'confronto' && f['b'] === seconda)) errori.push('la seconda scelta detta non è quella dei fatti');
  // Una mossa che i fatti dicono errore non si presenta per ciò che fa di buono.
  const errata = tutti.some((f) => f.type === 'perdita' && f['pos'] === pos && f['uci'] === move && Number(f['minCp']) > SOGLIA_ERRORE_CP);
  if (errata && !/errore|matto|vincere|guadagna|senza difesa|vantaggio|ora c'è|motore risponde/iu.test(t)) errori.push('la mossa è un errore e la frase non lo dice');
  const usati: FattoLetto[] = [];
  let riconosciute = 0;
  for (const r of REGOLE) {
    if (!r.re.test(t)) continue;
    riconosciute++;
    const prove = fatti.filter((f) => r.prova(f, t));
    const vere = prove.filter((f) => (f.type === 'effetto' ? controllaEffetto(f) === undefined : f.type === 'statico' ? controllaDifesa(f) === undefined : true));
    if (vere.length === 0) errori.push(`${r.nome}: nessun fatto collegato lo prova`);
    usati.push(...vere);
  }
  if (riconosciute === 0) errori.push('nessuna affermazione riconosciuta');

  // Il motore nelle mosse: il fatto deve parlare di questa mossa.
  if (/più forte|primo posto|la preferisce/iu.test(t) && !fatti.some((f) => f.type === 'migliore' && f['pos'] === pos && f['uci'] === move)) errori.push('il motore non mette questa mossa al primo posto');
  const io = s.P.turn(), lui = io === 'w' ? 'b' : 'w';
  const col = /il (Bianco|Nero) ha un (leggero vantaggio|vantaggio chiaro|vantaggio decisivo)/u.exec(t);
  if (col) {
    const scala = col[2] === 'leggero vantaggio' ? 'leggero-vantaggio' : col[2]!.replace(' ', '-');
    if (!fatti.some((f) => f.type === 'valutazione' && f['side'] === (col[1] === 'Bianco' ? 'w' : 'b') && f['scale'] === scala)) errori.push('la valutazione detta non è quella dei fatti');
  }
  const inN = /matto (?:subito|in (\p{L}+) moss)/u.exec(t);
  if (inN) {
    const n = inN[1] ? NUMERI[inN[1]] : 1;
    if (!fatti.some((f) => f.type === 'matto' && Number(f['inN']) === n && f['side'] === lui)) errori.push('il matto detto non è quello dei fatti');
  }
  // Guadagno di materiale dell'avversario: si rigioca la linea.
  if (/guadagna|si può vincere/iu.test(t)) {
    const f = fatti.find((y) => y.type === 'materiale' && y['side'] === lui);
    const conto = (g: Chess): number => g.board().flat().reduce((a, q) => a + (q ? (q.color === lui ? 1 : -1) * VAL[q.type]! : 0), 0);
    try {
      const g = new Chess(s.Q.fen());
      const prima = conto(g);
      for (const u of f!['line'] as string[]) g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      if (conto(g) - prima < Number(f!['points'])) errori.push('la linea non guadagna il materiale detto');
    } catch {
      errori.push('il guadagno detto non si può rigiocare');
    }
    const vinto = /si può vincere (?:il |la |l')(\p{L}+)/u.exec(t);
    if (vinto) {
      const u = letta.mosse[0]?.uci ?? '';
      const preso = su(s.Q, u.slice(2, 4));
      if (!f || preso?.type !== NOMI[vinto[1]!] || preso?.color !== io || VAL[preso.type] !== Number(f['points']) || (f['line'] as string[])[0] !== u) errori.push('non è quel pezzo che si vince');
    }
  }
  const lecite = ammessi(usati);
  if (risposta) {
    const da = risposta.uci.slice(0, 2);
    lecite.case.add(da);
    lecite.case.add(risposta.uci.slice(2, 4));
    const chi = su(s.Q, da)?.type;
    if (chi) lecite.pezzi.add(chi);
  }
  lecite.case.add(move.slice(0, 2));
  lecite.case.add(move.slice(2, 4));
  const mosso = su(s.P, move.slice(0, 2))?.type;
  if (mosso) lecite.pezzi.add(mosso);
  const nudo = t.replace(/MOSSA/gu, ' ');
  for (const m of nudo.matchAll(/\b[a-h][1-8]\b/gu)) if (!lecite.case.has(m[0])) errori.push(`la casa ${m[0]} non è nei fatti usati`);
  // Il pezzo di un fatto «materiale» o «indifeso» sta sulla scacchiera: lo controllano le coppie e il guadagno.
  // «Senza pedoni (propri)» dice che cosa manca su una colonna: la verità la controlla il fatto `colonna`.
  const nominati = usati.some((f) => f['kind'] === 'colonna') ? nudo.replace(/senza pedoni( propri)?/gu, ' ') : nudo;
  for (const m of nominati.matchAll(/(?<![\p{L}])(pedone|pedoni|cavallo|alfiere|torre|torri|donna|re)(?![\p{L}])/giu)) {
    const p = NOMI[m[1]!.toLowerCase()]!;
    const inCoppia = new RegExp(`${m[1]} in [a-h][1-8]`, 'iu').test(nudo);
    if (!lecite.pezzi.has(p) && !inCoppia && !/si può vincere/iu.test(t)) errori.push(`il pezzo «${m[1]}» non è nei fatti usati`);
  }
  for (const m of nudo.matchAll(/colonna ([a-h])\b/gu)) if (!usati.some((f) => par(f)['colonna'] === m[1])) errori.push(`la colonna ${m[1]} non è nei fatti`);
  for (const m of nudo.matchAll(/arrocco (corto|lungo)/gu)) if (!usati.some((f) => par(f)['lato'] === m[1])) errori.push(`l'arrocco ${m[1]} non è nei fatti`);
  // Nella frase sulla risposta un pezzo può stare dove la risposta lo porta.
  let dopoRisposta: Chess | undefined;
  if (risposta) {
    try {
      dopoRisposta = new Chess(s.Q.fen());
      dopoRisposta.move({ from: risposta.uci.slice(0, 2), to: risposta.uci.slice(2, 4), promotion: risposta.uci[4] });
    } catch {
      dopoRisposta = undefined;
    }
  }
  errori.push(...coppieSbagliate(nudo, s, dopoRisposta));
  return [...new Set(errori)].map((e) => `frase: ${e}`);
}

// ---- confutazione ------------------------------------------------------------------------------------------------------

export interface DatiFraseConfutazione {
  pos: string;
  move: string;
  giusta?: string | undefined;
  /** La linea che si mostra, dalla posizione dopo la mia mossa. */
  linea: readonly string[];
  /** Matto contro di me in quella linea, in mosse. */
  mattoContro?: number | undefined;
  /** La prima scelta dell'analisi salvata della posizione. */
  prima?: string | undefined;
  /** La sua linea intera: ciò che si perderebbe comunque non si conta. */
  migliore?: readonly string[] | undefined;
  /** Perdita ricalcolata dal chiamante. */
  perdita: number;
}

/** Frase di una confutazione: ogni forma si riprova rigiocando la linea. */
export function controllaFraseConfutazione(frase: string, d: DatiFraseConfutazione): string[] {
  let s: Scacchiere;
  try {
    s = scacchiere(d.pos, d.move);
  } catch {
    return ['frase: la mia mossa non si può giocare'];
  }
  const { letta, errori } = leggi(frase, d.pos, d.move);
  const t = letta.testo;
  const io = s.P.turn();
  const mia = letta.mosse.length === 1 ? letta.mosse[0]!.uci : undefined;
    let m: RegExpExecArray | null;
  if ((m = /^(?:Dopo MOSSA l'avversario ti dà|Con MOSSA rischi il) matto (?:subito|in (\p{L}+) mosse)\.$/u.exec(t))) {
    if (mia !== d.move || d.mattoContro !== (m[1] ? NUMERI[m[1]] : 1)) errori.push('il matto detto non è nella linea');
  } else if ((m = /^Con MOSSA perdi (?:un |una |il |la |l')?(pedone|cavallo|alfiere|torre|donna|materiale)\.$/u.exec(t))) {
    const tipo = m[1] === 'materiale' ? undefined : NOMI[m[1]!];
    let provato = false;
    try {
      const perso = perditaVera(d.pos, d.move, d.linea, d.migliore);
      provato = perso !== undefined && (tipo === undefined || perso.pezzi.includes(tipo));
    } catch {
      errori.push('la linea non si può rigiocare');
    }
    if (mia !== d.move || !provato) errori.push(`il ${m[1]} perso non resta perso alla fine della linea`);
    if (!(d.perdita > 0)) errori.push('la mossa non perde niente');
  } else if ((m = /^(?:Con MOSSA (?:il |la |l')(\p{L}+) in ([a-h][1-8]) resta senza difesa|Dopo MOSSA nessuno salva (?:il |la |l')(\p{L}+) in ([a-h][1-8]))\.$/u.exec(t))) {
    const casa = m[2] ?? m[4]!, tipo = NOMI[m[1] ?? m[3]!];
    const p = su(s.Q, casa);
    const altro = io === 'w' ? 'b' : 'w';
    if (m[3] !== undefined && perditaVera(d.pos, d.move, d.linea, d.migliore) === undefined) errori.push('«nessuno salva» un pezzo che non risulta perso');
    if (mia !== d.move || p?.type !== tipo || p?.color !== io || s.Q.attackers(casa as Square, io).length > 0 || s.Q.attackers(casa as Square, altro).length === 0) errori.push(`il pezzo in ${casa} non è senza difesa`);
  } else if (/^Per il motore era più forte MOSSA\.$/u.test(t)) {
    if (mia === undefined || mia !== d.prima || mia === d.move) errori.push('non è la prima scelta del motore');
  } else if (/^(?:Va bene, ma|Si può fare, però) nel repertorio c'è MOSSA\.$/u.test(t)) {
    if (mia === undefined || mia !== d.giusta || mia === d.move) errori.push('non è la mossa del repertorio');
    if (!(d.perdita <= SOGLIA_ERRORE_CP)) errori.push(`«va bene» con una perdita di ${d.perdita}`);
    if (d.mattoContro !== undefined) errori.push('«va bene» con un matto contro');
    if (perditaVera(d.pos, d.move, d.linea, d.migliore) !== undefined) errori.push('«va bene» ma il materiale resta perso');
  } else errori.push('forma non riconosciuta per una confutazione');
  return [...new Set(errori)].map((e) => `frase: ${e}`);
}
