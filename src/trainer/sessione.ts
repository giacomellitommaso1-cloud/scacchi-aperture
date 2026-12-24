// Sessione di allenamento (V1-032): «impara», «ripassa» o il piano intero. Stato puro con `iscrivi`, senza DOM.
// Ogni risposta è salvata subito (scheda e ripasso nella stessa transazione), PRIMA di qualsiasi analisi:
// dopo una ricarica basta rifare `preparaPiano` e creare una nuova sessione.
import { applicaUci, arroccoUciStandard } from '../core/chess';
import { ANALISI_NON_DISPONIBILE } from '../core/explain';
import type { Lexicon } from '../core/explain';
import type { Color, Explanation, RepertoireTree } from '../core/model/types';
import { SRS } from '../core/params';
import { candidatesWithinTolerance, clampToleranceCp, INITIAL_FEN, usableEval } from '../core/repertoire';
import { createFsrsScheduler, extendPlan, GRADE_RATING, gradeFor } from '../core/srs';
import type { Grade, Plan, Scheduler } from '../core/srs';
import { localDay } from '../core/srs/day';
import { DatiError } from '../data';
import type { Dati } from '../data';
import type { Motore } from '../engine';
import type { Storage } from '../storage';
import { calcolaConfutazione } from './confutazione';
import type { Confutazione } from './confutazione';
import { creaFuoriRepertorio, scegliUscita } from './fuori';
import type { FuoriRepertorio } from './fuori';
import { casuale, entro, fenDopo, indicizza, percorso, scendi } from './indice';
import type { Bersaglio } from './indice';
import { lessicoGiudizi } from './lessico';
import { stessoGiorno } from './piano';
import type { Modo, OggiPreparato } from './piano';

/** Quanti errori elenca il riepilogo (DESIGN 3.7). */
const ERRORI_RIEPILOGO = 3;
/** Quanto una risposta aspetta i dati della posizione prima di essere salvata senza giudizio. */
const ATTESA_DATI_MS = 1500;
/** Giorno locale dell'ultima deviazione fuori repertorio: vale anche dopo una ricarica. */
export const CHIAVE_DEVIAZIONE = 'scacchi-aperture:deviazione';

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
}

export type StatoSessione =
  | {
    fase: 'domanda'; passo: Passo; progresso: Progresso;
    /** Primo aiuto: la casa di partenza; secondo: anche quella d'arrivo. */
    suggerimento?: { da: string; a?: string };
    /** La risposta non è stata salvata: si può ripetere la mossa. */
    avviso?: string;
  }
  /**
   * Posizione nuova mostrata prima di chiederla (mai nel solo ripasso): non si risponde, `avanti()` la chiede. Nulla si salva.
   */
  | { fase: 'presentazione'; passo: Passo; progresso: Progresso; mossaGiusta: string; spiegazione: SpiegazioneMossa | { tipo: 'in-arrivo' } }
  | { fase: 'giusta'; passo: Passo; progresso: Progresso; mossa: string; voto: Grade; spiegazione: SpiegazioneMossa }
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
  alberi: readonly RepertoireTree[];
  /** Da `preparaPiano`. */
  oggi: OggiPreparato;
  modo: Modo;
  dati: Pick<Dati, 'posizione' | 'confutazioni'>;
  /** `null` = motore non disponibile. */
  motore: Pick<Motore, 'analizza' | 'annulla'> | null;
  timeZone: string;
  now?: () => Date;
  /** Seme delle mosse dell'avversario (fisso nei test). */
  seme?: number;
  toleranceCp?: number;
  lessico?: Lexicon;
  scheduler?: Scheduler;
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
  /** Salta la posizione: nessun voto, resta in coda per un'altra volta. */
  salta(): void;
  /**
   * Solo dopo una risposta giusta: l'avversario esce dal repertorio con una mossa giocata alla fascia ma non preparata, con la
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

interface Voce { id: string; gruppo: number }

/** `letti: false` = i dati della posizione non si sono potuti leggere (errore o troppo lenti). */
interface DatiRisposta { letti: boolean; spiegazione: SpiegazioneMossa; candidati: (c: Color) => string[] }

const nonLetti = (testo: string): DatiRisposta => ({ letti: false, spiegazione: { tipo: 'non-disponibile', testo }, candidati: () => [] });

export function creaSessione(o: OpzioniSessione): SessioneAllenamento {
  const now = o.now ?? (() => new Date());
  const rnd = casuale(o.seme ?? now().getTime());
  const scheduler = o.scheduler ?? createFsrsScheduler();
  const lessico = o.lessico ?? lessicoGiudizi;
  const tolleranza = clampToleranceCp(o.toleranceCp);
  const indice = indicizza(o.alberi);

  const conRipassi = o.modo !== 'impara';
  const conNuove = o.modo !== 'ripassa';
  const { piano: p0, daRiproporre } = o.oggi;
  let piano: Plan = {
    reviews: conRipassi ? p0.reviews : [], overflowReviews: conRipassi ? p0.overflowReviews : [],
    news: conNuove ? p0.news : [], overflowNews: conNuove ? p0.overflowNews : [],
  };

  let coda: Voce[] = [];
  const tutte = new Set<string>();
  const nuove = new Set<string>();
  const aggiungi = (ids: readonly string[], gruppo: number): void => {
    for (const id of ids) {
      if (!indice.has(id) || tutte.has(id)) continue;
      tutte.add(id);
      coda.push({ id, gruppo });
    }
  };
  const sbagliate = new Set<string>();
  if (conRipassi) { aggiungi(piano.reviews, 0); aggiungi(daRiproporre.ripassi, 0); daRiproporre.ripassi.forEach((id) => sbagliate.add(id)); }
  if (conNuove) { aggiungi(piano.news, 1); aggiungi(daRiproporre.nuove, 1); daRiproporre.nuove.forEach((id) => sbagliate.add(id)); }
  piano.news.forEach((id) => nuove.add(id));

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
  /** Il punto dell'albero da cui si può continuare la linea; `pulita` = la scacchiera mostra ancora quella posizione. */
  let linea: (Bersaglio & { fenDopoMia: string; pulita: boolean }) | null = null;
  let corrente: Bersaglio | null = null;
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
  const progresso = (): Progresso => ({ fatte: tutte.size - coda.length, totale: tutte.size });
  const fermaAnalisi = (): void => {
    deviazione?.chiudi();
    deviazione = null;
    if (inAnalisi) o.motore?.annulla();
    inAnalisi = false;
  };
  const puoAncora = (): boolean => coda.length > 0 || piano.overflowReviews.length > 0 || piano.overflowNews.length > 0;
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
      },
    });
  }

  function scegli(): { b: Bersaglio; continua: boolean } | null {
    if (coda.length === 0) return null;
    const libere = coda.filter((v) => !attesa.has(v.id) || attesa.get(v.id)! <= 0);
    const disponibili = libere.length > 0 ? libere : coda;
    // Una scheda sbagliata, passate le altre posizioni, torna subito.
    const ritorno = libere.find((v) => attesa.has(v.id));
    const gruppo = Math.min(...disponibili.map((v) => v.gruppo));
    const richieste = new Set(ritorno ? [ritorno.id] : disponibili.filter((v) => v.gruppo === gruppo).map((v) => v.id));
    if (linea) {
      const b = scendi(indice, richieste, linea.albero, rnd, linea.nodo);
      if (b) return { b, continua: true };
    }
    const testa = ritorno ?? disponibili.find((v) => v.gruppo === gruppo)!;
    const b = scendi(indice, richieste, indice.get(testa.id)!.occorrenze[0]!.albero, rnd);
    return b ? { b, continua: false } : null;
  }

  function prossima(): void {
    fermaAnalisi();
    const s = scegli();
    if (!s) return fine(tutte.size === 0 ? 'vuota' : 'completata');
    turno++;
    const { b, continua } = s;
    const tutta = percorso(b.albero, b.nodo);
    const gia = continua ? percorso(b.albero, linea!.nodo).length + 1 : 0;
    const fenPartenza = continua ? linea!.fenDopoMia : INITIAL_FEN;
    const mosse = tutta.slice(gia);
    const pulita = continua && linea!.pulita;
    const pos = indice.get(b.cardId)!;
    corrente = b;
    linea = null;
    aiuti = 0;
    chiesta = now().getTime();
    // Si chiedono in anticipo i file che serviranno dopo la risposta; gli errori si vedranno allora.
    o.dati.posizione(pos.key).catch(() => undefined);
    o.dati.confutazioni(pos.key).catch(() => undefined);
    const passo: Passo = {
      cardId: b.cardId, color: pos.color, key: pos.key, fen: fenDopo(mosse, fenPartenza), alberoId: b.albero.id,
      ...(b.albero.key !== undefined ? { chiaveApertura: b.albero.key } : {}),
      fenPartenza, mosse, continua: pulita, nuova: nuove.has(b.cardId) && !risposte.has(b.cardId), riproposta: sbagliate.has(b.cardId),
    };
    // Una posizione mai risposta si mostra prima (nel solo ripasso non ci sono posizioni nuove).
    if (passo.nuova && !passo.riproposta) presenta(passo, pos.uci);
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
      let voto: Grade;
      let primo: boolean;
      try {
        const t = now();
        const [scheda, storia] = await Promise.all([o.storage.cards.get(passo.cardId), o.storage.reviews.list({ cardId: passo.cardId })]);
        const ultimo = storia[storia.length - 1];
        primo = !(ultimo && ultimo.rating === 1 && stessoGiorno(ultimo.ts, t, o.timeZone));
        // Sbagliata in questa sessione (anche prima di mezzanotte) = non è più il primo tentativo.
        voto = gradeFor({ correct: giusta, firstTry: primo && !sbagliate.has(passo.cardId), hintUsed: conAiuto });
        const base = scheda && !scheda.deleted && scheda.uci === attesaUci ? { ...scheda, suspended: false } : scheduler.newCard(passo.cardId, attesaUci, t);
        // Orologio del dispositivo tornato indietro: il ripasso viene comunque dopo il precedente (date sempre crescenti).
        const precedente = Math.max(...[ultimo?.ts, base.last_review].map((d) => (d ? Date.parse(d) : 0)));
        const quando = new Date(Math.max(t.getTime(), precedente + 1));
        const esito = scheduler.review(base, voto, quando);
        const ms = Math.max(0, Math.round(opz.ms ?? t.getTime() - chiesta));
        await o.storage.recordReview(esito.card, {
          cardId: passo.cardId, ts: quando.toISOString(), rating: GRADE_RATING[voto], answerUci: uci, correct: giusta, hintUsed: conAiuto,
          ms: Number.isFinite(ms) ? ms : 0,
          // Da non contare tra gli errori: `alternativa` (buona mossa fuori repertorio) e `nonGiudicata` (dati non letti).
          log: { ...esito.log, ...(buona ? { alternativa: 1 } : {}), ...(incerta ? { nonGiudicata: 1 } : {}) },
        });
      } catch (e) {
        const testo = e instanceof Error && e.name === 'StorageError' ? e.message : 'Risposta non salvata: riprova.';
        const adesso = stato as StatoSessione;
        if (adesso.fase === 'fine') emetti({ ...adesso, avviso: testo });
        else if (mio === turno && adesso.fase === 'domanda') emetti({ ...adesso, avviso: testo });
        return;
      }

      // Salvata: si aggiorna la coda.
      for (const [id, n] of attesa) attesa.set(id, n - 1);
      risposte.add(passo.cardId);
      if (giusta) {
        coda = coda.filter((v) => v.id !== passo.cardId);
        attesa.delete(passo.cardId);
        if (primo && !conAiuto && !fallite.has(passo.cardId)) primoColpo.add(passo.cardId);
      } else {
        sbagliate.add(passo.cardId);
        fallite.add(passo.cardId);
        attesa.set(passo.cardId, SRS.againRequeueAfter);
        // In fondo alla coda: non deve essere la prima scelta quando non resta altro di "libero".
        coda = [...coda.filter((v) => v.id !== passo.cardId), ...coda.filter((v) => v.id === passo.cardId)];
        if (!buona && !incerta) {
          const chiave = `${passo.cardId} ${uci}`;
          const e = errori.get(chiave) ?? { cardId: passo.cardId, giocata: uci, giusta: attesaUci, volte: 0 };
          errori.set(chiave, { ...e, volte: e.volte + 1 });
        }
      }
      // «Fermati qui» durante il salvataggio: il riepilogo si rifà con la risposta appena salvata.
      const attuale = stato as StatoSessione;
      if (attuale.fase === 'fine') return fine(attuale.motivo);
      const info = prima ?? (await caricamento);
      if (mio !== turno) return;
      linea = { ...bersaglio, fenDopoMia: applicaUci(passo.fen, attesaUci), pulita: giusta };
      const comune = { passo, progresso: progresso() };
      const buone = info.candidati(passo.color).filter((u) => u !== attesaUci);
      if (giusta) emetti({ fase: 'giusta', ...comune, mossa: uci, voto, spiegazione: info.spiegazione });
      else if (buona) {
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
          fen: passo.fen, uci, giusta: attesaUci, level: bersaglio.albero.level, dati: o.dati, motore: o.motore, lessico, superata: () => mio !== turno,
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

  prossima();

  return {
    stato: () => stato,
    iscrivi(a) {
      ascoltatori.push(a);
      return () => { ascoltatori = ascoltatori.filter((x) => x !== a); };
    },
    rispondi,
    suggerimento() {
      if (stato.fase !== 'domanda' || occupata || aiuti >= 2) return;
      const uci = indice.get(stato.passo.cardId)!.uci;
      aiuti++;
      emetti({ ...stato, suggerimento: { da: uci.slice(0, 2), ...(aiuti > 1 ? { a: uci.slice(2, 4) } : {}) } });
    },
    salta() {
      if ((stato.fase !== 'domanda' && stato.fase !== 'presentazione') || occupata) return;
      const id = stato.passo.cardId;
      for (const [k, n] of attesa) attesa.set(k, n - 1);
      attesa.delete(id);
      coda = coda.filter((v) => v.id !== id);
      saltate.add(id);
      prossima();
    },
    uscita(opz = {}) {
      if (stato.fase !== 'giusta' || !linea || deviazione || ((deviato || giaDeviato()) && !opz.sempre)) return null;
      const scelta = scegliUscita(linea.albero, linea.fenDopoMia, rnd, opz.sempre);
      if (!scelta) return null;
      linea.pulita = false;
      deviato = true;
      try { (o.memoria ?? globalThis.localStorage).setItem(CHIAVE_DEVIAZIONE, oggiLocale()); } catch { /* vale solo per questa sessione */ }
      deviazione = creaFuoriRepertorio({
        mosse: [...percorso(linea.albero, linea.nodo), indice.get(stato.passo.cardId)!.uci, scelta], colore: stato.passo.color,
        level: linea.albero.level, dati: o.dati, motore: o.motore, rnd,
        ...(o.attesaDatiMs !== undefined ? { attesaDatiMs: o.attesaDatiMs } : {}),
      });
      return deviazione;
    },
    avanti() {
      if (stato.fase === 'presentazione') {
        chiesta = now().getTime();
        // La presentazione può aver mosso i pezzi: la scacchiera si ripristina.
        emetti({ fase: 'domanda', progresso: stato.progresso, passo: { ...stato.passo, continua: false } });
      } else if (stato.fase !== 'domanda' && stato.fase !== 'fine') prossima();
    },
    fermati() {
      if (stato.fase !== 'fine') fine('fermata');
    },
    ancora() {
      if (stato.fase !== 'fine' || occupata || !puoAncora()) return;
      const piu = extendPlan(piano, o.oggi.tempi);
      aggiungi(piu.reviews, 0);
      aggiungi(piu.news, 1);
      piu.news.forEach((id) => nuove.add(id));
      piano = piu;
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
