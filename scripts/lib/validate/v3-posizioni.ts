// V3: posizioni e mosse legali (SPEC 6, V3). Ogni chiave è normalizzata e caricabile; ogni mossa UCI
// (statistiche, linee del motore, confutazioni, soluzioni dei puzzle, spiegazioni) è legale, mossa per mossa.
import { positionKey } from '../../../src/core/chess';
import { POSIZIONE_INIZIALE, caricaFen, chiaveAltroLato, fenDaChiave, fenDopo, motivoChiave, sequenza, sequenzaMiste } from './legalita';
import { controllaAlbero } from './v3-repertori';
import { idVoce, tipoDi, vociDi } from './file-tipi';
import type { TipoVoce } from './file-tipi';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';
import { accorcia } from './tipi';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** Motivi di una linea di mosse che parte da `fen`: vuoto se è legale. */
function motiviLinea(fen: string, mosse: unknown[], etichetta: string): string[] {
  const r = sequenza(fen, mosse);
  return r.ok ? [] : [`${etichetta}: ${r.motivo}`];
}

/** Ogni linea di un'analisi (pvs) è legale dalla posizione indicata. */
function motiviValutazione(fen: string | undefined, v: unknown, etichetta: string): string[] {
  if (!isObj(v) || fen === undefined) return [];
  const out: string[] = [];
  lista(v['pvs']).forEach((pv, i) => {
    if (isObj(pv)) out.push(...motiviLinea(fen, lista(pv['moves']), `${etichetta}, linea ${i + 1}`));
  });
  return out;
}

function controllaApertura(v: Obj): string[] {
  const uci = lista(v['uci']);
  const r = sequenza(POSIZIONE_INIZIALE, uci);
  if (!r.ok) return [r.motivo];
  const chiave = positionKey(r.fen);
  return chiave === v['key'] ? [] : [`la chiave salvata non coincide con la posizione raggiunta dalle mosse (${accorcia(chiave, 60)})`];
}

function controllaPosizione(ctx: Contesto, v: Obj): string[] {
  const key = v['key'];
  const m0 = motivoChiave(key);
  if (m0 !== undefined) return [m0];
  const k = key as string;
  const out: string[] = [];
  // Statistiche: ogni mossa salvata è legale dalla posizione.
  if (isObj(v['stats'])) {
    for (const [lv, st] of Object.entries(v['stats'])) {
      if (!isObj(st)) continue;
      for (const m of lista(st['moves'])) {
        if (isObj(m)) out.push(...motiviLinea(fenDaChiave(k), [m['uci']], `statistiche livello ${lv}, mossa "${accorcia(m['uci'], 10)}"`));
      }
    }
  }
  if (isObj(v['eval'])) out.push(...motiviValutazione(fenDaChiave(k), v['eval'], 'valutazione'));
  // Minaccia: analisi con il tratto all'altro lato.
  if (isObj(v['threat'])) out.push(...motiviValutazione(fenDaChiave(chiaveAltroLato(k)), v['threat'], 'minaccia'));
  // Spiegazioni: la mossa indicizzata è legale dalla posizione.
  if (isObj(v['explanations'])) {
    for (const mossa of Object.keys(v['explanations'])) {
      out.push(...motiviLinea(fenDaChiave(k), [mossa], `spiegazione della mossa "${accorcia(mossa, 10)}"`));
    }
  }
  // Riferimenti alle aperture: devono esistere nell'indice (solo se l'indice è disponibile).
  if (ctx.idAperture && Array.isArray(v['openings'])) {
    for (const id of v['openings']) {
      if (typeof id === 'string' && !ctx.idAperture.has(id)) out.push(`apertura "${accorcia(id, 12)}" assente dall'indice`);
    }
  }
  return out;
}

function controllaConfutazione(ctx: Contesto, v: Obj): string[] {
  const m0 = motivoChiave(v['key']);
  if (m0 !== undefined) return [m0];
  const k = v['key'] as string;
  const out: string[] = [];
  if (isObj(v['byMove'])) {
    for (const [w, ev] of Object.entries(v['byMove'])) {
      const dopo = fenDopo(k, w);
      if (dopo === undefined) {
        out.push(`mossa "${accorcia(w, 10)}" illegale nella posizione`);
        continue;
      }
      out.push(...motiviValutazione(dopo, ev, `confutazione di "${accorcia(w, 10)}"`));
    }
  }
  return out;
}

function controllaPiano(ctx: Contesto, v: Obj): string[] {
  const m0 = motivoChiave(v['key']);
  if (m0 !== undefined) return [m0];
  const k = v['key'] as string;
  const out: string[] = [];
  const fine = sequenza(fenDaChiave(k), lista(v['mainLine']));
  if (!fine.ok) out.push(`linea principale: ${fine.motivo}`);
  if (isObj(v['evalKey'])) out.push(...motiviValutazione(fenDaChiave(k), v['evalKey'], 'valutazione iniziale'));
  if (fine.ok && isObj(v['evalEnd'])) out.push(...motiviValutazione(fine.fen, v['evalEnd'], 'valutazione finale'));
  return out;
}

function controllaPuzzle(v: Obj): string[] {
  const fen = v['fen'];
  if (typeof fen !== 'string' || !caricaFen(fen)) return ['FEN non valida'];
  return motiviLinea(fen, lista(v['moves']), 'soluzione');
}

/** Ogni passo: FEN valida; negli esempi, le mosse attese sono legali una dopo l'altra dalla FEN del passo. */
function controllaLezione(v: Obj): string[] {
  const out: string[] = [];
  lista(v['steps']).forEach((s, i) => {
    if (!isObj(s) || typeof s['fen'] !== 'string') return;
    if (!caricaFen(s['fen'])) {
      out.push(`passo ${i + 1}: FEN non valida`);
      return;
    }
    if (s['type'] === 'esempio' && Array.isArray(s['expect'])) {
      const r = sequenzaMiste(s['fen'], s['expect']);
      if (!r.ok) out.push(`passo ${i + 1}, mosse attese: ${r.motivo}`);
    }
  });
  return out;
}

const CONTROLLI_VOCE: Record<TipoVoce, (ctx: Contesto, v: Obj) => string[]> = {
  apertura: (_ctx, v) => controllaApertura(v),
  posizione: (ctx, v) => controllaPosizione(ctx, v),
  confutazione: (ctx, v) => controllaConfutazione(ctx, v),
  piano: (ctx, v) => controllaPiano(ctx, v),
  puzzle: (_ctx, v) => controllaPuzzle(v),
  lezione: (_ctx, v) => controllaLezione(v),
  albero: (_ctx, v) => controllaAlbero(v),
};

/** Riassunto dei motivi: primi tre, poi il conteggio. */
function riassumi(motivi: string[]): string {
  const primi = motivi.slice(0, 3).join('; ');
  return motivi.length > 3 ? `${primi}; e altri ${motivi.length - 3}` : primi;
}

export const v3Posizioni: Controllo = {
  id: 'V3',
  nome: 'Posizioni e mosse legali',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    let controllati = 0;
    if (!ctx.idAperture && ctx.file.includes('public/data/openings.json.gz')) {
      avvisi.push('indice delle aperture non leggibile: controllo dei riferimenti alle aperture saltato');
    }
    for (const rel of ctx.file) {
      const tipo = tipoDi(rel);
      if (!tipo?.voci) continue;
      const l = ctx.leggiJson(rel);
      if (!l.ok) continue; // già segnalato da V1
      const voci = vociDi(tipo, l.valore);
      const controllo = CONTROLLI_VOCE[tipo.voci];
      controllati += voci.length;
      voci.forEach((voce, i) => {
        if (!isObj(voce)) return;
        let motivi: string[];
        try {
          motivi = controllo(ctx, voce);
        } catch (e) {
          motivi = [`dato non leggibile: ${(e as Error).message.slice(0, 100)}`];
        }
        if (motivi.length > 0) scarti.push({ file: rel, id: idVoce(voce, i), tipo: 'legalita', motivo: riassumi(motivi) });
      });
    }
    return { id: 'V3', nome: 'Posizioni e mosse legali', controllati, scarti, avvisi };
  },
};
