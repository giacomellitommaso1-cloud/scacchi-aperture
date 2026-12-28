// V13: spiegazioni dei puzzle (V1-072, SPEC 6). Le spiegazioni dei puzzle non si salvano: nascono nell'app da `fattiDelPuzzle`
// e dai template. Qui ogni puzzle pubblicato (public/data/puzzles) passa dallo STESSO codice dell'app (`core/explain`, livelli
// Base e Approfondito insieme nel testo), poi da due controlli:
//  1. `verifyExplanation` (core): fatti veri, mosse legali, parole di giudizio con un fatto;
//  2. `controllaPuzzleIndipendente` (scripts/lib/validate/puzzle-indipendente.ts): chess.js e regole scritte a parte.
// I puzzle dei file `t-<tema>` sono controllati anche con la frase che nomina il tema della lezione (Esercizi del corso).
// Scarto: ogni frase che non si conferma (anche quelle che il generatore toglie perché il verificatore le rifiuta, vedi DECISIONS V1-072),
// ogni fatto falso, ogni mossa illegale, la fonte fuori dal registro. È uno scarto anche un puzzle senza spiegazione (con una
// soluzione legale il fatto `soluzione` c'è sempre) e, se ci sono puzzle, un lessico dei giudizi assente o non valido.
// Modalità: normale = campione deterministico (seme fisso, CAMPIONE_PUZZLE puzzle per le raccolte per apertura e tema, altri
// CAMPIONE_PUZZLE per la raccolta generale); `--profondo` = tutti i puzzle, e con la
// cache dell'archivio (`.cache/puzzle`) la soluzione di ogni puzzle è confrontata con quella dell'archivio.
import { positionKey } from '../../../src/core/chess';
import { datiPuzzle, fattiDelPuzzle, generaSpiegazione, loadLexicon, soluzioneDelPuzzle, verifyExplanation, verifyFact } from '../../../src/core/explain';
import type { Lexicon } from '../../../src/core/explain';
import type { Puzzle } from '../../../src/core/model';
import { mulberry32, semeDaTesto } from '../confronto-motori';
import { idVoce, tipoDi, vociDi } from './file-tipi';
import { controllaPuzzleIndipendente } from './puzzle-indipendente';
import { fontiNelTesto, LESSICO_FILE } from './v6-spiegazioni';
import { CACHE_GENERALE, CACHE_PUZZLE, èFileGenerale, leggiCacheGenerale, leggiCachePuzzle } from './v7-puzzle';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';
import { accorcia } from './tipi';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Puzzle del campione in modalità normale (il numero è una scelta di tempo: vedi DECISIONS V1-072). */
export const CAMPIONE_PUZZLE = 1000;
/** Seme fisso del campione: stessi puzzle a ogni esecuzione. */
export const SEME_CAMPIONE = 'V1-072';

/** Campione deterministico di `n` voci (Fisher-Yates con seme fisso); restituisce le voci nell'ordine originale. */
export function campioneDeterministico<T>(voci: readonly T[], n: number, seme: string = SEME_CAMPIONE): T[] {
  if (voci.length <= n) return [...voci];
  const indici = voci.map((_, i) => i);
  const r = mulberry32(semeDaTesto(seme));
  for (let i = indici.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [indici[i], indici[j]] = [indici[j]!, indici[i]!];
  }
  return indici.slice(0, n).sort((a, b) => a - b).map((i) => voci[i]!);
}

interface VocePuzzle {
  file: string;
  id: string;
  p: Obj;
}

interface Esito {
  motivi: string[];
}

/** Il puzzle ha i campi che la spiegazione usa. */
function campiValidi(p: Obj): boolean {
  return typeof p['id'] === 'string' && typeof p['fen'] === 'string' && Array.isArray(p['moves']) && Array.isArray(p['themes']) && typeof p['src'] === 'string';
}

/**
 * Genera la spiegazione con il codice dell'app e la controlla con i due controlli. Pura: nessuna lettura di file.
 * `temaLezione`: il tema della lezione (Esercizi del corso), che può cambiare la frase sul tema.
 */
export function esaminaPuzzle(p: Puzzle, lessico: Lexicon, registro: Record<string, unknown>, temaLezione?: string): Esito {
  const s = soluzioneDelPuzzle(p);
  if ('error' in s) return { motivi: [`nessuna spiegazione possibile: ${s.error}`] };
  const fatti = fattiDelPuzzle(p, temaLezione);
  if (!fatti) return { motivi: ['i fatti della soluzione non si costruiscono'] };
  const r = generaSpiegazione('puzzle', fatti, { pos: positionKey(s.fen), move: s.line[0]!, data: datiPuzzle(p), lexicon: lessico, src: [p.src] });
  if (!r.ok) return { motivi: [`nessuna spiegazione generata: ${r.motivo}`] };

  const motivi: string[] = [];
  if (r.frasiRifiutate > 0) {
    const materiale = fatti.materiale ? verifyFact(fatti.materiale, datiPuzzle(p)) : undefined;
    const causa = materiale && !materiale.ok ? `: fatto materiale rifiutato (${materiale.reason})` : '';
    motivi.push(`${r.frasiRifiutate} frase/e non confermata/e dal verificatore, tolta/e dal generatore${causa}`);
  }
  const v = verifyExplanation(r.spiegazione, datiPuzzle(p), lessico);
  if (!v.ok) motivi.push(...v.issues.map((i) => (i.path === '' ? i.reason : `${i.path}: ${i.reason}`)));
  motivi.push(...controllaPuzzleIndipendente(p, r.spiegazione));
  const fonti = fontiNelTesto(r.spiegazione);
  if (fonti.length > 0) motivi.push(`nome di fonte nel testo: ${fonti.join(', ')}`);
  if (Object.keys(registro).length > 0 && !Object.hasOwn(registro, p.src)) motivi.push(`fonte «${accorcia(p.src, 40)}» non presente nel registro`);
  return { motivi };
}

export const v13SpiegazioniPuzzle: Controllo = {
  id: 'V13',
  nome: 'Spiegazioni dei puzzle',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    const scarto = (file: string, id: string, tipo: string, motivo: string): void => {
      scarti.push({ file, id, tipo, motivo });
    };

    // Tutte le voci dei file di puzzle, nell'ordine dei file (V7 ha già detto quali sono illeggibili).
    const tutte: VocePuzzle[] = [];
    for (const rel of ctx.file) {
      const tipo = tipoDi(rel);
      if (tipo?.nome !== 'puzzle') continue;
      const l = ctx.leggiJson(rel);
      if (!l.ok) continue;
      vociDi(tipo, l.valore).forEach((v, i) => {
        if (isObj(v)) tutte.push({ file: rel, id: idVoce(v, i), p: v });
      });
    }
    if (tutte.length === 0) return { id: 'V13', nome: 'Spiegazioni dei puzzle', controllati: 0, scarti, avvisi };

    // Lessico dei giudizi: senza di esso le spiegazioni non si possono costruire né controllare, quindi è uno scarto.
    const l = ctx.leggiJson(LESSICO_FILE);
    let lessico: Lexicon | undefined;
    if (!l.ok) scarto(LESSICO_FILE, 'lessico', 'lessico', `lessico dei giudizi non leggibile: spiegazioni di ${tutte.length} puzzle non controllate (${l.motivo})`);
    else {
      try {
        lessico = loadLexicon(l.valore, { sources: ctx.registro });
      } catch (e) {
        scarto(LESSICO_FILE, 'lessico', 'lessico', `lessico dei giudizi non valido: spiegazioni di ${tutte.length} puzzle non controllate (${accorcia((e as Error).message, 120)})`);
      }
    }
    if (lessico === undefined) return { id: 'V13', nome: 'Spiegazioni dei puzzle', controllati: 0, scarti, avvisi };

    // Due campioni separati: la raccolta generale (molto più grande) non dirada il controllo delle altre.
    const voci = ctx.profondo ? tutte : [false, true].flatMap((g) => campioneDeterministico(tutte.filter((v) => èFileGenerale(v.file) === g), CAMPIONE_PUZZLE));
    avvisi.push(ctx.profondo
      ? `spiegazioni dei puzzle: tutti i ${tutte.length} puzzle controllati (--profondo)`
      : `spiegazioni dei puzzle: campione di ${voci.length} puzzle su ${tutte.length} (seme ${SEME_CAMPIONE}); con --profondo tutti`);

    // Soluzione contro l'archivio (cache, solo con --profondo): la soluzione deve essere quella dell'archivio.
    type Archivio = ReturnType<typeof leggiCachePuzzle>;
    const leggi = (cache: string, lettura: () => Archivio): Archivio => {
      const a = lettura();
      if (!a.ok && !ctx.locale) scarto(cache, 'cache', 'archivio', `--profondo in modalità severa: ${a.motivo}; soluzioni non confrontabili con l'archivio`);
      else if (!a.ok) avvisi.push(`--profondo: ${a.motivo}; confronto delle soluzioni con l'archivio saltato (solo --locale)`);
      return a;
    };
    let curati: Archivio | undefined;
    let generali: Archivio | undefined;
    if (ctx.profondo) {
      if (voci.some((v) => !èFileGenerale(v.file))) curati = leggi(CACHE_PUZZLE, () => leggiCachePuzzle(ctx));
      if (voci.some((v) => èFileGenerale(v.file))) generali = leggi(CACHE_GENERALE, () => leggiCacheGenerale(ctx));
    }

    const memo = new Map<string, Esito>();
    let confrontate = 0;
    for (const v of voci) {
      const chiave = JSON.stringify([v.p['id'], v.p['fen'], v.p['moves'], v.p['themes'], v.p['src']]);
      if (!campiValidi(v.p)) {
        scarto(v.file, v.id, 'spiegazione', 'campi del puzzle mancanti o di tipo sbagliato: spiegazione non costruibile (vedi V1 e V7)');
        continue;
      }
      const controlla = (tema?: string): Esito => {
        const k = `${tema ?? ''} ${chiave}`;
        let e = memo.get(k);
        if (!e) {
          e = esaminaPuzzle(v.p as unknown as Puzzle, lessico, ctx.registro, tema);
          memo.set(k, e);
        }
        return e;
      };
      const motivi = [...controlla().motivi];
      // Gruppi `t-<tema>`: sono gli Esercizi del corso, dove la frase nomina il tema della lezione. Si ricontrolla solo se cambia.
      const tema = /\/t-([^/]+?)\.json(\.gz)?$/.exec(v.file)?.[1];
      if (tema !== undefined) {
        const p = v.p as unknown as Puzzle;
        if (fattiDelPuzzle(p, tema)?.tema?.theme !== fattiDelPuzzle(p)?.tema?.theme) {
          motivi.push(...controlla(tema).motivi.filter((m) => !motivi.includes(m)).map((m) => `con il tema della lezione «${tema}»: ${m}`));
        }
      }
      const motiviArchivio: string[] = [];
      const archivio = èFileGenerale(v.file) ? generali : curati;
      if (archivio?.ok) {
        confrontate++;
        const a = archivio.mappa.get(v.id);
        const mosse = (v.p['moves'] as unknown[]).map(String).join(' ');
        if (!a) motiviArchivio.push('puzzle non presente nella cache dell\'archivio: soluzione non confrontabile');
        else if (!a.moves) motiviArchivio.push('la cache dell\'archivio non ha le mosse di questo puzzle');
        else if (a.moves.join(' ') !== mosse) motiviArchivio.push(`soluzione diversa dall'archivio (${accorcia(mosse, 60)} contro ${accorcia(a.moves.join(' '), 60)})`);
      }
      const tutti = [...motiviArchivio, ...motivi];
      if (tutti.length > 0) {
        const tipo = motiviArchivio.length > 0 ? 'archivio' : 'spiegazione';
        scarto(v.file, v.id, tipo, `${tutti.slice(0, 3).join('; ')}${tutti.length > 3 ? `; e altri ${tutti.length - 3}` : ''}`);
      }
    }
    if (curati?.ok || generali?.ok) avvisi.push(`--profondo: ${confrontate} puzzle con la soluzione confrontata con l'archivio`);
    return { id: 'V13', nome: 'Spiegazioni dei puzzle', controllati: voci.length, scarti, avvisi };
  },
};
