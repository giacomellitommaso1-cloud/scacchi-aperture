// Il maestro sugli errori di una partita (SPEC_ANALISI 4, compito A6).
// Regola n.1: un testo vero che non spiega l'errore NON è un motivo. Senza un motivo concreto (`motivoConcreto`) si mostra
// solo la linea con «Non ho un motivo sicuro da spiegarti»; «Spiegazione non disponibile» se mancano i dati. I fatti nascono qui e li ricontrolla `verificaPartita` (verify.ts),
// che non usa nulla di questo file. I testi già pubblicati non passano da qui.
import { applicaUci, caricaPosizione, positionKey, uciToSan } from '../chess';
import { caloDi, giudica, valoreDa, type Valore } from '../analisi/formule';
import type { Color, Evaluation } from '../model';
import { LIVE_ENGINE, MATERIAL_VALUES, MIN_EVAL_DEPTH, TACTIC_GAIN, WORD_SCALE_CP } from '../params';
import { difesaDi } from './difesa';
import { frasePartita } from './frase';
import { saldoQuiete } from './quiete';
import { verificaPartita } from './verify';

export const SPIEGAZIONE_NON_DISPONIBILE = 'Spiegazione non disponibile';
export const SENZA_MOTIVO = 'Non ho un motivo sicuro da spiegarti';

export type Pezzo = 'p' | 'n' | 'b' | 'r' | 'q';

/** Saldo dei pezzi lungo una linea, dalla posizione prima della mossa giocata: i tipi uguali si annullano. */
export interface Scambio {
  persi: Partial<Record<Pezzo, number>>;
  presi: Partial<Record<Pezzo, number>>;
  /** Punti persi (o guadagnati) al netto. */
  punti: number;
}

export type FattoPartita =
  /** Dopo la mossa l'altro lato ha il matto (prima non l'aveva). `linea` parte da Q. */
  | { tipo: 'matto-concesso'; inN: number; linea: string[] }
  /**
   * Chi ha mosso resta sotto di materiale lungo la linea da Q. `persi`, `presi` e `punti` contano dalla posizione prima della
   * mossa. Se la mossa giocata ha catturato o promosso, `giocata` separa il suo guadagno dal conto della sola linea (`poi`).
   */
  | ({ tipo: 'perdita-materiale'; linea: string[]; giocata?: { preso?: Pezzo; promosso?: Pezzo; poi: Scambio } } & Scambio)
  /** Prima della mossa c'era il matto, dopo non più. `linea` parte da P. */
  | { tipo: 'occasione'; cosa: 'matto'; inN: number; linea: string[] }
  /** La prima linea in P guadagna materiale che la mossa giocata non guadagna. `linea` parte da P. */
  | ({ tipo: 'occasione'; cosa: 'materiale'; linea: string[] } & Scambio)
  /** La prima scelta in P riprende il pezzo che l'avversario aveva appena usato per catturare, e la mossa giocata no. */
  | { tipo: 'occasione'; cosa: 'ripresa'; casa: string; pezzo: Pezzo; linea: string[] }
  /** Dettaglio di `perdita-materiale`: la prima risposta prende questo pezzo. */
  | { tipo: 'pezzo-preso'; casa: string; pezzo: Pezzo; con: Pezzo | 'k'; difesa: 'nessuna' | 'non-ripreso' | 'difeso' }
  /** Dettaglio: quel pezzo era già attaccato e senza difensori prima della mossa. */
  | { tipo: 'gia-attaccato'; casa: string; pezzo: Pezzo }
  /** Contorno (mai un motivo): il materiale spiega meno della metà del calo di valutazione. */
  | { tipo: 'altro-problema' }
  /** Contorno (mai un motivo): la prima scelta del motore in P. */
  | { tipo: 'migliore'; uci: string }
  /** Contorno (mai un motivo): dopo la mossa l'altro lato ha un vantaggio decisivo che prima non aveva. */
  | { tipo: 'vantaggio-decisivo' };

export interface IngressoPartita {
  /** Posizione (chiave) prima della mossa. */
  p: string;
  /** La mossa giocata (UCI). */
  uci: string;
  /** Analisi di P. */
  prima: Evaluation;
  /** Analisi della posizione dopo la mossa; manca solo se è stallo. Stesso motore di `prima`. */
  dopo?: Evaluation;
  /** Chi ha giocato la mossa rispetto a chi legge. */
  chi: 'tu' | 'avversario';
  /** La mossa precedente dell'avversario, per riconoscere una mancata ripresa. */
  precedente?: { p: string; uci: string };
}

export type SpiegazionePartita =
  | { disponibile: true; base: string; deep: string; fatti: FattoPartita[]; frase?: string }
  | { disponibile: false; base: string; deep: string; fatti: FattoPartita[]; motivo: string; frase?: string };

/** I fatti che spiegano davvero l'errore. Vuoto = nessun motivo da dire. */
export function motivoConcreto(fatti: readonly FattoPartita[]): FattoPartita[] {
  return fatti.filter((f) => f.tipo === 'matto-concesso' || f.tipo === 'perdita-materiale' || f.tipo === 'occasione');
}

// ---- materiale -----------------------------------------------------------------------------------

/** Semimosse guardate lungo una linea; per meno di un pezzo ne contano solo le prime. */
const ORIZZONTE = LIVE_ENGINE.liveMaxPlies;
const ORIZZONTE_POCO = 4;
/** Fin dove si aspetta che il conto si fermi, se un pezzo intero risulta già perso entro `ORIZZONTE`. */
const ORIZZONTE_LUNGO = 12;
const UN_PEZZO = MATERIAL_VALUES.n;
const PEZZI: readonly Pezzo[] = ['q', 'r', 'b', 'n', 'p'];

const fenDi = (key: string): string => `${key} 0 1`;
const altro = (c: Color): Color => (c === 'w' ? 'b' : 'w');

function conta(fen: string): Record<Color, Record<Pezzo, number>> {
  const r = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } };
  for (const riga of caricaPosizione(fen).board()) for (const c of riga) if (c && c.type !== 'k') r[c.color][c.type as Pezzo] += 1;
  return r;
}
function saldo(fen: string, lato: Color): number {
  const c = conta(fen);
  return PEZZI.reduce((a, t) => a + (c[lato][t] - c[altro(lato)][t]) * MATERIAL_VALUES[t], 0);
}

function gioca(fen: string, linea: readonly string[]): string[] {
  const fens = [fen];
  for (const m of linea) fens.push(applicaUci(fens[fens.length - 1]!, m));
  return fens;
}

/**
 * Punti «fermi» di tutta la linea: dopo `n` semimosse non restano prese che cambino il conto e la mossa che segue non è una
 * presa, una promozione o uno scacco (dopo uno scacco il conto può ribaltarsi: forchette, infilate).
 * `delta` è il cambio di materiale per `lato` rispetto a `riferimento`.
 */
function puntiFermi(fen: string, pv: readonly string[], lato: Color, riferimento: number): { n: number; delta: number }[] {
  const fens = gioca(fen, pv);
  const out: { n: number; delta: number }[] = [];
  for (let n = 1; n < fens.length; n++) {
    if (n < pv.length && /[x=+#]/.test(uciToSan(fens[n]!, pv[n]!))) continue;
    const s = saldo(fens[n]!, lato);
    if (saldoQuiete(fens[n]!, lato) === s) out.push({ n, delta: s - riferimento });
  }
  return out;
}

/** I punti fermi che hanno quel segno e che dopo non si ridimensionano più, dal più vicino. */
function stabili(punti: { n: number; delta: number }[], segno: 1 | -1): { n: number; delta: number }[] {
  return punti.filter((x, i) => x.delta * segno > 0 && punti.slice(i + 1).every((y) => y.delta * segno >= x.delta * segno));
}

/**
 * Il materiale spiega il calo? Un pezzo o più conta sempre. Due punti (qualità, pezzo per un pedone) se valgono almeno un
 * terzo del calo. Un pedone solo se è vicino nella linea e vale almeno metà del calo.
 */
function spiega(punti: number, n: number, caloCp: number, vicino: number): boolean {
  if (punti >= UN_PEZZO) return true;
  if (punti >= TACTIC_GAIN.points) return punti * 100 >= caloCp / 3;
  return punti > 0 && n <= vicino && punti * 100 >= caloCp / 2;
}

function scambio(prima: string, dopo: string, lato: Color): Scambio {
  const a = conta(prima), b = conta(dopo);
  const persi: Scambio['persi'] = {}, presi: Scambio['presi'] = {};
  for (const t of PEZZI) {
    const n = (a[lato][t] - b[lato][t]) - (a[altro(lato)][t] - b[altro(lato)][t]);
    if (n > 0) persi[t] = n;
    else if (n < 0) presi[t] = -n;
  }
  return { persi, presi, punti: Math.abs(saldo(dopo, lato) - saldo(prima, lato)) };
}

// ---- fatti ---------------------------------------------------------------------------------------

/** Centipedoni per chi ha mosso, limitati a ±1000 (come le probabilità di vittoria). */
function cpDi(v: Valore, chi: Color): number {
  const segno = chi === 'w' ? 1 : -1;
  return 'cp' in v ? Math.max(-1000, Math.min(1000, segno * v.cp)) : v.vince === chi ? 1000 : -1000;
}

/** La linea del matto, solo se chess.js la chiude davvero con il matto; altrimenti la sola prima mossa. */
function lineaMatto(fen: string, pv: readonly string[], inN: number, mosseDiChiMatta: 'prima' | 'dopo'): string[] {
  const n = mosseDiChiMatta === 'prima' ? 2 * inN - 1 : 2 * inN;
  if (pv.length >= n && caricaPosizione(gioca(fen, pv.slice(0, n)).at(-1)!).isCheckmate()) return pv.slice(0, n);
  return pv.slice(0, 1);
}

function ripresa(x: IngressoPartita): { casa: string; pezzo: Pezzo } | undefined {
  const pre = x.precedente;
  const migliore = x.prima.pvs[0]?.moves[0];
  if (!pre || !migliore || migliore === x.uci) return undefined;
  if (positionKey(applicaUci(fenDi(pre.p), pre.uci)) !== x.p) return undefined;
  const casa = pre.uci.slice(2, 4);
  if (!uciToSan(fenDi(pre.p), pre.uci).includes('x') || migliore.slice(2, 4) !== casa || x.uci.slice(2, 4) === casa) return undefined;
  const pz = caricaPosizione(fenDi(x.p)).get(casa as never);
  return pz && pz.type !== 'k' ? { casa, pezzo: pz.type as Pezzo } : undefined;
}

/** I dati ci sono tutti, ma niente spiega l'errore. */
const SENZA_FATTI = 'nessun fatto spiega l’errore';

export function fattiPartita(x: IngressoPartita): { fatti: FattoPartita[]; motivo?: string } {
  const niente = (motivo: string): { fatti: FattoPartita[]; motivo: string } => ({ fatti: [], motivo });
  const P = fenDi(x.p);
  const Q = applicaUci(P, x.uci);
  const chi: Color = x.p.split(' ')[1] === 'b' ? 'b' : 'w';
  const lui = altro(chi);
  const fine = caricaPosizione(Q);
  if (!x.dopo && !fine.isStalemate()) return niente('manca l’analisi dopo la mossa');
  if (x.prima.depth < MIN_EVAL_DEPTH || (x.dopo && x.dopo.depth < MIN_EVAL_DEPTH)) return niente('analisi troppo poco profonda');
  if (x.dopo && x.dopo.src !== x.prima.src) return niente('le due analisi non sono dello stesso motore');
  const prima = valoreDa(x.prima);
  const dopo: Valore | null = x.dopo ? valoreDa(x.dopo) : { cp: 0 };
  if (!prima || !dopo) return niente('analisi senza punteggio');
  const giudizio = giudica({ prima, dopo, chi });
  if (giudizio !== 'errore' && giudizio !== 'errore-grave') return niente('la mossa non è un errore certo');

  const fatti: FattoPartita[] = [];
  const pvP = x.prima.pvs[0]!.moves;
  const pvQ = x.dopo?.pvs[0]?.moves ?? [];
  const migliore = pvP[0];
  if (migliore === x.uci) return niente('la mossa giocata è la prima scelta di una delle due analisi');
  const caloCp = cpDi(prima, chi) - cpDi(dopo, chi);
  const matta = (v: Valore, c: Color): number | undefined => ('matto' in v && v.vince === c && v.matto > 0 ? v.matto : undefined);

  const concesso = matta(dopo, lui);
  if (concesso !== undefined && matta(prima, lui) === undefined && concesso <= TACTIC_GAIN.mateMoves && pvQ.length > 0) {
    fatti.push({ tipo: 'matto-concesso', inN: concesso, linea: lineaMatto(Q, pvQ, concesso, 'prima') });
  }
  const avevo = matta(prima, chi);
  if (avevo !== undefined && matta(dopo, chi) === undefined && avevo <= TACTIC_GAIN.mateMoves && migliore) {
    fatti.push({ tipo: 'occasione', cosa: 'matto', inN: avevo, linea: lineaMatto(P, pvP, avevo, 'prima') });
  }

  // Con un matto di mezzo il materiale lungo la linea non è il motivo.
  // Né quando c'era già un matto proprio: perdere il matto non si spiega con un pedone.
  if (concesso === undefined && avevo === undefined && matta(dopo, lui) === undefined) {
    const inizio = saldo(P, chi);
    // La stabilità si guarda fino in fondo alla linea del motore; la frase ne mostra al massimo `ORIZZONTE` semimosse.
    const migliori = migliore ? puntiFermi(P, pvP, chi, inizio) : [];
    const mie = puntiFermi(Q, pvQ, chi, inizio);

    const conMigliore = migliori.at(-1);
    // Quanto in più si perde rispetto alla prima scelta: se la perdita c'era comunque, non è colpa di questa mossa.
    const inPerdita = (y: { delta: number }): number => Math.min(-y.delta, conMigliore!.delta - y.delta);
    // Se un pezzo intero manca già presto ma poi torna qualche pedone, il conto si ferma più in là: si cita fino a lì.
    const presto = !!conMigliore && mie.some((y) => y.n <= ORIZZONTE && inPerdita(y) >= UN_PEZZO);
    const persa = conMigliore
      ? stabili(mie, -1).find((y) => (y.n <= ORIZZONTE || (presto && y.n <= ORIZZONTE_LUNGO && inPerdita(y) >= UN_PEZZO)) && spiega(inPerdita(y), y.n, caloCp, ORIZZONTE_POCO))
      : undefined;
    if (persa) {
      const linea = pvQ.slice(0, persa.n);
      const fine_ = gioca(Q, linea).at(-1)!;
      const perso: Di<'perdita-materiale'> = { tipo: 'perdita-materiale', linea, ...scambio(P, fine_, chi) };
      const preso = caricaPosizione(P).get(x.uci.slice(2, 4) as never)?.type
        ?? (uciToSan(P, x.uci).includes('x') ? 'p' : undefined); // presa al varco
      const promosso = x.uci[4];
      if (preso || promosso) {
        perso.giocata = { ...(preso ? { preso: preso as Pezzo } : {}), ...(promosso ? { promosso: promosso as Pezzo } : {}), poi: scambio(Q, fine_, chi) };
      }
      fatti.push(perso);
      const primaRisposta = pvQ[0]!;
      const casa = primaRisposta.slice(2, 4);
      const vittima = caricaPosizione(Q).get(casa as never);
      const preda = vittima && vittima.color === chi && vittima.type !== 'k' ? (vittima.type as Pezzo) : undefined;
      const d = preda && perso.persi[preda] ? difesaDi(Q, casa) : undefined;
      if (preda && d) {
        const senza = d.senzaRicattura.some((y) => y.da === primaRisposta.slice(0, 2));
        fatti.push({
          tipo: 'pezzo-preso', casa, pezzo: preda, con: caricaPosizione(Q).get(primaRisposta.slice(0, 2) as never)!.type as Pezzo,
          difesa: !senza ? 'difeso' : d.difensori.length === 0 ? 'nessuna' : 'non-ripreso',
        });
        const gia = senza && d.difensori.length === 0 && x.uci.slice(0, 2) !== casa && x.uci.slice(2, 4) !== casa ? difesaDi(P, casa) : undefined;
        const prima_ = gia ? caricaPosizione(P).get(casa as never) : undefined;
        if (gia && prima_?.type === preda && gia.difensori.length === 0 && gia.senzaRicattura.length > 0) {
          fatti.push({ tipo: 'gia-attaccato', casa, pezzo: preda });
        }
      }
    }

    const conMia = mie.at(-1) ?? (x.dopo ? undefined : { n: 0, delta: saldo(Q, chi) - inizio });
    const inGuadagno = (y: { delta: number }): number => Math.min(y.delta, y.delta - conMia!.delta);
    const vinta = conMia ? stabili(migliori, 1).find((y) => y.n <= ORIZZONTE + 1 && spiega(inGuadagno(y), y.n, caloCp, ORIZZONTE_POCO + 1)) : undefined;
    if (vinta) {
      const r = ripresa(x);
      const linea = pvP.slice(0, vinta.n);
      fatti.push(r
        ? { tipo: 'occasione', cosa: 'ripresa', ...r, linea }
        : { tipo: 'occasione', cosa: 'materiale', linea, ...scambio(P, gioca(P, linea).at(-1)!, chi) });
    }
  }

  if (motivoConcreto(fatti).length === 0) return { fatti: [], motivo: SENZA_FATTI };
  // Punti di materiale che separano la prima scelta da ciò che succede: quelli persi più quelli non guadagnati.
  const materiali = fatti.filter((f): f is Di<'perdita-materiale'> | Di<'occasione'> => f.tipo === 'perdita-materiale' || f.tipo === 'occasione');
  if (concesso === undefined && avevo === undefined && materiali.length > 0) {
    const punti = materiali.reduce((a, f) => a + Math.abs(
      saldo(gioca(f.tipo === 'occasione' ? P : Q, f.linea).at(-1)!, chi) - saldo(P, chi)), 0);
    if (punti * 100 < caloCp / 2) fatti.push({ tipo: 'altro-problema' });
  }
  if (migliore) fatti.push({ tipo: 'migliore', uci: migliore });
  if (cpDi(dopo, chi) <= -WORD_SCALE_CP.clear && cpDi(prima, chi) > -WORD_SCALE_CP.clear) fatti.push({ tipo: 'vantaggio-decisivo' });
  return { fatti };
}

// ---- testi ---------------------------------------------------------------------------------------

const NOMI: Record<Pezzo, { uno: string; molti: string; art: string; il: string }> = {
  q: { uno: 'la donna', molti: 'donne', art: 'la', il: 'la donna' },
  r: { uno: 'una torre', molti: 'torri', art: 'la', il: 'la torre' },
  b: { uno: 'un alfiere', molti: 'alfieri', art: "l'", il: "l'alfiere" },
  n: { uno: 'un cavallo', molti: 'cavalli', art: 'il', il: 'il cavallo' },
  p: { uno: 'un pedone', molti: 'pedoni', art: 'il', il: 'il pedone' },
};
const NUMERO = ['', 'una', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto'];
const tuo = (t: Pezzo): string => (t === 'q' ? 'la tua donna' : t === 'r' ? 'la tua torre' : `il tuo ${t === 'b' ? 'alfiere' : t === 'n' ? 'cavallo' : 'pedone'}`);
const maiuscola = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/** «un cavallo», «due pedoni e una torre»; `undefined` se il saldo ha troppi pezzi per dirlo in breve. */
function elenco(m: Partial<Record<Pezzo, number>>): string | undefined {
  const tipi = PEZZI.filter((t) => m[t]);
  if (tipi.length === 0 || tipi.length > 2) return undefined;
  return tipi.map((t) => (m[t] === 1 ? NOMI[t].uno : `${NUMERO[m[t]!]} ${NOMI[t].molti}`)).join(' e ');
}

const linea = (base: 'P' | 'Q', mosse: readonly string[]): string => `[[l:${base}:${mosse.join(' ')}]]`;
const inMosse = (n: number): string => (n === 1 ? 'in una mossa' : `in ${NUMERO[n]} mosse`);

/** Una frase con i fatti che la provano: `{}` diventa i riferimenti, prima del punto. */
interface Frase { testo: string; fatti: FattoPartita[] }

type Di<T extends FattoPartita['tipo']> = Extract<FattoPartita, { tipo: T }>;
const uno = <T extends FattoPartita['tipo']>(fatti: readonly FattoPartita[], t: T): Di<T> | undefined => fatti.find((f): f is Di<T> => f.tipo === t);

/** Il saldo detto in parole, per chi ha perso. */
function contoPerso(s: Scambio): string {
  const persi = elenco(s.persi), presi = elenco(s.presi);
  if (persi && Object.keys(s.presi).length === 0) return `perdi ${persi}`;
  if (persi && presi) return `perdi ${persi} e in cambio prendi ${presi}`;
  return `perdi materiale, l'equivalente di ${NUMERO[s.punti] ?? s.punti} ${s.punti === 1 ? 'pedone' : 'pedoni'}`;
}
function contoVinto(s: Scambio): string {
  // In `occasione` i pezzi «presi» sono il guadagno e i «persi» il prezzo.
  const presi = elenco(s.presi), persi = elenco(s.persi);
  if (presi && Object.keys(s.persi).length === 0) return presi;
  if (presi && persi) return `${presi} in cambio di ${persi}`;
  return `materiale, l'equivalente di ${NUMERO[s.punti] ?? s.punti} ${s.punti === 1 ? 'pedone' : 'pedoni'}`;
}

/** Semimosse al massimo citate in una frase di base; la linea più lunga sta intera nell'approfondita. */
const MAX_SEMIMOSSE_BASE = 6;

/** `intere`: le linee troppo lunghe per la base, riportate per esteso nell'approfondita. */
interface Frasi { motivi: Frase[]; intere: Frase[]; contorno: Frase[] }

/** La linea da citare in una frase: intera se è corta, altrimenti solo la prima mossa con il rimando alla scacchiera. */
function citata(base: 'P' | 'Q', f: FattoPartita & { linea: string[] }, intere: Frase[]): { corta: boolean; testo: string } {
  if (f.linea.length <= MAX_SEMIMOSSE_BASE) return { corta: true, testo: linea(base, f.linea) };
  intere.push({ testo: `La linea intera è ${linea(base, f.linea)}{}.`, fatti: [f] });
  return { corta: false, testo: `la linea che comincia con ${linea(base, f.linea.slice(0, 1))} (è intera sulla scacchiera)` };
}

/** Le mosse in notazione lungo una linea. */
function notazione(fen: string, mosse: readonly string[]): string[] {
  const fens = gioca(fen, mosse);
  return mosse.map((m, i) => uciToSan(fens[i]!, m));
}

/**
 * La mossa giocata, quando fa parte del conto. `doppia`: la stessa mossa scritta compare anche nella linea per l'altro lato
 * (le semimosse pari di una linea da Q), e allora va detto di chi è.
 */
function mossaGiocata(x: IngressoPartita, f: Di<'perdita-materiale'>): { doppia: boolean; subito: boolean } {
  const P = fenDi(x.p);
  const mia = uciToSan(P, x.uci);
  const sue = notazione(applicaUci(P, x.uci), f.linea);
  return { doppia: sue.some((m, i) => i % 2 === 0 && m === mia), subito: sue[0] === mia };
}

/** «prendi un pedone», «promuovi il pedone»: ciò che la mossa giocata ha ottenuto. */
function ottenuto(g: { preso?: Pezzo; promosso?: Pezzo }, prendi: string, promuovi: string): string {
  return [g.preso ? `${prendi} ${NOMI[g.preso].uno}` : '', g.promosso ? `${promuovi} il pedone` : ''].filter(Boolean).join(' e ');
}

function frasiTue(x: IngressoPartita, fatti: FattoPartita[]): Frasi {
  const motivi: Frase[] = [];
  const intere: Frase[] = [];
  const contorno: Frase[] = [];
  const concesso = uno(fatti, 'matto-concesso');
  if (concesso) {
    const primaMossa = linea('Q', concesso.linea.slice(0, 1));
    motivi.push({
      testo: concesso.inN === 1 ? `Così l'avversario ti dà matto subito con ${primaMossa}{}.` : `Così l'avversario ti può dare matto ${inMosse(concesso.inN)}, e comincia con ${primaMossa}{}.`,
      fatti: [concesso],
    });
    if (concesso.linea.length > 1) contorno.push({ testo: `Il matto va così: ${linea('Q', concesso.linea)}{}.`, fatti: [concesso] });
  }

  const perso = uno(fatti, 'perdita-materiale');
  if (perso) {
    const preso = uno(fatti, 'pezzo-preso');
    const gia = uno(fatti, 'gia-attaccato');
    let secco = false;
    const g = perso.giocata;
    const { doppia, subito } = g ? mossaGiocata(x, perso) : { doppia: false, subito: false };
    if (preso) {
      const risposta = `${subito ? 'la sua ' : ''}${linea('Q', perso.linea.slice(0, 1))}`;
      const nome = `${NOMI[preso.pezzo].il} in ${preso.casa}`;
      const lo = preso.pezzo === 'q' || preso.pezzo === 'r' ? 'la' : 'lo';
      // Se si perde solo quel pezzo, il conto è già detto.
      secco = !g && (preso.difesa !== 'difeso' || perso.linea.length === 1) && Object.keys(perso.presi).length === 0
        && PEZZI.every((t) => (perso.persi[t] ?? 0) === (t === preso.pezzo ? 1 : 0));
      const f: FattoPartita[] = secco ? [preso, perso] : [preso];
      let testo: string;
      if (preso.difesa === 'nessuna' && gia) {
        testo = `${maiuscola(tuo(preso.pezzo))} in ${preso.casa} era già sotto attacco e senza difesa: con ${risposta} l'avversario ${lo} prende{}.`;
        f.push(gia);
      } else if (preso.difesa === 'nessuna') {
        testo = x.uci.slice(2, 4) === preso.casa
          ? `Hai messo ${nome} senza difesa: con ${risposta} l'avversario ${lo} prende{}.`
          : `Hai lasciato ${nome} senza difesa: con ${risposta} l'avversario ${lo} prende{}.`;
      } else if (preso.difesa === 'non-ripreso') {
        testo = `Con ${risposta} l'avversario prende ${tuo(preso.pezzo)} in ${preso.casa} e tu non puoi riprendere{}.`;
      } else {
        const con = preso.con === 'k' ? 'il re' : preso.con === 'q' ? 'la sua donna' : preso.con === 'r' ? 'la sua torre' : `il suo ${preso.con === 'b' ? 'alfiere' : preso.con === 'n' ? 'cavallo' : 'pedone'}`;
        testo = `Con ${risposta} l'avversario prende ${tuo(preso.pezzo)} in ${preso.casa} con ${con}{}.`;
      }
      motivi.push({ testo, fatti: f });
    }
    if (g) {
      // Il conto comprende la mossa giocata: si dice che cosa ha preso, e poi il conto della sola linea citata.
      const mia = `${doppia ? 'la tua ' : ''}${linea('P', [x.uci])}`;
      const inizio = `Con ${mia} ${ottenuto(g, 'prendi', 'promuovi')}, ma`;
      let testo: string;
      if (preso && perso.linea.length === 1) testo = `${inizio} così ${contoPerso(g.poi)}{}.`;
      else {
        const c = citata('Q', perso, intere);
        testo = c.corta ? `${inizio} dopo ${c.testo} ${contoPerso(g.poi)}{}.` : `${inizio} poi, con ${c.testo}, ${contoPerso(g.poi)}{}.`;
      }
      motivi.push({ testo, fatti: [perso] });
    } else if (!secco) {
      // Il dettaglio del primo pezzo preso non dice il saldo: il saldo è un motivo anch'esso.
      // Se la linea è la sola presa già detta, non la si ripete.
      let testo: string;
      if (preso && perso.linea.length === 1) testo = `In tutto ${contoPerso(perso)}{}.`;
      else {
        const c = citata('Q', perso, intere);
        testo = c.corta ? `Dopo ${c.testo} ${contoPerso(perso)}{}.` : `Con ${c.testo} ${contoPerso(perso)}{}.`;
      }
      motivi.push({ testo, fatti: [perso] });
    } else if (perso.linea.length > 1) contorno.push({ testo: `Alla fine di ${linea('Q', perso.linea)} ${contoPerso(perso)}{}.`, fatti: [perso] });
  }

  for (const o of fatti) {
    if (o.tipo !== 'occasione') continue;
    if (o.cosa === 'matto') {
      const primaMossa = linea('P', o.linea.slice(0, 1));
      motivi.unshift({ testo: o.inN === 1 ? `Qui potevi dare matto subito con ${primaMossa}{}.` : `Qui avevi il matto ${inMosse(o.inN)}, a partire da ${primaMossa}{}.`, fatti: [o] });
      if (o.linea.length > 1) contorno.push({ testo: `La via al matto era ${linea('P', o.linea)}{}.`, fatti: [o] });
    } else if (o.cosa === 'ripresa') {
      motivi.push({ testo: `Dovevi riprendere ${NOMI[o.pezzo].il} in ${o.casa} con ${linea('P', o.linea.slice(0, 1))}{}.`, fatti: [o] });
    } else {
      motivi.push({ testo: `Con ${citata('P', o, intere).testo} potevi guadagnare ${contoVinto(o)}{}.`, fatti: [o] });
    }
  }

  const migliore = uno(fatti, 'migliore');
  // Se una frase sull'occasione mostra già quella mossa, non si ripete.
  if (migliore && !fatti.some((f) => f.tipo === 'occasione')) contorno.unshift({ testo: `Per il motore era più forte giocare ${linea('P', [migliore.uci])}{}.`, fatti: [migliore] });
  const decisivo = uno(fatti, 'vantaggio-decisivo');
  if (decisivo) contorno.push({ testo: "Ora l'avversario ha un vantaggio decisivo{}.", fatti: [decisivo] });
  return { motivi, intere, contorno };
}

/** Errore dell'avversario: solo «potevi…», se il fatto c'è. */
function frasiSue(x: IngressoPartita, fatti: FattoPartita[]): Frasi {
  const via = 'Qui il tuo avversario ha sbagliato: potevi';
  const concesso = uno(fatti, 'matto-concesso');
  if (concesso) {
    return {
      motivi: [{ testo: `${via} dare matto ${concesso.inN === 1 ? 'subito' : inMosse(concesso.inN)} con ${linea('Q', concesso.linea.slice(0, 1))}{}.`, fatti: [concesso] }],
      intere: [],
      contorno: concesso.linea.length > 1 ? [{ testo: `Il matto va così: ${linea('Q', concesso.linea)}{}.`, fatti: [concesso] }] : [],
    };
  }
  const perso = uno(fatti, 'perdita-materiale');
  if (!perso) return { motivi: [], intere: [], contorno: [] };
  const intere: Frase[] = [];
  const g = perso.giocata;
  // Visto da chi legge, ciò che l'avversario perde è il guadagno: quello della sola linea citata.
  const conto = g?.poi ?? perso;
  const guadagno = contoVinto({ persi: conto.presi, presi: conto.persi, punti: conto.punti });
  const c = citata('Q', perso, intere);
  let testo = `${via} guadagnare ${guadagno} con ${c.testo}{}.`;
  if (g) {
    const { doppia } = mossaGiocata(x, perso);
    const sua = `${doppia ? 'la sua ' : ''}${linea('P', [x.uci])}`;
    const tua = `${doppia && c.corta ? 'la tua ' : ''}${c.testo}`;
    testo = `Qui il tuo avversario ha sbagliato: con ${sua} ${ottenuto(g, 'ha preso', 'ha promosso')}, ma con ${tua} potevi guadagnare ${guadagno}{}.`;
  }
  return { motivi: [{ testo, fatti: [perso] }], intere, contorno: [] };
}

const MAX_BASE = 2;
const MAX_DEEP = 5;

/** Ci sono i dati ma nessun fatto: la linea più forte e `SENZA_MOTIVO`. Senza dati: `SPIEGAZIONE_NON_DISPONIBILE`. */
function nonDisponibile(x: IngressoPartita, motivo: string, dati: boolean): SpiegazionePartita {
  let testo = `${SPIEGAZIONE_NON_DISPONIBILE}.`;
  const fatti: FattoPartita[] = [];
  const pv = x.prima?.pvs[0]?.moves;
  if (x.chi === 'tu' && pv?.[0] && pv[0] !== x.uci) {
    try {
      const mosse = pv.slice(0, ORIZZONTE_POCO);
      gioca(fenDi(x.p), mosse);
      testo = `La mossa più forte per il motore era ${linea('P', mosse)}. ${dati ? `${SENZA_MOTIVO}.` : testo}`;
    } catch { /* linea illegale: non si mostra */ }
  }
  // Con i dati ma senza un motivo certo la frase dice solo quale mossa preferiva il motore.
  const frase = dati && testo.includes('[[l:') ? frasePartita(x, [], pv![0]) : undefined;
  return { disponibile: false, base: testo, deep: '', fatti, motivo, ...(frase ? { frase } : {}) };
}

export function spiegaErrorePartita(x: IngressoPartita): SpiegazionePartita {
  try {
    const { fatti, motivo } = fattiPartita(x);
    if (motivoConcreto(fatti).length === 0) return nonDisponibile(x, motivo ?? SENZA_FATTI, motivo === SENZA_FATTI);
    const { motivi, intere, contorno } = x.chi === 'tu' ? frasiTue(x, fatti) : frasiSue(x, fatti);
    if (motivi.length === 0) return nonDisponibile(x, 'nessun fatto utile per chi legge', true);
    const base = motivi.slice(0, MAX_BASE);
    const migliore = base.length < MAX_BASE && contorno[0]?.fatti[0]?.tipo === 'migliore' ? contorno[0] : undefined;
    const altro_ = x.chi === 'tu' ? uno(fatti, 'altro-problema') : undefined;
    if (altro_) base.push({ testo: 'Non è l\'unico problema della mossa{}.', fatti: [altro_] });
    if (migliore) base.push(migliore);
    // L'approfondita aggiunge soltanto: non ripete le frasi della base (può essere vuota).
    const deep = [...motivi, ...intere, ...contorno].filter((f) => !base.includes(f)).slice(0, MAX_DEEP);
    const citati: FattoPartita[] = [];
    const rif = (f: FattoPartita): string => {
      if (!citati.includes(f)) citati.push(f);
      return `[[f:${citati.indexOf(f) + 1}]]`;
    };
    const scrivi = (fs: Frase[]): string => fs.map((f) => f.testo.replace('{}', f.fatti.map(rif).join(''))).join(' ');
    // La base si scrive per prima: i suoi riferimenti hanno i primi numeri.
    const out = { disponibile: true as const, base: scrivi(base), deep: scrivi(deep), fatti: citati };
    const v = verificaPartita(out, x);
    const frase = frasePartita(x, fatti, x.prima.pvs[0]?.moves[0]);
    return v.ok ? { ...out, ...(frase ? { frase } : {}) } : nonDisponibile(x, `verifica non superata: ${v.issues.map((i) => `${i.path}: ${i.reason}`).slice(0, 3).join(' | ')}`, true);
  } catch (err) {
    return nonDisponibile(x, `errore nel modello: ${(err as Error).message}`, false);
  }
}
