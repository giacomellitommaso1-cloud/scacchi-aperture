// Sessione di allenamento (V1-032, V2-001): «impara», «ripassa», il piano intero o «gioca l'apertura». Stato puro con
// `iscrivi`, senza DOM. Il metodo è in docs/SPEC_MEMORIA.md: ripassi, poi per ogni tappa presentazione e prova, richiamo,
// intermezzo di ripassi e richiamo finale (dove nasce il voto).
// Ogni risposta che vale un voto è salvata subito (scheda e ripasso nella stessa transazione), PRIMA di qualsiasi analisi:
// dopo una ricarica basta rifare `preparaPiano` e creare una nuova sessione.
import { applicaUci, arroccoUciStandard } from '../core/chess';
import { ANALISI_NON_DISPONIBILE } from '../core/explain';
import type { Lexicon } from '../core/explain';
import type { Color, Explanation } from '../core/model/types';
import { METODO, SRS } from '../core/params';
import { candidatesWithinTolerance, clampToleranceCp, INITIAL_FEN, pesiRisposte, usableEval } from '../core/repertoire';
import { createFsrsScheduler, extendPlan, GRADE_RATING, gradeFor, lineaImparata, lineeDi, passaggiDaGiocare } from '../core/srs';
import type { Grade, Linea, Plan, PosizioneLinea, Scheduler } from '../core/srs';
import { endOfLocalDay, localDay } from '../core/srs/day';
import { DatiError } from '../data';
import type { Dati } from '../data';
import type { Motore } from '../engine';
import type { Storage } from '../storage';
import { linguaAttiva, testo as frase } from '../testi';
import { calcolaConfutazione } from './confutazione';
import type { Confutazione } from './confutazione';
import { creaFuoriRepertorio, scegliUscita } from './fuori';
import type { FuoriRepertorio } from './fuori';
import { casuale, entro, fasciaDelNodo, fenDopo, idScheda, indicizza, percorso, scegliPesato, scendi } from './indice';
import type { Bersaglio } from './indice';
import { lessicoGiudizi } from './lessico';
import { stessoGiorno } from './piano';
import { postoLibero, registraSaputa } from './saputa';
import type { Modo, OggiPreparato, TappaPiano } from './piano';
import type { AlberoLinee } from '../core/srs/linee';

/** Quanti errori elenca il riepilogo (DESIGN 3.7). */
const ERRORI_RIEPILOGO = 3;
/** Quanto una risposta aspetta i dati della posizione prima di essere salvata senza giudizio. */
const ATTESA_DATI_MS = 1500;
/** Giorno locale dell'ultima deviazione fuori repertorio: vale anche dopo una ricarica. */
export const CHIAVE_DEVIAZIONE = 'scacchi-aperture:deviazione';

/**
 * Che cosa si sta chiedendo. `presentazione`: posizione nuova mostrata; `prova`: la si gioca subito, senza voto;
 * `richiamo`: senza aiuti, senza voto; `passaggio`: mossa già nota (giusta = si va avanti subito, sbagliata = dimenticanza);
 * `ripasso`: posizione in scadenza o da rifare, vale un voto; `saputa`: «La so già», senza aiuti (giusta = scheda, sbagliata = si impara);
 * `finale`: richiamo finale, qui nasce il voto della nuova.
 */
export type Momento = 'presentazione' | 'prova' | 'richiamo' | 'passaggio' | 'ripasso' | 'saputa' | 'finale';
/** La parte della sessione (intestazione): «Impara», «Ripeti senza aiuto», «Ripassi», «Prova finale», «Gioca l'apertura». */
export type Sezione = 'impara' | 'ripeti' | 'ripassi' | 'finale' | 'partita';

export interface Progresso { fatte: number; totale: number }

export interface Passo {
  cardId: string;
  color: Color;
  key: string;
  /** Posizione in cui l'utente deve muovere. */
  fen: string;
  alberoId: string;
  /** Nome inglese dell'apertura dell'albero, se c'è. */
  chiaveApertura?: string;
  /** Posizione da cui l'app gioca `mosse` per arrivare a `fen` (mosse dell'avversario e mie di passaggio). */
  fenPartenza: string;
  mosse: string[];
  /**
   * Vero: `fenPartenza` è già sulla scacchiera (si continua la stessa linea). Falso: la scacchiera si ripristina (nuova linea,
   * o dopo una risposta non giusta o una presentazione, che l'hanno cambiata).
   */
  continua: boolean;
  nuova: boolean;
  riproposta: boolean;
  momento: Momento;
  sezione: Sezione;
  /** Linea in corso (`lineeDi`), se c'è. */
  lineaId?: string;
  /** Numero del giro (da 1) nel richiamo. */
  giro?: number;
  /** Presentazione arrivata dopo un errore in «La so già». */
  daErrore?: true;
}

export type SpiegazioneMossa =
  | { tipo: 'ok'; spiegazione: Explanation }
  | { tipo: 'non-disponibile'; testo: string };

export interface ErroreSessione { cardId: string; giocata: string; giusta: string; volte: number }
export interface Riepilogo {
  posizioni: number;
  totale: number;
  giusteAlPrimoColpo: number;
  daRivedere: number;
  saltate: number;
  errori: ErroreSessione[];
  /** Linee diventate imparate in questa sessione (`lineeDi`). */
  lineeImparate: string[];
}

export type StatoSessione =
  | {
    fase: 'domanda'; passo: Passo; progresso: Progresso;
    /** Primo aiuto: la casa di partenza; secondo: anche quella d'arrivo. */
    suggerimento?: { da: string; a?: string };
    /** La risposta non è stata salvata: si può ripetere la mossa. */
    avviso?: string;
  }
  /** All'inizio di una tappa, con `laSoGia`: «Impara» (`avanti`) o «La so già» (`laSoGia`). Nulla si mostra né si salva. */
  | { fase: 'offerta'; passo: Passo; progresso: Progresso }
  /**
   * Posizione nuova mostrata prima di provarla (mai nel solo ripasso): non si risponde, `avanti()` la chiede. Nulla si salva.
   */
  | { fase: 'presentazione'; passo: Passo; progresso: Progresso; mossaGiusta: string; spiegazione: SpiegazioneMossa | { tipo: 'in-arrivo' } }
  /** `voto` solo se la risposta è stata salvata (mai in prova e richiamo). Un passaggio giusto non passa di qui. */
  | { fase: 'giusta'; passo: Passo; progresso: Progresso; mossa: string; voto?: Grade; spiegazione: SpiegazioneMossa; lineaImparata?: string }
  /** Buona mossa ma non quella del repertorio (SPEC 3.10.4): nessuna confutazione. `testo` usa il markup `[[l:P:uci]]`. */
  | { fase: 'alternativa'; passo: Passo; progresso: Progresso; mossaGiocata: string; mossaGiusta: string; testo: string; spiegazioneGiusta: SpiegazioneMossa; buone: string[] }
  /**
   * Mossa diversa da quella del repertorio, ma i dati della posizione non si sono letti: non si sa se è un errore. Nessuna
   * confutazione e non conta tra gli errori; `testo` è il messaggio per l'utente.
   */
  | { fase: 'non-giudicata'; passo: Passo; progresso: Progresso; mossaGiocata: string; mossaGiusta: string; testo: string; spiegazioneGiusta: SpiegazioneMossa }
  /** `buone` (qui e in `alternativa`) = le altre mosse entro la tolleranza, per non chiamare errore un tentativo buono di «Riprova». */
  | { fase: 'errore'; passo: Passo; progresso: Progresso; mossaGiocata: string; mossaGiusta: string; confutazione: Confutazione; spiegazioneGiusta: SpiegazioneMossa; buone: string[] }
  | {
    fase: 'fine'; motivo: 'completata' | 'fermata' | 'vuota'; riepilogo: Riepilogo; puoAncora: boolean;
    /** L'ultima risposta non è stata salvata (salvataggio fallito dopo «Fermati qui»). */
    avviso?: string;
  };

export interface OpzioniSessione {
  storage: Storage;
  alberi: readonly AlberoLinee[];
  /** Da `preparaPiano`. */
  oggi: OggiPreparato;
  modo: Modo;
  dati: Pick<Dati, 'posizione' | 'confutazioni'>;
  /** `null` = motore non disponibile. */
  motore: Pick<Motore, 'analizza' | 'annulla'> | null;
  timeZone: string;
  now?: () => Date;
  /** Da quando contano i voti di un'altra scheda del browser (quando si è fatto il piano). Predefinito: adesso. */
  dal?: Date;
  /** Seme delle mosse dell'avversario (fisso nei test). */
  seme?: number;
  toleranceCp?: number;
  lessico?: Lexicon;
  scheduler?: Scheduler;
  /** Impostazione «Ripassi»: tutta la linea (predefinito) o solo la posizione. */
  ripassi?: 'linea' | 'posizione';
  /** Offre «La so già» all'inizio di ogni tappa. */
  laSoGia?: boolean;
  /** Predefinito: `ATTESA_DATI_MS`. */
  attesaDatiMs?: number;
  /** Dove si ricorda il giorno dell'ultima deviazione fuori repertorio. Predefinito: `localStorage`. */
  memoria?: Pick<globalThis.Storage, 'getItem' | 'setItem'>;
}

export interface SessioneAllenamento {
  stato(): StatoSessione;
  /** Avvisa a ogni cambio di stato; restituisce la funzione per smettere. */
  iscrivi(ascolta: (s: StatoSessione) => void): () => void;
  /** La mossa dell'utente (UCI). Una mossa illegale o fuori tempo è ignorata. `ms` = tempo di risposta misurato dalla schermata. */
  rispondi(uci: string, o?: { ms?: number }): Promise<void>;
  suggerimento(): void;
  /** Dalla fase `offerta`: la tappa si gioca senza spiegazioni; le mosse giuste prendono la scheda, al primo errore si impara. */
  laSoGia(): void;
  /** Lascia «La so già» e impara da questa posizione. */
  impara(): void;
  /** Salta la posizione: nessun voto, resta per un'altra volta. */
  salta(): void;
  /**
   * Solo dopo un ripasso giusto: l'avversario esce dal repertorio con una mossa giocata alla fascia ma non preparata, con la
   * probabilità che ha nei dati, al massimo una volta per sessione (`sempre`, per le prove: ogni volta che ce n'è una). `null` = si resta nel repertorio. Non salva nulla, quindi
   * non c'è penalità; `avanti()` chiude la deviazione e riprende la sessione (con la scacchiera da ripristinare).
   */
  uscita(o?: { sempre?: boolean }): FuoriRepertorio | null;
  /** Dopo una presentazione: chiede la posizione. Dopo una risposta: posizione successiva, anche con la confutazione in arrivo. */
  avanti(): void;
  fermati(): void;
  /** Dalla fine: «Ancora 5 minuti». */
  ancora(): void;
  /** Si risolve quando la confutazione in corso è pronta (o abbandonata). */
  attendiConfutazione(): Promise<void>;
  /** Uscita dalla schermata: ferma l'analisi e gli avvisi. */
  chiudi(): void;
}

/** Un percorso dalla mossa 1: imparare, richiamare, riprovare una tappa, o giocare una partita. */
interface Giro {
  tipo: 'giro';
  stadio: 'impara' | 'richiamo' | 'finale' | 'partita';
  albero: AlberoLinee;
  lineaId?: string;
  posizioni: PosizioneLinea[];
  lavoro?: Lavoro;
  i: number;
  giro: number;
  /** La posizione `i` è da rigiocare subito (prova), perché presentata o appena sbagliata. */
  prova: boolean;
  /** «La so già»: già proposta, in corso, ultimo errore e posto del primo ripasso della linea. */
  offerta?: boolean;
  saputa?: boolean;
  errore?: boolean;
  posto?: number;
}
/** Le nuove di una tappa: quelle da votare, quelle riuscite senza aiuto e quelle riuscite al primo giro. */
interface Lavoro { nuove: Set<string>; riuscite: Set<string>; alPrimoGiro: Set<string> }
/** Posizioni singole in coda: i ripassi, quelli dell'intermezzo, le nuove prove di fine sessione. */
interface Coda { tipo: 'coda'; origine: 'ripassi' | 'intermezzo' | 'fine'; avviata: boolean }
type Blocco = Giro | Coda | { tipo: 'partita' };

/** La prossima domanda, prima di diventare un `Passo`. */
interface Scelta { albero: AlberoLinee; nodo: number; cardId: string; momento: Momento; sezione: Sezione; lineaId?: string; giro?: number }

/** `letti: false` = i dati della posizione non si sono potuti leggere (errore o troppo lenti). */
interface DatiRisposta { letti: boolean; spiegazione: SpiegazioneMossa; candidati: (c: Color) => string[] }

const nonLetti = (testo: string): DatiRisposta => ({ letti: false, spiegazione: { tipo: 'non-disponibile', testo }, candidati: () => [] });

export function creaSessione(o: OpzioniSessione): SessioneAllenamento {
  const now = o.now ?? (() => new Date());
  const rnd = casuale(o.seme ?? now().getTime());
  const dal = (o.dal ?? now()).getTime();
  /** Le risposte salvate da questa sessione («scheda istante»): quelle non sue vengono da un'altra scheda del browser. */
  const mie = new Set<string>();
  const scheduler = o.scheduler ?? createFsrsScheduler();
  const lessico = o.lessico ?? lessicoGiudizi;
  const tolleranza = clampToleranceCp(o.toleranceCp);
  const indice = indicizza(o.alberi);

  const inLinea = (o.ripassi ?? 'linea') === 'linea';
  const linee = lineeDi(o.alberi, (id) => indice.get(id)?.uci);
  const lineaPerId = new Map(linee.map((l) => [l.id, l]));
  const studiate = new Set(o.oggi.studiate);
  const inErrore = new Set(o.oggi.inErrore);
  const sicure = new Set(o.oggi.sicure);
  /** Schede non ancora in ripasso: la loro linea non è imparata finché non si risponde (`posizioneImparata`). */
  const nonInRipasso = new Set(o.oggi.nonInRipasso);
  const nonImparata = (): Set<string> => new Set([...inErrore, ...nonInRipasso]);
  const giaImparate = new Set(linee.filter((l) => lineaImparata(l, studiate, nonImparata())).map((l) => l.id));
  const imparate: string[] = [];

  const conRipassi = o.modo === 'piano' || o.modo === 'ripassa';
  const conNuove = o.modo === 'piano' || o.modo === 'impara';
  const { piano: p0, daRiproporre } = o.oggi;
  let piano: Plan = {
    reviews: conRipassi ? p0.reviews : [], overflowReviews: conRipassi ? p0.overflowReviews : [],
    news: conNuove ? p0.news : [], overflowNews: conNuove ? p0.overflowNews : [],
  };

  /** Posizioni singole da chiedere ora, quelle tenute per gli intermezzi e quelle da riprovare alla fine. */
  let coda: string[] = [];
  let riserva: string[] = [];
  let aFine: string[] = [];
  let blocchi: Blocco[] = [];
  const tutte = new Set<string>();
  const chiuse = new Set<string>();
  const sbagliate = new Set<string>();
  /** Giocate bene in questa sessione: nei ripassi il tratto iniziale non si rifà. */
  const giocate = new Set<string>();
  /** Passaggi saltati o già risposti male: li gioca l'app. */
  const scorse = new Set<string>();

  /** Aggiunge al programma ripassi, tappe e la coda di fine sessione. */
  function programma(ripassi: readonly string[], nuove: readonly string[], riproposte: readonly string[]): void {
    const prendi = (ids: readonly string[]) => ids.filter((id) => {
      if (!indice.has(id) || tutte.has(id)) return false;
      tutte.add(id);
      return true;
    });
    const miei = prendi(ripassi);
    const ancora = prendi(riproposte);
    const fresche = new Set(prendi(nuove));
    const tappe: TappaPiano[] = [...o.oggi.tappe, ...o.oggi.tappeFuori];
    const giri: { linea: Linea<AlberoLinee>; ids: Set<string> }[] = [];
    const messe = new Set<string>();
    for (const t of tappe) {
      const linea = lineaPerId.get(t.lineaId);
      const ids = new Set(t.cardIds.filter((id) => fresche.has(id) && !messe.has(id)));
      if (!linea || ids.size === 0) continue;
      ids.forEach((id) => messe.add(id));
      giri.push({ linea, ids });
    }
    // Una nuova chiesta senza tappa (coda costruita a mano) prende la sua linea.
    for (const id of fresche) {
      if (messe.has(id)) continue;
      const linea = linee.find((l) => l.posizioni.some((p) => p.cardId === id))!;
      const ids = new Set(linea.posizioni.map((p) => p.cardId).filter((x) => fresche.has(x) && !messe.has(x)));
      ids.forEach((x) => messe.add(x));
      giri.push({ linea, ids });
    }

    const tenute = Math.min(miei.length, METODO.intermezzo * giri.length);
    coda.push(...miei.slice(0, miei.length - tenute), ...ancora);
    riserva.push(...miei.slice(miei.length - tenute));
    blocchi.push({ tipo: 'coda', origine: 'ripassi', avviata: false });
    for (const { linea, ids } of giri) {
      const posizioni = linea.posizioni.slice(0, Math.max(...linea.posizioni.map((p, i) => (ids.has(p.cardId) ? i : -1))) + 1);
      const lavoro: Lavoro = { nuove: ids, riuscite: new Set(), alPrimoGiro: new Set() };
      const giro = (stadio: Giro['stadio']): Giro => ({ tipo: 'giro', stadio, albero: linea.albero, lineaId: linea.id, posizioni, lavoro, i: 0, giro: 1, prova: false });
      blocchi.push(giro('impara'), giro('richiamo'), { tipo: 'coda', origine: 'intermezzo', avviata: false }, giro('finale'));
    }
    blocchi.push({ tipo: 'coda', origine: 'fine', avviata: false });
  }
  if (o.modo === 'gioca') {
    for (let i = 0; i < METODO.partite; i++) blocchi.push({ tipo: 'partita' });
    blocchi.push({ tipo: 'coda', origine: 'fine', avviata: false });
  } else {
    daRiproporre.ripassi.concat(daRiproporre.nuove).forEach((id) => sbagliate.add(id));
    programma(piano.reviews, piano.news, [...(conRipassi ? daRiproporre.ripassi : []), ...(conNuove ? daRiproporre.nuove : [])]);
  }
  let partiteFatte = 0;

  /** Schede sbagliate in questa sessione che aspettano altre posizioni prima di tornare: id -> quante. */
  const attesa = new Map<string, number>();
  const risposte = new Set<string>();
  const primoColpo = new Set<string>();
  const fallite = new Set<string>();
  const saltate = new Set<string>();
  const errori = new Map<string, ErroreSessione>();

  let ascoltatori: ((s: StatoSessione) => void)[] = [];
  let stato: StatoSessione;
  /** Cambia a ogni nuova posizione o fine: i risultati in ritardo si scartano. */
  let turno = 0;
  let occupata = false;
  let chiesta = 0;
  let aiuti = 0;
  let domande = 0;
  /** Il punto dell'albero da cui si può continuare la linea; `pulita` = la scacchiera mostra ancora quella posizione. */
  let linea: (Bersaglio & { fenDopoMia: string; pulita: boolean }) | null = null;
  let corrente: Scelta | null = null;
  /** La posizione in coda verso cui si sta camminando con i passaggi. */
  let mira: Bersaglio | null = null;
  let analisi: Promise<void> = Promise.resolve();
  let inAnalisi = false;
  let deviazione: FuoriRepertorio | null = null;
  /** Una sola deviazione per sessione e per giornata: a fine linea quasi ogni mossa esce dal repertorio e la stima dei minuti salterebbe. */
  let deviato = false;
  const oggiLocale = (): string => localDay(now().getTime(), o.timeZone);
  const giaDeviato = (): boolean => {
    try { return (o.memoria ?? globalThis.localStorage).getItem(CHIAVE_DEVIAZIONE) === oggiLocale(); } catch { return false; }
  };

  const emetti = (s: StatoSessione): void => {
    stato = s;
    for (const a of ascoltatori) a(s);
  };
  const progresso = (): Progresso => (o.modo === 'gioca'
    ? { fatte: partiteFatte, totale: METODO.partite }
    : { fatte: chiuse.size, totale: tutte.size });
  const fermaAnalisi = (): void => {
    deviazione?.chiudi();
    deviazione = null;
    if (inAnalisi) o.motore?.annulla();
    inAnalisi = false;
  };
  const puoAncora = (): boolean => blocchi.some((b) => b.tipo !== 'coda' || (b.origine === 'fine' && aFine.length > 0)) || coda.length > 0
    || riserva.length > 0 || piano.overflowReviews.length > 0 || piano.overflowNews.length > 0;
  function fine(motivo: 'completata' | 'fermata' | 'vuota'): void {
    turno++;
    fermaAnalisi();
    corrente = null;
    linea = null;
    emetti({
      fase: 'fine', motivo, puoAncora: puoAncora(),
      riepilogo: {
        // Ogni posizione in una sola voce: posizioni = giuste al primo colpo + da rivedere; le saltate senza risposta a parte.
        posizioni: risposte.size, totale: tutte.size, giusteAlPrimoColpo: primoColpo.size, daRivedere: risposte.size - primoColpo.size,
        saltate: [...saltate].filter((id) => !risposte.has(id)).length,
        errori: [...errori.values()].sort((a, b) => b.volte - a.volte || (a.cardId < b.cardId ? -1 : 1)).slice(0, ERRORI_RIEPILOGO),
        lineeImparate: [...imparate],
      },
    });
  }

  /** In scadenza e non ancora risposta: se si incontra lungo una linea, vale come il suo ripasso. */
  const dovuta = (id: string): boolean => !sbagliate.has(id) && (coda.includes(id) || riserva.includes(id));

  /** La linea a cui appartiene un punto (per l'intestazione). */
  const lineaDi = (albero: AlberoLinee, cardId: string): string | undefined =>
    linee.find((l) => l.albero === albero && l.posizioni.some((p) => p.cardId === cardId))?.id;

  const sotto = (albero: AlberoLinee, nodo: number, antenato: number): boolean => {
    for (let i = albero.nodes[nodo]!.parent; i !== undefined; i = albero.nodes[i]!.parent) if (i === antenato) return true;
    return false;
  };

  /** La prossima posizione in coda; con «tutta la linea», prima le mie mosse note sulla strada. */
  function daCoda(): Scelta | null {
    if (coda.length === 0) return null;
    const libere = coda.filter((id) => !attesa.has(id) || attesa.get(id)! <= 0);
    const disponibili = libere.length > 0 ? libere : coda;
    // Una scheda sbagliata, passate le altre posizioni, torna subito.
    const ritorno = libere.find((id) => attesa.has(id));
    if (!mira || !disponibili.includes(mira.cardId) || (ritorno && ritorno !== mira.cardId)) {
      const richieste = new Set(ritorno ? [ritorno] : disponibili);
      const testa = ritorno ?? disponibili[0]!;
      mira = (linea ? scendi(indice, richieste, linea.albero, rnd, linea.nodo) : null)
        ?? scendi(indice, richieste, indice.get(testa)!.occorrenze[0]!.albero, rnd);
      if (!mira) return null;
    }
    const b = mira;
    const comune = { albero: b.albero, sezione: 'ripassi' as const };
    if (inLinea) {
      const catena: number[] = [];
      for (let i = b.albero.nodes[b.nodo]!.parent; i !== undefined; i = b.albero.nodes[i]!.parent) catena.push(i);
      const da = linea && linea.albero === b.albero && sotto(b.albero, b.nodo, linea.nodo) ? linea.nodo : undefined;
      catena.reverse();
      const dopo = da === undefined ? 0 : catena.indexOf(da) + 1;
      // Il primo ripasso tenuto per l'intermezzo sulla strada è dovuto: ci si ferma lì, con il voto.
      let fermata: { nodo: number; cardId: string } = b;
      /** Le mie mosse note prima della dovuta, dalla mossa 1: su queste si decide quanto scorrere. */
      const tratto: { nodo: number; cardId: string; i: number }[] = [];
      for (const [i, nodo] of catena.entries()) {
        const n = b.albero.nodes[nodo]!;
        const id = idScheda(b.albero.color, n.key);
        if (!n.my || indice.get(id)?.uci !== n.my.uci) continue;
        if (i >= dopo && riserva.includes(id) && !sbagliate.has(id)) { fermata = { nodo, cardId: id }; break; }
        if (studiate.has(id) && !coda.includes(id)) tratto.push({ nodo, cardId: id, i });
      }
      const daGiocare = new Set(passaggiDaGiocare(tratto.map((x) => x.cardId), (id) => sicure.has(id)));
      const passo = tratto.find((x) => x.i >= dopo && daGiocare.has(x.cardId) && !giocate.has(x.cardId) && !scorse.has(x.cardId));
      const l = lineaDi(b.albero, b.cardId);
      const meta = passo ?? fermata;
      return { ...comune, nodo: meta.nodo, cardId: meta.cardId, momento: passo ? 'passaggio' : 'ripasso', ...(l ? { lineaId: l } : {}) };
    }
    const l = lineaDi(b.albero, b.cardId);
    return { ...comune, nodo: b.nodo, cardId: b.cardId, momento: 'ripasso', ...(l ? { lineaId: l } : {}) };
  }

  const SEZIONI = { impara: 'impara', richiamo: 'ripeti', finale: 'finale', partita: 'partita' } as const;

  /** La prossima domanda di un percorso; le posizioni che non si chiedono le gioca l'app. */
  function daGiro(g: Giro): Scelta | null {
    for (; g.i < g.posizioni.length; g.i++, g.prova = false) {
      const p = g.posizioni[g.i]!;
      const id = p.cardId;
      let momento: Momento | null = null;
      if (g.lavoro?.nuove.has(id)) {
        momento = g.prova ? 'prova' : g.stadio === 'impara' ? (g.saputa ? 'saputa' : 'presentazione') : g.stadio === 'richiamo' ? 'richiamo' : 'finale';
      } else if (g.stadio !== 'partita' && dovuta(id)) momento = 'ripasso';
      // In «impara» e nel richiamo il tratto già giocato bene lo scorre l'app; il richiamo finale e le partite sono interi.
      else if (studiate.has(id) && !scorse.has(id) && !((g.stadio === 'impara' || g.stadio === 'richiamo') && giocate.has(id))) momento = 'passaggio';
      if (!momento) continue;
      return {
        albero: g.albero, nodo: p.nodo, cardId: id, momento, sezione: SEZIONI[g.stadio],
        ...(g.lineaId ? { lineaId: g.lineaId } : {}), ...(g.stadio === 'richiamo' ? { giro: g.giro } : {}),
      };
    }
    return null;
  }

  /**
   * «Gioca l'apertura»: dalla prima mossa, l'avversario sceglie (secondo le frequenze) tra i rami con almeno una posizione
   * studiata; ci si ferma alla prima mia posizione mai studiata o alla foglia.
   */
  function partita(): Giro | null {
    const albero = o.alberi[0];
    if (!albero) return null;
    const figli = new Map<number, number[]>();
    const utili = new Set<number>();
    for (let i = albero.nodes.length - 1; i >= 0; i--) {
      const n = albero.nodes[i]!;
      // Alla mia prima posizione mai studiata la partita si ferma: ciò che ci sta sotto non rende utile il ramo.
      if (n.my ? studiate.has(idScheda(albero.color, n.key)) : (figli.get(i) ?? []).some((f) => utili.has(f))) utili.add(i);
      if (n.parent !== undefined) figli.set(n.parent, [i, ...(figli.get(n.parent) ?? [])]);
    }
    const posizioni: PosizioneLinea[] = [];
    let mossa = 0;
    for (let cur: number | undefined = 0; cur !== undefined;) {
      const n: AlberoLinee['nodes'][number] = albero.nodes[cur]!;
      const sottoCur: number[] = figli.get(cur) ?? [];
      if (n.my) {
        const id = idScheda(albero.color, n.key);
        if (!studiate.has(id)) break;
        mossa++;
        if (indice.get(id)?.uci === n.my.uci) posizioni.push({ cardId: id, nodo: cur, uci: n.my.uci, reach: n.reach, mossa });
        cur = sottoCur.find((i) => albero.nodes[i]!.via === n.my!.uci);
      } else {
        const rami = sottoCur.filter((i) => utili.has(i));
        const peso = pesiRisposte(n.opp);
        cur = rami.length ? scegliPesato(rami, (i) => peso(albero.nodes[i]!.via!) ?? 1, rnd) : undefined;
      }
    }
    if (posizioni.length === 0) return null;
    const ultima = posizioni[posizioni.length - 1]!.cardId;
    const l = lineaDi(albero, ultima);
    // Ogni partita si rigioca per intero: le saltate e le già sbagliate tornano a essere chieste.
    scorse.clear();
    return { tipo: 'giro', stadio: 'partita', albero, ...(l ? { lineaId: l } : {}), posizioni, i: 0, giro: 1, prova: false };
  }

  /** Il prossimo blocco parte dalla mossa 1. */
  function chiudiBlocco(): void {
    const b = blocchi.shift();
    if (b?.tipo === 'giro' && b.stadio === 'partita') partiteFatte++;
    linea = null;
    mira = null;
  }

  function scegli(): Scelta | null {
    for (;;) {
      const b = blocchi[0];
      if (!b) return null;
      if (b.tipo === 'partita') {
        const g = partita();
        if (g) blocchi[0] = g;
        else chiudiBlocco();
      } else if (b.tipo === 'coda') {
        if (!b.avviata) {
          b.avviata = true;
          linea = null;
          if (b.origine === 'intermezzo') coda.push(...riserva.splice(0, METODO.intermezzo));
          if (b.origine === 'fine') coda.push(...riserva.splice(0), ...aFine.splice(0).filter((id) => !coda.includes(id)));
        }
        const s = daCoda();
        if (s) return s;
        chiudiBlocco();
      } else {
        // Tappa saltata per intero: non c'è nulla da richiamare.
        if (b.lavoro && b.stadio !== 'impara' && b.i === 0 && b.lavoro.nuove.size === 0) {
          chiudiBlocco();
          continue;
        }
        const s = daGiro(b);
        if (s) return s;
        const n = b.lavoro;
        if (b.stadio === 'richiamo' && n && b.giro < METODO.maxGiri && [...n.nuove].some((id) => !n.riuscite.has(id))) {
          b.i = 0;
          b.giro++;
          b.prova = false;
          linea = null;
        } else chiudiBlocco();
      }
    }
  }

  /** `cambiato`: la scacchiera non mostra più la posizione da cui si continuava. */
  function prossima(): void {
    fermaAnalisi();
    const s = scegli();
    if (!s) return fine(domande === 0 ? 'vuota' : 'completata');
    turno++;
    domande++;
    const tutta = percorso(s.albero, s.nodo);
    const continua = linea !== null && linea.albero === s.albero && sotto(s.albero, s.nodo, linea.nodo);
    const gia = continua ? percorso(s.albero, linea!.nodo).length + 1 : 0;
    const fenPartenza = continua ? linea!.fenDopoMia : INITIAL_FEN;
    const mosse = tutta.slice(gia);
    const pulita = continua && linea!.pulita;
    const pos = indice.get(s.cardId)!;
    corrente = s;
    linea = null;
    aiuti = 0;
    chiesta = now().getTime();
    // Si chiedono in anticipo i file che serviranno dopo la risposta; gli errori si vedranno allora.
    o.dati.posizione(pos.key).catch(() => undefined);
    o.dati.confutazioni(pos.key).catch(() => undefined);
    const g = blocchi[0];
    const passo: Passo = {
      cardId: s.cardId, color: pos.color, key: pos.key, fen: fenDopo(mosse, fenPartenza), alberoId: s.albero.id,
      ...(s.albero.key !== undefined ? { chiaveApertura: s.albero.key } : {}),
      fenPartenza, mosse, continua: pulita,
      nuova: (g?.tipo === 'giro' && g.lavoro?.nuove.has(s.cardId)) === true,
      riproposta: s.momento === 'ripasso' && sbagliate.has(s.cardId),
      momento: s.momento, sezione: s.sezione,
      ...(s.lineaId ? { lineaId: s.lineaId } : {}), ...(s.giro !== undefined ? { giro: s.giro } : {}),
    };
    const daImparare = s.momento === 'presentazione' && g?.tipo === 'giro' ? g : null;
    if (daImparare?.errore) passo.daErrore = true;
    if (daImparare) daImparare.errore = false;
    if (daImparare && o.laSoGia && !daImparare.offerta) emetti({ fase: 'offerta', progresso: progresso(), passo });
    else if (s.momento === 'presentazione') presenta(passo, pos.uci);
    else emetti({ fase: 'domanda', progresso: progresso(), passo });
  }

  function presenta(passo: Passo, uci: string): void {
    const mio = turno;
    const base = { fase: 'presentazione' as const, progresso: progresso(), passo, mossaGiusta: uci };
    emetti({ ...base, spiegazione: { tipo: 'in-arrivo' } });
    const mostra = (spiegazione: SpiegazioneMossa): void => {
      if (mio === turno && stato.fase === 'presentazione') emetti({ ...base, spiegazione });
    };
    // Oltre il limite la spiegazione è dichiarata mancante; se i dati arrivano dopo, la sostituisce.
    const limite = setTimeout(() => mostra({ tipo: 'non-disponibile', testo: ANALISI_NON_DISPONIBILE }), o.attesaDatiMs ?? ATTESA_DATI_MS);
    void datiPosizione(passo.key, uci).then(({ spiegazione }) => {
      clearTimeout(limite);
      mostra(spiegazione);
    });
  }

  /** Spiegazione salvata della mia mossa e, per le alternative, la valutazione della posizione. */
  async function datiPosizione(key: string, uci: string): Promise<DatiRisposta> {
    try {
      const r = await o.dati.posizione(key);
      const x = r?.explanations?.[uci];
      return {
        letti: true,
        spiegazione: x ? { tipo: 'ok', spiegazione: x } : { tipo: 'non-disponibile', testo: ANALISI_NON_DISPONIBILE },
        candidati: (c) => (usableEval(r?.eval) ? candidatesWithinTolerance(r.eval, c, tolleranza).map((v) => v.uci) : []),
      };
    } catch (e) {
      return nonLetti(e instanceof DatiError ? e.testoUtente : ANALISI_NON_DISPONIBILE);
    }
  }

  async function rispondi(mossa: string, opz: { ms?: number } = {}): Promise<void> {
    if (stato.fase !== 'domanda' || occupata || !corrente) return;
    const passo = stato.passo;
    const bersaglio = corrente;
    const attesaUci = indice.get(passo.cardId)!.uci;
    let uci: string;
    try {
      uci = arroccoUciStandard(passo.fen, mossa);
      applicaUci(passo.fen, uci);
    } catch {
      return; // mossa illegale: non è una risposta
    }
    const mio = turno;
    occupata = true;
    try {
      const giusta = uci === arroccoUciStandard(passo.fen, attesaUci);
      // Una mossa giusta si salva senza aspettare i dati; per le altre servono a sapere se è una buona alternativa, ma
      // solo per poco: la risposta si salva comunque. Vale anche con «Fermati qui» nel frattempo.
      const caricamento = entro(datiPosizione(passo.key, attesaUci), o.attesaDatiMs ?? ATTESA_DATI_MS, nonLetti(ANALISI_NON_DISPONIBILE));
      const prima = giusta ? null : await caricamento;
      const incerta = prima !== null && !prima.letti;
      const buona = prima !== null && prima.candidati(passo.color).includes(uci);
      const conAiuto = aiuti > 0;
      const g = blocchi[0]?.tipo === 'giro' ? blocchi[0] : null;
      const momento = passo.momento;
      // Vale un voto: i ripassi, il richiamo finale e la dimenticanza di un passaggio (una volta per scheda).
      const dimenticata = momento === 'passaggio' && !giusta && !buona && !incerta && !fallite.has(passo.cardId);
      const daSalvare = momento === 'ripasso' || momento === 'finale' || dimenticata;
      let voto: Grade | undefined;
      let primo = true;
      if (daSalvare) {
        try {
          const t = now();
          const [scheda, storia] = await Promise.all([o.storage.cards.get(passo.cardId), o.storage.reviews.list({ cardId: passo.cardId })]);
          // Già votata oggi, dopo l'inizio, da un'altra scheda del browser: la risposta vale qui ma non dà un secondo voto.
          const altrove = storia.some((r) => Date.parse(r.ts) > dal && !mie.has(`${r.cardId} ${r.ts}`) && stessoGiorno(r.ts, t, o.timeZone));
          if (!altrove) {
            const ultimo = storia[storia.length - 1];
            primo = !(ultimo && ultimo.rating === 1 && stessoGiorno(ultimo.ts, t, o.timeZone));
            // Sbagliata in questa sessione (anche prima di mezzanotte) = non è più il primo tentativo. Per una nuova conta il
            // richiamo: `good` solo se era riuscita al primo giro.
            const alPrimo = momento === 'finale' ? g?.lavoro?.alPrimoGiro.has(passo.cardId) === true : primo && !sbagliate.has(passo.cardId);
            voto = gradeFor({ correct: giusta, firstTry: alPrimo, hintUsed: conAiuto });
            const base = scheda && !scheda.deleted && scheda.uci === attesaUci ? { ...scheda, suspended: false } : scheduler.newCard(passo.cardId, attesaUci, t);
            const esito = scheduler.review(base, voto, t);
            // Il primo ripasso è al più tardi il giorno dopo il primo voto (stabilità e resto restano di ts-fsrs).
            const domani = endOfLocalDay(t, o.timeZone);
            const primoGiorno = !storia[0] || stessoGiorno(storia[0].ts, t, o.timeZone);
            const card = primoGiorno && Date.parse(esito.card.due) > domani.getTime() ? { ...esito.card, due: domani.toISOString() } : esito.card;
            const ms = Math.max(0, Math.round(opz.ms ?? t.getTime() - chiesta));
            await o.storage.recordReview(card, {
              cardId: passo.cardId, ts: t.toISOString(), rating: GRADE_RATING[voto], answerUci: uci, correct: giusta, hintUsed: conAiuto,
              ms: Number.isFinite(ms) ? ms : 0,
              // Da non contare tra gli errori: `alternativa` (buona mossa fuori repertorio) e `nonGiudicata` (dati non letti).
              log: { ...esito.log, ...(buona ? { alternativa: 1 } : {}), ...(incerta ? { nonGiudicata: 1 } : {}), ...(dimenticata ? { passaggio: 1 } : {}) },
            // Una scheda che all'inizio aveva un'altra mossa riparte con questa; una cambiata nel frattempo non si tocca.
            }, { sostituisci: !studiate.has(passo.cardId) });
            mie.add(`${passo.cardId} ${t.toISOString()}`);
          }
        } catch (e) {
          return nonSalvata(e, mio);
        }
      } else await Promise.resolve();

      if (momento === 'saputa' && g) {
        // Al primo errore si impara da qui: nessun voto e nessuna scheda.
        if (!giusta) {
          if (mio !== turno) return;
          g.saputa = false;
          g.errore = true;
          linea = null;
          return prossima();
        }
        try {
          const t = now();
          g.posto ??= await postoLibero(o.storage, t, o.timeZone);
          await registraSaputa(o.storage, { cardId: passo.cardId, attesa: attesaUci, risposta: uci, t, posto: g.posto, timeZone: o.timeZone, ms: opz.ms });
          mie.add(`${passo.cardId} ${t.toISOString()}`);
        } catch (e) {
          return nonSalvata(e, mio);
        }
      }

      // Salvata (o senza voto): si aggiorna il programma.
      for (const [id, n] of attesa) attesa.set(id, n - 1);
      const id = passo.cardId;
      const imparata = daSalvare ? segna(id, giusta, momento, conAiuto, primo)
        : momento === 'saputa' ? segna(id, true, 'finale', false, true) : undefined;
      // In «Gioca l'apertura» le mosse giuste non si votano, ma contano nel risultato.
      if (o.modo === 'gioca' && momento === 'passaggio' && giusta) {
        tutte.add(id);
        risposte.add(id);
        if (!fallite.has(id)) primoColpo.add(id);
      }
      if (giusta) giocate.add(id);
      // Un passaggio non riuscito non si richiede lungo la strada: la scheda, se serve, è già in coda.
      else if (momento === 'passaggio') scorse.add(id);
      if (!giusta && daSalvare && !buona && !incerta) {
        const chiave = `${id} ${uci}`;
        const e = errori.get(chiave) ?? { cardId: id, giocata: uci, giusta: attesaUci, volte: 0 };
        errori.set(chiave, { ...e, volte: e.volte + 1 });
      }
      avanzaGiro(g, id, momento, giusta, conAiuto);
      // «Fermati qui» durante il salvataggio: il riepilogo si rifà con la risposta appena salvata.
      const attuale = stato as StatoSessione;
      if (attuale.fase === 'fine') return fine(attuale.motivo);
      if (mio !== turno) return;

      linea = { albero: bersaglio.albero, nodo: bersaglio.nodo, cardId: id, fenDopoMia: applicaUci(passo.fen, attesaUci), pulita: giusta };
      // Un passaggio giusto non chiede nulla: si va subito avanti.
      if (momento === 'passaggio' && giusta) return prossima();
      // «La so già»: avanti subito, tranne all'ultima mossa della tappa.
      if (momento === 'saputa' && g!.lavoro!.nuove.size > 0) return prossima();

      const info = prima ?? (await caricamento);
      if (mio !== turno) return;
      const comune = { passo, progresso: progresso() };
      const buone = info.candidati(passo.color).filter((u) => u !== attesaUci);
      if (giusta) {
        emetti({
          fase: 'giusta', ...comune, mossa: uci, spiegazione: info.spiegazione,
          ...(voto ? { voto } : {}), ...(imparata ? { lineaImparata: imparata } : {}),
        });
      } else if (buona) {
        emetti({
          fase: 'alternativa', ...comune, mossaGiocata: uci, mossaGiusta: attesaUci, spiegazioneGiusta: info.spiegazione, buone,
          testo: `Buona mossa, ma nel tuo repertorio giochi [[l:P:${attesaUci}]]`,
        });
      } else if (info.spiegazione.tipo === 'non-disponibile' && incerta) {
        emetti({
          fase: 'non-giudicata', ...comune, mossaGiocata: uci, mossaGiusta: attesaUci, spiegazioneGiusta: info.spiegazione,
          testo: info.spiegazione.testo,
        });
      } else {
        const errore = { fase: 'errore' as const, ...comune, mossaGiocata: uci, mossaGiusta: attesaUci, spiegazioneGiusta: info.spiegazione, buone };
        emetti({ ...errore, confutazione: { stato: 'in-arrivo' } });
        if (mio !== turno) return;
        inAnalisi = true;
        analisi = calcolaConfutazione({
          fen: passo.fen, uci, giusta: attesaUci, level: fasciaDelNodo(bersaglio.albero, bersaglio.nodo), dati: o.dati, motore: o.motore, lessico, superata: () => mio !== turno,
        }).then((c) => {
          if (mio !== turno) return;
          inAnalisi = false;
          emetti({ ...errore, confutazione: c });
        });
      }
    } finally {
      occupata = false;
    }
  }

  /** Il salvataggio non è riuscito: la domanda resta. */
  function nonSalvata(e: unknown, mio: number): void {
    // I messaggi dell'archivio sono in italiano: in inglese vale la frase generica.
    const testo = linguaAttiva.value !== 'en' && e instanceof Error && e.name === 'StorageError' ? e.message : frase('all.nonSalvata');
    const adesso = stato;
    if (adesso.fase === 'fine') emetti({ ...adesso, avviso: testo });
    else if (mio === turno && adesso.fase === 'domanda') emetti({ ...adesso, avviso: testo });
  }

  /** Dopo una risposta salvata: coda, conteggi e linee. Restituisce la linea appena imparata. */
  function segna(id: string, giusta: boolean, momento: Momento, conAiuto: boolean, primo: boolean): string | undefined {
    tutte.add(id);
    risposte.add(id);
    studiate.add(id);
    coda = coda.filter((x) => x !== id);
    riserva = riserva.filter((x) => x !== id);
    mira = null;
    if (!giusta) {
      sbagliate.add(id);
      fallite.add(id);
      inErrore.add(id);
      chiuse.delete(id);
      // Una nuova sbagliata si riprova a fine sessione; il resto torna dopo alcune posizioni.
      if (momento === 'finale') aFine.push(id);
      else {
        attesa.set(id, SRS.againRequeueAfter);
        coda.push(id);
      }
      return undefined;
    }
    inErrore.delete(id);
    nonInRipasso.delete(id);
    attesa.delete(id);
    chiuse.add(id);
    if (primo && !conAiuto && !fallite.has(id)) primoColpo.add(id);
    const nuove = linee.filter((l) => !giaImparate.has(l.id) && l.posizioni.some((p) => p.cardId === id) && lineaImparata(l, studiate, nonImparata()));
    for (const l of nuove) {
      giaImparate.add(l.id);
      imparate.push(l.id);
    }
    return nuove[0]?.id;
  }

  /** Dopo una risposta in un percorso: avanti di una posizione, o la stessa da rigiocare. */
  function avanzaGiro(g: Giro | null, id: string, momento: Momento, giusta: boolean, conAiuto: boolean): void {
    if (!g) return;
    const prosegui = (): void => { g.i++; g.prova = false; };
    switch (momento) {
      case 'presentazione': return;
      case 'prova':
        if (giusta) prosegui(); // altrimenti si rigioca
        else g.prova = true;
        return;
      case 'richiamo':
        if (!giusta) { g.prova = true; return; }
        if (!conAiuto) {
          g.lavoro!.riuscite.add(id);
          if (g.giro === 1) g.lavoro!.alPrimoGiro.add(id);
        }
        return prosegui();
      case 'saputa':
      case 'finale':
        g.lavoro!.nuove.delete(id);
        return prosegui();
      default:
        if (!giusta) scorse.add(id);
        return prosegui(); // ripasso e passaggio: una risposta basta
    }
  }

  prossima();

  return {
    stato: () => stato,
    iscrivi(a) {
      ascoltatori.push(a);
      return () => { ascoltatori = ascoltatori.filter((x) => x !== a); };
    },
    rispondi,
    suggerimento() {
      if (stato.fase !== 'domanda' || stato.passo.momento === 'saputa' || occupata || aiuti >= 2) return;
      const uci = indice.get(stato.passo.cardId)!.uci;
      aiuti++;
      emetti({ ...stato, suggerimento: { da: uci.slice(0, 2), ...(aiuti > 1 ? { a: uci.slice(2, 4) } : {}) } });
    },
    salta() {
      if ((stato.fase !== 'domanda' && stato.fase !== 'presentazione') || stato.passo.momento === 'saputa' || occupata) return;
      const { cardId: id, momento } = stato.passo;
      const g = blocchi[0]?.tipo === 'giro' ? blocchi[0] : null;
      for (const [k, n] of attesa) attesa.set(k, n - 1);
      if (momento === 'passaggio') scorse.add(id);
      else {
        // La prova dopo un errore nel richiamo si salta senza rinunciare alla posizione.
        if (!(momento === 'prova' && g?.stadio === 'richiamo')) {
          g?.lavoro?.nuove.delete(id);
          attesa.delete(id);
          coda = coda.filter((x) => x !== id);
          riserva = riserva.filter((x) => x !== id);
          mira = null;
          saltate.add(id);
          // Saltata: in questa sessione non torna nemmeno come passaggio (che potrebbe valere un `Again`).
          scorse.add(id);
          if (tutte.has(id)) chiuse.add(id);
        }
      }
      if (g) { g.i++; g.prova = false; }
      prossima();
    },
    uscita(opz = {}) {
      if (stato.fase !== 'giusta' || stato.passo.momento !== 'ripasso' || !linea || deviazione || ((deviato || giaDeviato()) && !opz.sempre)) return null;
      const scelta = scegliUscita(linea.albero, linea.fenDopoMia, rnd, opz.sempre);
      if (!scelta) return null;
      linea.pulita = false;
      deviato = true;
      try { (o.memoria ?? globalThis.localStorage).setItem(CHIAVE_DEVIAZIONE, oggiLocale()); } catch { /* vale solo per questa sessione */ }
      deviazione = creaFuoriRepertorio({
        mosse: [...percorso(linea.albero, linea.nodo), indice.get(stato.passo.cardId)!.uci, scelta], colore: stato.passo.color,
        level: fasciaDelNodo(linea.albero, linea.nodo), dati: o.dati, motore: o.motore, rnd,
        ...(o.attesaDatiMs !== undefined ? { attesaDatiMs: o.attesaDatiMs } : {}),
      });
      return deviazione;
    },
    laSoGia() {
      const g = blocchi[0];
      if (stato.fase !== 'offerta' || g?.tipo !== 'giro') return;
      g.offerta = true;
      g.saputa = true;
      if (corrente) corrente = { ...corrente, momento: 'saputa' };
      chiesta = now().getTime();
      emetti({ fase: 'domanda', progresso: stato.progresso, passo: { ...stato.passo, continua: false, momento: 'saputa' } });
    },
    impara() {
      const g = blocchi[0];
      if (stato.fase !== 'domanda' || stato.passo.momento !== 'saputa' || g?.tipo !== 'giro' || occupata) return;
      g.saputa = false;
      linea = null;
      prossima();
    },
    avanti() {
      if (stato.fase === 'offerta') {
        const g = blocchi[0];
        if (g?.tipo === 'giro') g.offerta = true;
        presenta({ ...stato.passo, continua: false }, indice.get(stato.passo.cardId)!.uci);
      } else if (stato.fase === 'presentazione') {
        chiesta = now().getTime();
        const g = blocchi[0];
        if (g?.tipo === 'giro') g.prova = true;
        if (corrente) corrente = { ...corrente, momento: 'prova' };
        // La presentazione può aver mosso i pezzi: la scacchiera si ripristina.
        emetti({ fase: 'domanda', progresso: stato.progresso, passo: { ...stato.passo, continua: false, momento: 'prova' } });
      } else if (stato.fase !== 'domanda' && stato.fase !== 'fine') prossima();
    },
    fermati() {
      if (stato.fase !== 'fine') fine('fermata');
    },
    ancora() {
      if (stato.fase !== 'fine' || occupata || !puoAncora()) return;
      const piu = extendPlan(piano, o.oggi.tempi);
      const [ripassi, nuove] = [piu.reviews.slice(piano.reviews.length), piu.news.slice(piano.news.length)];
      piano = piu;
      if (ripassi.length || nuove.length) programma(ripassi, nuove, []);
      prossima();
    },
    attendiConfutazione: () => analisi,
    chiudi() {
      turno++;
      fermaAnalisi();
      ascoltatori = [];
    },
  };
}
