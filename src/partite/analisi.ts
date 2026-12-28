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
  const engine = SRC_MOTORE[motore.variante];
  const r = rigioca(partita.moves);
  const n = partita.moves.length;

  const salvata = await archivio.leggi(partita.id).catch(() => undefined);
  const valida = salvata && salvata.formatVersion === ANALYSIS_FORMAT ? salvata : undefined;
  // Se cambia il motore si riparte dalla passata 1; i dati dell'app restano.
  const positions: PosizioneAnalizzata[] = (valida?.positions ?? []).filter(
    (p) => p.ply <= n && (p.pass === 0 || valida!.engine === engine),
  );
  const analisi: GameAnalysis = {
    gameId: partita.id,
    formatVersion: ANALYSIS_FORMAT,
    engine,
    analyzedAt: valida && valida.engine === engine ? valida.analyzedAt : adesso().toISOString(),
    complete: false,
    positions,
  };
  let salvataggioFallito = false;
  let daSalvare = 0;
  const salva = async () => {
    analisi.analyzedAt = adesso().toISOString();
    daSalvare = 0;
    try {
      await archivio.salva({ ...analisi, positions: [...positions] });
    } catch {
      salvataggioFallito = true;
    }
  };
  const esito = (stato: EsitoAnalisiPartita['stato']): EsitoAnalisiPartita => ({ stato, analisi, salvataggioFallito });

  if (n < GAME_ANALYSIS.minPlies) return esito('troppo-corta');
  if (valida?.complete && valida.engine === engine) {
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
  let diFila = 0;
  const annullaMotore = () => motore.annulla();
  ferma?.addEventListener('abort', annullaMotore);

  /** `null` = si va avanti; altrimenti lo stato con cui ci si ferma. */
  const analizza = async (ply: number, pass: 1 | 2): Promise<'fermata' | 'errore' | null> => {
    const movetimeMs = pass === 1 ? GAME_ANALYSIS.fastMs : GAME_ANALYSIS.deepMs;
    const e = await motore.analizza(r.fens[ply]!, {
      movetimeMs,
      maxDepth: GAME_ANALYSIS.deepDepth,
      minDepth: GAME_ANALYSIS.fastMinDepth,
      totaleMs: movetimeMs + GAME_ANALYSIS.engineMarginMs,
    });
    if (e.tipo === 'ok') {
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

  // Passata 1: ciò che i dati non coprono, più il confine (un giudizio confronta lo stesso motore).
  const daPassata1 = (): number[] => {
    const per = perPosizione(positions);
    const scoperta = (i: number) => i >= 0 && i <= n && !r.terminali[i] && !per.get(i)?.[0];
    const out: number[] = [];
    for (let i = 0; i <= n; i++) {
      if (r.terminali[i] || per.get(i)?.[1] || per.get(i)?.[2]) continue;
      if (scoperta(i) || scoperta(i - 1) || scoperta(i + 1)) out.push(i);
    }
    return out;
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
    const per = perPosizione(positions);
    const out = new Set<number>();
    for (const m of [...critiche.values()].sort((a, b) => mia(a) - mia(b) || b.calo! - a.calo! || a.ply - b.ply)) {
      for (const i of [m.ply, m.ply + 1]) {
        if (!r.terminali[i] && !per.get(i)?.[2] && !fallite.has(`2:${i}`)) out.add(i);
      }
    }
    return [...out];
  };

  try {
    let stop: 'fermata' | 'errore' | null = ferma?.aborted ? 'fermata' : null;
    const prima = stop ? [] : daPassata1();
    for (let k = 0; k < prima.length && !stop; k++) {
      stop = await analizza(prima[k]!, 1);
      dip.avanzamento?.({ passata: 1, fatte: k + 1, totale: prima.length, analisi });
    }
    let fatte = 0;
    let resto = stop ? [] : daPassata2();
    while (resto.length && !stop) {
      stop = await analizza(resto[0]!, 2);
      fatte++;
      resto = daPassata2();
      dip.avanzamento?.({ passata: 2, fatte, totale: fatte + resto.length, analisi });
    }
    analisi.complete = !stop && fallite.size === 0;
    await salva();
    return esito(stop ?? (analisi.complete ? 'completa' : 'parziale'));
  } finally {
    ferma?.removeEventListener('abort', annullaMotore);
  }
}
