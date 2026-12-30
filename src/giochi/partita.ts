// Il giro comune dei minigiochi (SPEC_HUB 4): domanda, risposta, esito, fine. Stato con `iscrivi`, senza DOM. Scrive solo in
// `answers` e, a partita finita, un `Run` in `runs`. La partita a metà sta in un deposito passato dalla schermata: uscire non
// richiede nessuna chiamata, e rientrando si riparte dalla prima domanda senza risposta. Prima di ogni scrittura si rilegge il
// deposito: un'altra scheda può aver chiuso, sostituito o portato avanti la stessa partita. Un risultato che non si riesce a
// salvare passa in un elenco a parte, che si riprova a ogni ingresso.
import { fnv1a32 } from '../core/model/bucket';
import type { ExtraAnswer, Run } from '../core/model/types';
import { casuale32 } from '../core/caso';
import type { Storage } from '../storage';

export type NomeGioco = 'valuta' | 'elo';
export type RisultatoGioco = 'giusta' | 'vicina' | 'sbagliata';

/** Come `localStorage`. Se è pieno o vietato si gioca senza ripresa. */
export type DepositoGioco = Pick<globalThis.Storage, 'getItem' | 'setItem' | 'removeItem'>;

export interface OpzioniGioco {
  storage: {
    answers: Pick<Storage['answers'], 'add'>;
    runs: Pick<Storage['runs'], 'add' | 'list'>;
  };
  /** UUID della partita nuova (se se ne riprende una, vale il suo). */
  run: string;
  /** Stesso seme e stessi dati = stesse domande. Assente: ricavato da `run`. */
  seme?: string;
  deposito?: DepositoGioco;
  /** Lascia la partita a metà e ne comincia un'altra. */
  nuova?: boolean;
  /** `performance.now()`. */
  orologio?: () => number;
  now?: () => Date;
}

export interface RiepilogoGioco {
  risposte: number;
  giuste: number;
  vicine: number;
  punti: number;
  massimo: number;
  /** Il migliore delle partite precedenti; `null` = nessuna (o archivio illeggibile). */
  recordPrima: number | null;
  /** Vero solo se si supera un record che c'era già. */
  nuovoRecord: boolean;
}

/**
 * La schermata sceglie il testo. `risposta`, `risultato` = scrittura non riuscita (`risultato` anche di una partita precedente,
 * che si riproverà a salvare). `altrove` = la partita è andata avanti in un'altra scheda: qui non accetta più risposte.
 */
export type AvvisoGioco = 'risposta' | 'risultato' | 'altrove';

export type StatoGioco<D, E> = { punti: number; totale: number; record: number | null; avviso?: AvvisoGioco } & (
  /** `numero` parte da 1. */
  | { fase: 'domanda'; numero: number; domanda: D }
  /** `ultima`: dopo `avanti()` la partita è finita. */
  | { fase: 'esito'; numero: number; domanda: D; esito: E; ultima: boolean }
  | { fase: 'finita'; riepilogo: RiepilogoGioco }
);

export interface Gioco<D, R, E> {
  stato(): StatoGioco<D, E>;
  iscrivi(ascolta: (s: StatoGioco<D, E>) => void): () => void;
  /** `false` = ignorata (risposta non valida o domanda già chiusa). */
  rispondi(risposta: R): boolean;
  avanti(): void;
  /** Si risolve quando le scritture e le letture in corso sono finite. */
  salvata(): Promise<void>;
}

/** Ciò che distingue un gioco dall'altro. */
export interface Regole<D, R, E extends { risultato: RisultatoGioco }> {
  gioco: NomeGioco;
  /** Prefisso di `answers.item`. */
  prefisso: string;
  punti: Readonly<Record<RisultatoGioco, number>>;
  /** Le domande di una partita nuova, già controllate. */
  scegli(caso: () => number): string[];
  /** `null` = la voce non c'è più o è rovinata. */
  domanda(id: string): D | null;
  /** `null` = risposta non valida. */
  giudica(domanda: D, risposta: R): E | null;
  /** Ciò che dell'esito arriva dopo (lettura di altri file). */
  completa?: (domanda: D, esito: E) => Promise<E>;
}

interface Data {
  id: string;
  risultato: RisultatoGioco;
  ms: number;
  ts: string;
}
interface Bozza {
  run: string;
  seme: string;
  voci: string[];
  date: Data[];
}

const chiave = (g: NomeGioco): string => `gioco-in-corso:${g}`;
/** Le partite finite il cui risultato non si è ancora riusciti a scrivere. */
const chiaveSospese = (g: NomeGioco): string => `gioco-da-salvare:${g}`;
const RISULTATI: readonly string[] = ['giusta', 'vicina', 'sbagliata'] satisfies RisultatoGioco[];

function bozzaBuona(x: unknown): x is Bozza {
  const v = x as Partial<Bozza> | null;
  if (!v || typeof v.run !== 'string' || typeof v.seme !== 'string' || !Array.isArray(v.voci) || !Array.isArray(v.date)) return false;
  const buona = (d: Data | null): boolean =>
    typeof d?.id === 'string' && typeof d.ts === 'string' && Number.isInteger(d.ms) && d.ms >= 0 && RISULTATI.includes(d.risultato);
  return v.voci.every((y) => typeof y === 'string') && v.date.every(buona);
}

function leggi(deposito: DepositoGioco | undefined, k: string): unknown {
  try {
    return JSON.parse(deposito?.getItem(k) ?? 'null');
  } catch {
    return null;
  }
}

function leggiBozza(deposito: DepositoGioco | undefined, gioco: NomeGioco): Bozza | null {
  const v = leggi(deposito, chiave(gioco));
  return bozzaBuona(v) ? v : null;
}

function leggiSospese(deposito: DepositoGioco | undefined, gioco: NomeGioco): Bozza[] {
  const v = leggi(deposito, chiaveSospese(gioco));
  return Array.isArray(v) ? v.filter(bozzaBuona).filter((b) => b.date.length > 0) : [];
}

/** La partita lasciata a metà, per scrivere «riprendi» prima di entrare. */
export function inCorso(deposito: DepositoGioco, gioco: NomeGioco): { risposte: number; totale: number } | null {
  const b = leggiBozza(deposito, gioco);
  return b && b.date.length < b.voci.length ? { risposte: b.date.length, totale: b.voci.length } : null;
}

/** Il punteggio migliore del gioco; `null` = nessuna partita finita. */
export function recordDi(runs: readonly Run[], gioco: NomeGioco, tranne?: string): number | null {
  const punti = runs.filter((r) => r.game === gioco && r.cat === gioco && r.id !== tranne).map((r) => r.score);
  return punti.length > 0 ? Math.max(...punti) : null;
}

/** `null` = non c'è nessuna domanda usabile. */
export async function avviaGioco<D, R, E extends { risultato: RisultatoGioco }>(
  regole: Regole<D, R, E>, o: OpzioniGioco,
): Promise<Gioco<D, R, E> | null> {
  const orologio = o.orologio ?? (() => performance.now());
  const now = o.now ?? (() => new Date());
  const { gioco } = regole;
  /** La nostra bozza è arrivata nel deposito: solo allora il deposito dice qualcosa sulle altre schede. */
  let custodita = false;
  const scrivi = (b: Bozza): void => {
    try {
      if (!o.deposito) return;
      o.deposito.setItem(chiave(gioco), JSON.stringify(b));
      custodita = true;
    } catch { /* senza ripresa */ }
  };
  /** La bozza salvata non c'è più, è di un'altra partita o è più avanti: scrivere cancellerebbe il lavoro di un'altra scheda. */
  const superata = (b: Bozza): boolean => {
    if (!custodita) return false;
    try {
      o.deposito!.getItem(chiave(gioco));
    } catch {
      return false;
    }
    const salvata = leggiBozza(o.deposito, gioco);
    return !salvata || salvata.run !== b.run || salvata.date.length > b.date.length;
  };
  const scriviSospese = (s: Bozza[]): void => {
    if (s.length === 0) o.deposito?.removeItem(chiaveSospese(gioco));
    else o.deposito?.setItem(chiaveSospese(gioco), JSON.stringify(s));
  };
  /** `false` = non c'è posto: la bozza resta dov'è. */
  const mettiDaParte = (b: Bozza): boolean => {
    try {
      scriviSospese([...leggiSospese(o.deposito, gioco).filter((s) => s.run !== b.run), b]);
      return true;
    } catch {
      return false;
    }
  };
  const togli = (id: string): void => {
    try {
      if (leggiBozza(o.deposito, gioco)?.run === id) o.deposito?.removeItem(chiave(gioco));
      const sospese = leggiSospese(o.deposito, gioco);
      if (sospese.some((s) => s.run === id)) scriviSospese(sospese.filter((s) => s.run !== id));
    } catch { /* resta: il `Run` c'è già */ }
  };
  const tutti = async (): Promise<Run[]> => {
    try {
      return await o.storage.runs.list();
    } catch {
      return [];
    }
  };
  const punti = (b: Bozza): number => b.date.reduce((s, d) => s + regole.punti[d.risultato], 0);
  const giaSalvato = async (id: string): Promise<boolean> => (await tutti()).some((r) => r.id === id);
  /** `false` = non salvato (la bozza resta). */
  const salvaRun = async (b: Bozza): Promise<boolean> => {
    try {
      if (!(await giaSalvato(b.run))) {
        await o.storage.runs.add({
          id: b.run, ts: b.date.at(-1)!.ts, game: gioco, cat: gioco, score: punti(b), total: b.date.length,
          ms: b.date.reduce((s, d) => s + d.ms, 0), end: 'contenuti', seed: b.seme,
        });
      }
    } catch {
      // Un'altra scheda può averlo scritto tra la lettura e la scrittura.
      if (!(await giaSalvato(b.run))) return false;
    }
    togli(b.run);
    return true;
  };

  let avviso: AvvisoGioco | undefined;
  for (const sospesa of leggiSospese(o.deposito, gioco)) if (!(await salvaRun(sospesa))) avviso = 'risultato';
  let bozza = leggiBozza(o.deposito, gioco);
  // Il risultato c'è già (salvato altrove, o bozza non tolta): la partita è chiusa.
  if (bozza && (await giaSalvato(bozza.run))) {
    togli(bozza.run);
    bozza = null;
  }
  custodita = bozza !== null;
  /** Domande ancora da fare, nell'ordine. */
  let resto: { id: string; domanda: D }[] = [];
  if (bozza) {
    const fatte = new Set(bozza.date.map((d) => d.id));
    resto = bozza.voci.filter((id) => !fatte.has(id)).flatMap((id) => {
      const domanda = regole.domanda(id);
      return domanda ? [{ id, domanda }] : [];
    });
    if (resto.length === 0 && bozza.date.length > 0) {
      // Partita finita il cui risultato non era stato scritto: si ci riprova, e solo se non va la si mostra di nuovo.
      // Se ancora non va, si mette da parte e si ricomincia; senza posto, resta il riepilogo: non si sovrascrive.
      if (await salvaRun(bozza)) bozza = null;
      else {
        avviso = 'risultato';
        if (mettiDaParte(bozza)) bozza = null;
      }
    } else if (resto.length === 0 || o.nuova || (o.seme !== undefined && o.seme !== bozza.seme)) bozza = null;
  }
  if (!bozza) {
    const seme = o.seme ?? o.run.replace(/-/g, '').slice(0, 8);
    resto = regole.scegli(casuale32(fnv1a32(`${gioco}:${seme}`))).flatMap((id) => {
      const domanda = regole.domanda(id);
      return domanda ? [{ id, domanda }] : [];
    });
    if (resto.length === 0) return null;
    bozza = { run: o.run, seme, voci: resto.map((v) => v.id), date: [] };
    scrivi(bozza);
  }
  const b = bozza;
  const totale = b.date.length + resto.length;
  const recordPrima = recordDi(await tutti(), gioco, b.run);

  let i = 0;
  let fase: 'domanda' | 'esito' | 'finita' = resto.length > 0 ? 'domanda' : 'finita';
  let esito: E | null = null;
  let inizio = orologio();
  let ascoltatori: ((s: StatoGioco<D, E>) => void)[] = [];
  const inSospeso: Promise<unknown>[] = [];

  const riepilogo = (): RiepilogoGioco => ({
    risposte: b.date.length,
    giuste: b.date.filter((d) => d.risultato === 'giusta').length,
    vicine: b.date.filter((d) => d.risultato === 'vicina').length,
    punti: punti(b),
    massimo: b.date.length * regole.punti.giusta,
    recordPrima,
    nuovoRecord: recordPrima !== null && punti(b) > recordPrima,
  });
  const stato = (): StatoGioco<D, E> => {
    const comune = { punti: punti(b), totale, record: recordPrima, ...(avviso ? { avviso } : {}) };
    if (fase === 'finita') return { ...comune, fase, riepilogo: riepilogo() };
    const domanda = resto[i]!.domanda;
    const numero = totale - resto.length + i + 1;
    if (fase === 'domanda') return { ...comune, fase, numero, domanda };
    return { ...comune, fase, numero, domanda, esito: esito!, ultima: i === resto.length - 1 };
  };
  const emetti = (): void => {
    const s = stato();
    for (const a of ascoltatori) a(s);
  };

  return {
    stato,
    iscrivi(a) {
      ascoltatori.push(a);
      return () => { ascoltatori = ascoltatori.filter((x) => x !== a); };
    },
    rispondi(risposta) {
      if (fase !== 'domanda') return false;
      const { id, domanda } = resto[i]!;
      const e = regole.giudica(domanda, risposta);
      if (!e) return false;
      if (superata(b)) {
        avviso = 'altrove';
        emetti();
        return false;
      }
      const data: Data = { id, risultato: e.risultato, ms: Math.max(0, Math.round(orologio() - inizio)), ts: now().toISOString() };
      b.date.push(data);
      esito = e;
      fase = 'esito';
      // Prima di ogni attesa: se l'app si chiude qui, la risposta non si perde.
      scrivi(b);
      const answer: Omit<ExtraAnswer, 'id' | 'deviceId'> = {
        ts: data.ts, kind: gioco, run: b.run, item: `${regole.prefisso}:${id}`, result: data.risultato, ms: data.ms,
      };
      const fallita = (quale: AvvisoGioco) => (): void => {
        avviso = quale;
        emetti();
      };
      inSospeso.push((async () => o.storage.answers.add(answer))().catch(fallita('risposta')));
      if (i === resto.length - 1) inSospeso.push(salvaRun(b).then((ok) => { if (!ok) fallita('risultato')(); }));
      emetti();
      if (regole.completa) {
        inSospeso.push(regole.completa(domanda, e).then((piena) => {
          if (esito !== e || fase !== 'esito') return;
          esito = piena;
          emetti();
        }, () => { /* l'esito resta senza il resto */ }));
      }
      return true;
    },
    avanti() {
      if (fase !== 'esito') return;
      esito = null;
      if (i === resto.length - 1) fase = 'finita';
      else {
        i++;
        fase = 'domanda';
        inizio = orologio();
      }
      emetti();
    },
    salvata: async () => { await Promise.all(inSospeso); },
  };
}
