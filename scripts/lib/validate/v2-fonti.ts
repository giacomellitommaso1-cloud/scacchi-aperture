// V2: fonti (Regola n.1, SPEC 3.2 e 6). Ogni dato ha `src` che esiste nel registro; le statistiche hanno
// fasce, cadenze e finestra uguali a `params.ts`; ogni valutazione ha profondità >= 18.
import { hasSource } from '../../../src/core/model';
import { FINESTRA, LEVELS, MIN_EVAL_DEPTH, SPEEDS } from '../../../src/core/params';
import type { Level } from '../../../src/core/model';
import { idVoce, tipoDi, vociDi } from './file-tipi';
import type { TipoFile } from './file-tipi';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';
import { accorcia } from './tipi';

/** Elenco dei valori di un parametro della fonte, normalizzato a testo ("1000,1200"). */
function elenco(v: unknown): string | undefined {
  if (Array.isArray(v)) return v.map((x) => String(x)).join(',');
  if (typeof v === 'string') return v.split(',').map((x) => x.trim()).join(',');
  if (typeof v === 'number') return String(v);
  return undefined;
}

/** Controlla fasce, cadenze e finestra di una statistica contro `params.ts`. */
function controllaParametri(ctx: Contesto, id: string, lv: number, percorso: string, out: string[]): void {
  const fonte = ctx.registro[id];
  if (!fonte || fonte.kind !== 'lichess-explorer') return;
  const livello = LEVELS[lv as Level];
  if (!livello) return;
  const p = fonte.params;
  const attesi: [string, string | undefined, string | undefined][] = [
    ['fasce (ratings)', livello.ratings.join(','), elenco(p['ratings'])],
    ['cadenze (speeds)', SPEEDS.join(','), elenco(p['speeds'])],
    ['inizio (since)', FINESTRA.since, elenco(p['since'])],
    ['fine (until)', FINESTRA.until, elenco(p['until'])],
  ];
  for (const [nome, atteso, trovato] of attesi) {
    if (trovato !== atteso) out.push(`${nome} della fonte "${accorcia(id, 30)}" (${trovato ?? 'assenti'}) diverse da quelle del livello ${lv} (${atteso}) in ${percorso}`);
  }
}

/** Visita ricorsiva di una voce: `src` esistenti, profondità delle valutazioni, parametri delle statistiche. */
function visita(ctx: Contesto, x: unknown, percorso: string, out: string[], profondo = 0): void {
  if (profondo > 50 || typeof x !== 'object' || x === null) return;
  if (Array.isArray(x)) {
    x.forEach((y, i) => visita(ctx, y, `${percorso}[${i}]`, out, profondo + 1));
    return;
  }
  const o = x as Record<string, unknown>;
  if (o['src'] !== undefined) {
    const ids = typeof o['src'] === 'string' ? [o['src']] : Array.isArray(o['src']) ? o['src'] : [undefined];
    for (const id of ids) {
      if (typeof id !== 'string') out.push(`fonte non testuale in ${percorso}`);
      else if (!hasSource({ sources: ctx.registro }, id)) out.push(`fonte "${accorcia(id, 30)}" assente dal registro (${percorso})`);
    }
  }
  // Valutazione: la profondità è obbligatoria e almeno MIN_EVAL_DEPTH (Regola n.1).
  if (typeof o['depth'] === 'number' && o['src'] !== undefined && o['depth'] < MIN_EVAL_DEPTH) {
    out.push(`profondità ${o['depth']} sotto il minimo ${MIN_EVAL_DEPTH} (Regola n.1) in ${percorso}`);
  }
  // Statistiche: chiavi = livello; ogni livello ha la sua fonte con fasce, cadenze e finestra giuste.
  if (typeof o['stats'] === 'object' && o['stats'] !== null) {
    for (const [lvTxt, st] of Object.entries(o['stats'])) {
      const lv = Number(lvTxt);
      if (typeof st === 'object' && st !== null && typeof (st as { src?: unknown }).src === 'string') {
        controllaParametri(ctx, (st as { src: string }).src, lv, `${percorso}.stats.${lvTxt}`, out);
      }
    }
  }
  for (const [k, v] of Object.entries(o)) visita(ctx, v, `${percorso}.${k}`, out, profondo + 1);
}

export const v2Fonti: Controllo = {
  id: 'V2',
  nome: 'Fonti',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    let controllati = 0;
    const scartoRegistro = (motivo: string): Scarto => ({ file: ctx.registroPercorso, id: 'registro', tipo: 'fonte', motivo });

    if (ctx.registroOrigine === 'assente') {
      const cache = ctx.registroInCache ? ' Il registro in .cache non vale per la validazione severa (solo con --locale, in sviluppo).' : '';
      scarti.push(scartoRegistro(`registro delle fonti assente: public/data/sources.json non esiste (lo crea data:bundle).${cache}`));
    } else if (ctx.registroOrigine === 'cache') {
      avvisi.push(`registro delle fonti: public/data/sources.json assente, uso ${ctx.registroPercorso} solo con --locale: l'esito non vale come prova finale`);
      for (const m of ctx.registroErrori) scarti.push(scartoRegistro(`registro di lavoro non valido: ${m}`));
    }

    // Le partite delle trasmissioni si pubblicano solo con la loro licenza (SPEC_V2 6.8).
    for (const f of Object.values(ctx.registro)) {
      if (f.kind === 'lichess-broadcast' && f.license !== 'CC-BY-SA-4.0') scarti.push(scartoRegistro(`la fonte "${accorcia(f.id, 30)}" deve avere licenza CC-BY-SA-4.0`));
    }

    for (const rel of ctx.file) {
      const tipo: TipoFile | undefined = tipoDi(rel);
      if (!tipo) continue;
      if (!tipo.collezione || tipo.nome === 'fonti' || tipo.nome === 'manifest') continue;
      const l = ctx.leggiJson(rel);
      if (!l.ok) continue; // già segnalato da V1
      const voci = vociDi(tipo, l.valore);
      controllati += voci.length;
      voci.forEach((voce, i) => {
        const motivi: string[] = [];
        visita(ctx, voce, `${tipo.collezione}[${i}]`, motivi);
        if (motivi.length > 0) {
          scarti.push({ file: rel, id: idVoce(voce, i), tipo: 'fonte', motivo: riassumi(motivi) });
        }
      });
    }
    return { id: 'V2', nome: 'Fonti', controllati, scarti, avvisi };
  },
};

function riassumi(motivi: string[]): string {
  const primi = motivi.slice(0, 3).join('; ');
  return motivi.length > 3 ? `${primi}; e altri ${motivi.length - 3}` : primi;
}
