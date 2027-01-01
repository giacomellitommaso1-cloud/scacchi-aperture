// Analisi di una partita in due passate, con pausa e ripresa (SPEC_ANALISI 2.1). Una posizione alla volta.
// «Ferma», uscita dalla schermata o app nascosta: si annulla il segnale. Riprendere = richiamare la
// funzione, che rifà solo ciò che manca.
import { GAME_ANALYSIS, perPosizione, rigioca, valutaPartita } from '../core/analisi';
import type { MossaValutata, PosizioneAnalizzata } from '../core/analisi';
import { positionKey } from '../core/chess';
import type { Evaluation } from '../core/model';
import { SRC_MOTORE } from '../engine';
import type { Motore } from '../engine';
import type { ArchivioAnalisi, GameAnalysis, ImportedGame } from './tipi';

export const ANALYSIS_FORMAT = 1;

export interface Avanzamento {
  passata: 1 | 2;
  fatte: number;
  totale: number;
  analisi: GameAnalysis;
}

export interface DipendenzeAnalisi {
  motore: Pick<Motore, 'variante' | 'analizza' | 'annulla'>;
  archivio: ArchivioAnalisi;
  /** Valutazione pronta nei dati dell'app (`pos/`) per la chiave di posizione. */
  datiApp?: (chiave: string) => Promise<Evaluation | undefined>;
  avanzamento?: (a: Avanzamento) => void;
  adesso?: () => Date;
}

export interface EsitoAnalisiPartita {
  /** `parziale`: finita, ma qualche posizione non è riuscita. `errore`: il motore non risponde. */
  stato: 'completa' | 'parziale' | 'fermata' | 'errore' | 'troppo-corta';
  analisi: GameAnalysis;
  /** L'archivio ha rifiutato almeno un salvataggio. */
  salvataggioFallito: boolean;
}

export async function analizzaPartita(
  partita: Pick<ImportedGame, 'id' | 'moves' | 'result' | 'myColor'>,
  dip: DipendenzeAnalisi,
  ferma?: AbortSignal,
): Promise<EsitoAnalisiPartita> {
  const { motore, archivio } = dip;
  const adesso = dip.adesso ?? (() => new Date());
  const r = rigioca(partita.moves);
  const n = partita.moves.length;

  const salvata = await archivio.leggi(partita.id).catch(() => undefined);
  const valida = salvata && salvata.formatVersion === ANALYSIS_FORMAT ? salvata : undefined;
  // Si tiene tutto ciò che è salvato, anche di un altro motore: il confronto sceglie coppie con lo stesso `src`.
  const positions: PosizioneAnalizzata[] = (valida?.positions ?? []).filter((p) => p.ply <= n);
  // `motore.variante` non è affidabile (il motore automatico si crea tardi e può cambiare): il motore in uso è
  // quello scritto nell'ultima valutazione ricevuta.
  let src: string | undefined;
  const analisi: GameAnalysis = {
    gameId: partita.id,
    formatVersion: ANALYSIS_FORMAT,
    engine: valida?.engine ?? SRC_MOTORE[motore.variante],
    analyzedAt: valida?.analyzedAt ?? adesso().toISOString(),
    complete: false,
    positions,
  };
  let salvataggioFallito = false;
  let daSalvare = 0;
  let salvate = positions.length;
  const chiave = (p: PosizioneAnalizzata) => `${p.ply}:${p.pass}:${p.eval.src}`;
  /** Non toglie mai nulla a ciò che è salvato. */
  const salva = async () => {
    daSalvare = 0;
    if (!positions.length || (positions.length === salvate && !analisi.complete)) return;
    analisi.analyzedAt = adesso().toISOString();
    try {
      const prima = await archivio.leggi(partita.id);
      // Formato più nuovo, o più vecchio e noi non abbiamo finito: resta quella.
      if (prima && prima.formatVersion !== ANALYSIS_FORMAT && (prima.formatVersion > ANALYSIS_FORMAT || !analisi.complete)) return;
      const altre = prima?.formatVersion === ANALYSIS_FORMAT ? prima : undefined;
      const mie = new Set(positions.map(chiave));
      await archivio.salva({
        ...analisi,
        complete: analisi.complete || !!altre?.complete,
        positions: [...(altre?.positions ?? []).filter((p) => !mie.has(chiave(p))), ...positions],
      });
      salvate = positions.length;
    } catch {
      salvataggioFallito = true;
    }
  };
  const esito = (stato: EsitoAnalisiPartita['stato']): EsitoAnalisiPartita => ({ stato, analisi, salvataggioFallito });

  if (n < GAME_ANALYSIS.minPlies) return esito('troppo-corta');
  // Un'analisi completa non si rifà, nemmeno con un altro motore.
  if (valida?.complete) {
    analisi.complete = true;
    return esito('completa');
  }

  // Passata 0: dati dell'app.
  if (dip.datiApp) {
    const per = perPosizione(positions);
    for (let i = 0; i <= Math.min(n, GAME_ANALYSIS.dataMaxPly) && !ferma?.aborted; i++) {
      if (r.terminali[i] || per.get(i)?.[0]) continue;
      const e = await dip.datiApp(positionKey(r.fens[i]!)).catch(() => undefined);
      if (e && e.depth >= GAME_ANALYSIS.deepDepth && e.pvs.length) positions.push({ ply: i, pass: 0, eval: e });
    }
  }

  const fallite = new Set<string>();
  const tentate = new Map<string, number>();
  let diFila = 0;
  const annullaMotore = () => motore.annulla();
  ferma?.addEventListener('abort', annullaMotore);

  /** `null` = si va avanti; altrimenti lo stato con cui ci si ferma. */
  const analizza = async (ply: number, pass: 1 | 2): Promise<'fermata' | 'errore' | null> => {
    tentate.set(`${pass}:${ply}`, (tentate.get(`${pass}:${ply}`) ?? 0) + 1);
    const movetimeMs = pass === 1 ? GAME_ANALYSIS.fastMs : GAME_ANALYSIS.deepMs;
    const e = await motore.analizza(r.fens[ply]!, {
      movetimeMs,
      maxDepth: GAME_ANALYSIS.deepDepth,
      minDepth: GAME_ANALYSIS.fastMinDepth,
      totaleMs: movetimeMs + GAME_ANALYSIS.engineMarginMs,
    });
    if (e.tipo === 'ok') {
      src = analisi.engine = e.evaluation.src;
      positions.push({ ply, pass, eval: e.evaluation });
      diFila = 0;
      if (++daSalvare >= GAME_ANALYSIS.saveEvery) await salva();
    } else {
      if (e.motivo === 'annullata') return 'fermata';
      fallite.add(`${pass}:${ply}`);
      if (++diFila >= GAME_ANALYSIS.maxFailures) return 'errore';
    }
    return ferma?.aborted ? 'fermata' : null;
  };

  /** I motori che hanno analizzato la posizione; `null` = decisa sulla scacchiera. */
  const motori = (i: number, minPass: 1 | 2): Set<string> | null =>
    r.terminali[i] ? null : new Set(positions.filter((p) => p.ply === i && p.pass >= minPass).map((p) => p.eval.src));

  /** Le posizioni da analizzare perché la mossa `i` abbia due analisi dello stesso motore. */
  const mancanti = (i: number, minPass: 1 | 2): number[] => {
    const a = motori(i, minPass);
    const b = motori(i + 1, minPass);
    if (a && !a.size) return b && !b.size ? [i, i + 1] : [i];
    if (b && !b.size) return [i + 1];
    if (!a || !b || [...a].some((s) => b.has(s))) return [];
    // Motori diversi: si rifà quella che non è del motore in uso (se non è ancora noto, la prima).
    if (src === undefined) return [i];
    return [...(a.has(src) ? [] : [i]), ...(b.has(src) ? [] : [i + 1])];
  };

  // Una posizione si ritenta al massimo una volta (il motore potrebbe cambiare ancora).
  const tentabile = (i: number, pass: 1 | 2) => !fallite.has(`${pass}:${i}`) && (tentate.get(`${pass}:${i}`) ?? 0) < 2;

  // Passata 1: ciò che i dati non coprono, più il confine (un giudizio confronta lo stesso motore).
  const daPassata1 = (): number[] => {
    const per = perPosizione(positions);
    const pronta = (i: number) => r.terminali[i] || per.get(i)?.[0];
    // La coppia di dati pronti vale solo con lo stesso `src`; altrimenti decide il motore.
    const stessoSrc = (i: number) => {
      const [a, b] = [per.get(i)?.[0], per.get(i + 1)?.[0]];
      return !a || !b || a.src === b.src;
    };
    const out = new Set<number>();
    for (let i = 0; i < n; i++) {
      if (pronta(i) && pronta(i + 1) && stessoSrc(i)) continue;
      for (const k of mancanti(i, 1)) if (tentabile(k, 1)) out.add(k);
    }
    return [...out].sort((a, b) => a - b);
  };

  // Passata 2: prima e dopo le mosse critiche; prima le mie, dal calo più grande. Valgono sia le critiche
  // della passata veloce sia quelle che compaiono approfondendo.
  const daPassata2 = (): number[] => {
    const valuta = (ps: readonly PosizioneAnalizzata[]) =>
      valutaPartita({ moves: partita.moves, result: partita.result, positions: ps, rigiocata: r }).mosse;
    const critiche = new Map<number, MossaValutata>();
    for (const m of [...valuta(positions.filter((p) => p.pass < 2)), ...valuta(positions)]) {
      if (m.critica && m.fonte === 'motore') critiche.set(m.ply, m);
    }
    const mia = (m: MossaValutata) => (m.chi === partita.myColor ? 0 : 1);
    const out = new Set<number>();
    for (const m of [...critiche.values()].sort((a, b) => mia(a) - mia(b) || b.calo! - a.calo! || a.ply - b.ply)) {
      for (const i of mancanti(m.ply, 2)) if (tentabile(i, 2)) out.add(i);
    }
    return [...out];
  };

  try {
    let stop: 'fermata' | 'errore' | null = ferma?.aborted ? 'fermata' : null;
    for (const pass of [1, 2] as const) {
      const elenco = pass === 1 ? daPassata1 : daPassata2;
      let fatte = 0;
      let resto = stop ? [] : elenco();
      while (resto.length && !stop) {
        stop = await analizza(resto[0]!, pass);
        fatte++;
        resto = elenco();
        dip.avanzamento?.({ passata: pass, fatte, totale: fatte + resto.length, analisi });
      }
    }
    analisi.complete = !stop && fallite.size === 0 && !daPassata1().length && !daPassata2().length;
    await salva();
    return esito(stop ?? (analisi.complete ? 'completa' : 'parziale'));
  } finally {
    ferma?.removeEventListener('abort', annullaMotore);
  }
}
